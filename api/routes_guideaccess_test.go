package main

import (
	"errors"
	"net/http"
	"net/url"
	"regexp"
	"strings"
	"testing"
	"time"

	"mbu/api/internal/authn"
	"mbu/api/internal/guidepass"
	"mbu/api/internal/guides"
	"mbu/api/internal/mail"
)

const (
	buyerEmail = "buyer@example.com"
	askForLink = "email=+BUYER%40example.com+&badge=chess&page=req1"
	linkIsDead = "This link doesn"
	hub        = "/counselors/"
	countLinks = `SELECT count(*) FROM guide_access_links`
)

// accessFixture is a passFixture whose one pass was bought in another
// browser, with a Sender that records the mail.
type accessFixture struct {
	*passFixture
	mail *mail.FakeSender
}

func newAccessFixture(t *testing.T) *accessFixture {
	t.Helper()
	f := &accessFixture{passFixture: newPassFixture(t), mail: &mail.FakeSender{}}
	f.deps.Mail = f.mail
	f.h = routes(f.deps)
	f.buy()
	return f
}

// ask sends the form of a locked page.
func (f *accessFixture) ask(form string) guideAnswer {
	f.t.Helper()
	return f.do(http.MethodPost, guidepass.AccessPath, "", form)
}

// drain runs the mail outboxes and returns the status.
func (f *accessFixture) drain() int {
	f.t.Helper()
	resp := f.send(http.MethodPost, pathDrain, oidcScheduler, "")
	defer resp.Body.Close()
	return resp.StatusCode
}

var mailedLink = regexp.MustCompile(regexp.QuoteMeta(siteURL+guidepass.OpenPath) + `\?token=([A-Z2-7]+)`)

// link asks for a link, drains, and returns the token in the new mail.
func (f *accessFixture) link() string {
	f.t.Helper()
	before := len(f.mail.Sent())
	if got := f.ask(askForLink); got.status != http.StatusOK {
		f.t.Fatalf("asking for a link = %d: %s", got.status, got.body)
	}
	if status := f.drain(); status != http.StatusOK {
		f.t.Fatalf("drain = %d", status)
	}
	sent := f.mail.Sent()
	if len(sent) != before+1 {
		f.t.Fatalf("%d mails, want %d", len(sent), before+1)
	}
	found := mailedLink.FindStringSubmatch(sent[before].Text)
	if found == nil {
		f.t.Fatalf("the mail has no link: %s", sent[before].Text)
	}
	return found[1]
}

// open presses the button behind the link and returns the browser's new
// cookie, "" for none.
func (f *accessFixture) open(token, cookie string) (guideAnswer, string) {
	f.t.Helper()
	got := f.do(http.MethodPost, guidepass.OpenPath, cookie, "token="+token)
	resp := http.Response{Header: got.header}
	for _, c := range resp.Cookies() {
		if c.Name == authn.SessionCookieName {
			return got, c.Value
		}
	}
	return got, ""
}

// wantDead checks that the link opens nothing, by its address or button.
func (f *accessFixture) wantDead(token string) {
	f.t.Helper()
	if got := f.do(http.MethodGet, guidepass.OpenPath+"?token="+token, "", ""); got.status != http.StatusForbidden || !strings.Contains(got.body, linkIsDead) {
		f.t.Errorf("the address = %d %s, want 403", got.status, got.body)
	}
	if got, cookie := f.open(token, ""); got.status != http.StatusForbidden || cookie != "" {
		f.t.Errorf("the button = %d with cookie %q, want 403 and none", got.status, cookie)
	}
}

func TestGuideAccess_AHolderOpensANewBrowser(t *testing.T) {
	f := newAccessFixture(t)
	token := f.link()
	sent := f.mail.Sent()[0]
	if sent.To != buyerEmail || !strings.Contains(sent.HTML, token) {
		t.Errorf("the mail went to %q: %s", sent.To, sent.HTML)
	}
	if n := f.count(`SELECT count(*) FROM guide_access_links WHERE token_hash = $1`, token); n != 0 {
		t.Error("the table holds the plaintext token")
	}

	// A mail scanner opens the address, more than once.
	for range 2 {
		got := f.do(http.MethodGet, guidepass.OpenPath+"?token="+token, "", "")
		if got.status != http.StatusOK || !strings.Contains(got.body, `name="token" value="`+token+`"`) ||
			!strings.Contains(got.body, "document.forms[0].submit()") || got.header.Get("Set-Cookie") != "" {
			t.Fatalf("the address = %d %s, want a button and no cookie", got.status, got.body)
		}
		if got.header.Get("Cache-Control") != "private, no-store" || got.header.Get("Referrer-Policy") != "same-origin" {
			t.Errorf("headers = %v, want no cache and no referrer to another site", got.header)
		}
	}

	f.now = testNow.Add(59 * time.Minute)
	got, cookie := f.open(token, "")
	if got.status != http.StatusSeeOther || got.header.Get("Location") != guidePage || cookie == "" {
		t.Fatalf("the button = %d to %q with cookie %q", got.status, got.header.Get("Location"), cookie)
	}
	f.wantPage(cookie, pagePaid)

	// It works again until the hour ends: a scanner may have been first.
	again, second := f.open(token, "")
	if again.status != http.StatusSeeOther || second == "" {
		t.Errorf("a second browser = %d with cookie %q, want it open too", again.status, second)
	}
	f.wantPage(second, pagePaid)
	f.now = testNow.Add(time.Hour)
	f.wantDead(token)

	// The new browser's cookie ends with the pass.
	f.now = testNow.AddDate(1, 0, 0)
	f.wantPage(cookie, pageLocked)
}

func TestGuideAccess_ALinkOpensEveryPurchase(t *testing.T) {
	f := newAccessFixture(t)
	f.sell("golf", "golf", "", "")
	f.sell("art", "art", "", "")
	f.sell("retired", "retired-badge", "", "")
	// The first purchase, of every guide, is refunded after the link went
	// out. The link still opens the others.
	token := f.link()
	f.stripeSends(eventRefunded, map[string]any{keyPayment: paymentOne, keyRefunded: true})
	got, cookie := f.open(token, "")
	if got.status != http.StatusOK || cookie == "" {
		t.Fatalf("the button = %d with cookie %q", got.status, cookie)
	}
	for _, part := range []string{
		"have a pass for the Chess guide", `<a href="/merit-badges/golf/counselor/">Golf</a>`, `<a href="/merit-badges/art/counselor/">Art</a>`,
		`>retired-badge</a>`,
	} {
		if !strings.Contains(got.body, part) {
			t.Errorf("the answer has no %q: %s", part, got.body)
		}
	}
	f.wantPage(cookie, pageLocked)

	// With the guide it was asked from among them, it lands there.
	f.sell("chess", "chess", "", "")
	got, cookie = f.open(f.link(), cookie)
	if got.header.Get("Location") != guidePage {
		t.Errorf("the button goes to %q, want the page", got.header.Get("Location"))
	}
	f.wantPage(cookie, pagePaid)
}

func TestGuideAccess_TheHourlyLimitIsForTheEmail(t *testing.T) {
	f := newAccessFixture(t)
	for i, name := range []string{"golf", "art", "chess", "camping"} {
		f.now = f.now.Add(time.Minute)
		f.sell(name, name, "", "")
		f.ask(askForLink)
		if n := f.count(countLinks); n != min(i+1, 3) {
			t.Errorf("%d links after %d purchases", n, i+2)
		}
	}
}

func TestGuideAccess_ABrowserThatIsOpenKeepsItsCookie(t *testing.T) {
	f := newAccessFixture(t)
	cookie := f.buy()
	devices := f.count(`SELECT count(*) FROM guide_devices`)
	if got, second := f.open(f.link(), cookie); got.status != http.StatusSeeOther || second != "" {
		t.Errorf("the button = %d with cookie %q, want a redirect and no new one", got.status, second)
	}
	if n := f.count(`SELECT count(*) FROM guide_devices`); n != devices {
		t.Errorf("%d devices, want %d", n, devices)
	}
}

func TestGuideAccess_TheAnswerNamesNoBuyer(t *testing.T) {
	f := newAccessFixture(t)
	holder := f.ask(askForLink)
	stranger := f.ask("email=stranger%40example.com&badge=chess&page=req1")
	if holder.status != stranger.status || holder.body != stranger.body {
		t.Errorf("a holder gets %d %s and a stranger %d %s", holder.status, holder.body, stranger.status, stranger.body)
	}
	if n := f.count(countLinks); n != 1 {
		t.Errorf("%d links, want only the holder's", n)
	}
	if got := f.ask("email=+&badge=chess"); got.status != http.StatusBadRequest {
		t.Errorf("no address = %d, want 400", got.status)
	}
}

func TestGuideAccess_WhatEndsALink(t *testing.T) {
	tests := []struct {
		name string
		end  func(f *accessFixture)
	}{
		{"an hour", func(f *accessFixture) { f.now = f.now.Add(time.Hour) }},
		{"a refund", func(f *accessFixture) {
			f.stripeSends(eventRefunded, map[string]any{keyPayment: paymentOne, keyRefunded: true})
		}},
		{"the end of the pass", func(f *accessFixture) {
			f.exec(`UPDATE guide_passes SET starts_at = $1, ends_at = $2`, f.now.AddDate(-1, 0, 0), f.now)
		}},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			f := newAccessFixture(t)
			token := f.link()
			tt.end(f)
			f.wantDead(token)
		})
	}
	f := newAccessFixture(t)
	f.wantDead("")
	f.wantDead("SOMETHINGELSE")
}

func TestGuideAccess_NoLinkForAPassThatEnded(t *testing.T) {
	f := newAccessFixture(t)
	f.stripeSends(eventRefunded, map[string]any{keyPayment: paymentOne, keyRefunded: true})
	f.ask(askForLink)
	if n := f.count(countLinks); n != 0 {
		t.Errorf("%d links for a refunded pass, want none", n)
	}
}

func TestGuideAccess_ThreeLinksAnHour(t *testing.T) {
	f := newAccessFixture(t)
	for range 5 {
		if got := f.ask(askForLink); got.status != http.StatusOK {
			t.Fatalf("asking = %d, want the same answer each time", got.status)
		}
	}
	if n := f.count(countLinks); n != 3 {
		t.Errorf("%d links in an hour, want 3", n)
	}
	f.now = f.now.Add(time.Hour)
	f.ask(askForLink)
	if n := f.count(countLinks); n != 4 {
		t.Errorf("%d links after the hour, want 4", n)
	}
}

func TestGuideAccess_AnUnknownPageLandsOnTheHub(t *testing.T) {
	f := newAccessFixture(t)
	f.ask("email=" + url.QueryEscape(buyerEmail) + "&badge=//evil.example&page=x")
	f.drain()
	token := mailedLink.FindStringSubmatch(f.mail.Sent()[0].Text)[1]
	if got, _ := f.open(token, ""); got.header.Get("Location") != hub {
		t.Errorf("the button goes to %q, want the hub", got.header.Get("Location"))
	}
}

func TestGuideAccess_AFailedSendIsTriedAgain(t *testing.T) {
	f := newAccessFixture(t)
	f.ask(askForLink)
	f.mail.Err = errors.New("mail is down")
	for attempt := 1; attempt <= 5; attempt++ {
		if status := f.drain(); status != http.StatusOK {
			t.Fatalf("drain = %d, want 200: the row records the failure", status)
		}
		want := mailPending
		if attempt == 5 {
			want = mailFailed
		}
		if n := f.count(`SELECT count(*) FROM guide_access_links WHERE status = $1 AND attempts = $2 AND error_id = 'mailgun_unknown'`, want, attempt); n != 1 {
			t.Fatalf("after attempt %d the row is not %s", attempt, want)
		}
		f.now = f.now.Add(6 * time.Hour)
	}

	// A new request is not held back by the one that failed, and an error
	// that a retry cannot help ends it at once.
	f.mail.Err = &mail.SendError{ErrorID: mail.ErrorInvalidRecipient, Permanent: true}
	f.ask(askForLink)
	f.drain()
	if n := f.count(`SELECT count(*) FROM guide_access_links WHERE status = 'failed' AND attempts = 1`); n != 1 {
		t.Error("a refused address is still tried")
	}
	f.mail.Err = nil
	_, cookie := f.open(f.link(), "")
	f.wantPage(cookie, pagePaid)
}

func TestGuideAccess_Faults(t *testing.T) {
	f := newAccessFixture(t)
	token := f.link()
	f.deps.Guides = &brokenStore{Store: f.deps.Guides, fail: guideManifest}
	f.h = routes(f.deps)
	if got := f.ask(askForLink); got.status != http.StatusServiceUnavailable {
		t.Errorf("asking with storage down = %d, want 503", got.status)
	}
	f.deps.Guides = guides.Files{FS: guideFiles()}
	f.h = routes(f.deps)

	f.exec(`REVOKE INSERT ON guide_devices FROM app_runtime`)
	second := f.link()
	if got, cookie := f.open(second, ""); got.status != http.StatusServiceUnavailable || cookie != "" {
		t.Errorf("the button that cannot add a device = %d, want 503", got.status)
	}
	f.exec(`ALTER TABLE guide_devices RENAME TO gone`)
	if got, cookie := f.open(token, "a-cookie"); got.status != http.StatusServiceUnavailable || cookie != "" {
		t.Errorf("the button with no device table = %d, want 503", got.status)
	}
	f.exec(`DROP TABLE guide_access_links`)
	if got := f.ask(askForLink); got.status != http.StatusServiceUnavailable {
		t.Errorf("asking = %d, want 503", got.status)
	}
	if got, _ := f.open(token, ""); got.status != http.StatusServiceUnavailable {
		t.Errorf("the button with no link table = %d, want 503", got.status)
	}
	if got := f.do(http.MethodGet, guidepass.OpenPath+"?token="+token, "", ""); got.status != http.StatusServiceUnavailable {
		t.Errorf("the address = %d, want 503", got.status)
	}
	if status := f.drain(); status != http.StatusInternalServerError {
		t.Errorf("drain = %d, want 500", status)
	}
}
