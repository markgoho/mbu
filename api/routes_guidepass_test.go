package main

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"maps"
	"net/http"
	"net/http/httptest"
	"net/url"
	"strings"
	"sync"
	"testing"
	"time"

	"mbu/api/internal/authn"
	"mbu/api/internal/guidepass"
	"mbu/api/internal/guides"
	"mbu/api/internal/testdb"
)

const (
	siteURL       = "https://merit-badge.university"
	payPage       = "https://checkout.stripe.com/c/pay/cs_test_new"
	webhookSecret = "whsec_test"
	buyer         = "Buyer@Example.com"
	sessionOne    = "cs_test_one"
	paymentOne    = "pi_one"
	pagePaid      = "the paid page"
	pageLocked    = "the locked page"

	notBought   = "Purchase not found"
	keyPayment  = "payment_intent"
	keyStatus   = "status"
	keyRefunded = "refunded"

	eventCompleted = "checkout.session.completed"
	eventRefunded  = "charge.refunded"
	eventDispute   = "charge.dispute.closed"
)

// fakeStripe stands in for Stripe's API: it holds the Checkout Sessions
// a test puts in it, and records what the shop asked for.
type fakeStripe struct {
	t        *testing.T
	sessions map[string]string
	opened   []url.Values
	// answer, when set, answers every call. A call that the server aborts
	// can still run when the client has its error, so mu guards it.
	mu     sync.Mutex
	answer http.HandlerFunc
}

func (s *fakeStripe) answerWith(answer http.HandlerFunc) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.answer = answer
}

func (s *fakeStripe) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Header.Get("Authorization") != "Bearer sk_test_key" || r.Header.Get("Stripe-Version") == "" {
		s.t.Errorf("a call with no key or no version: %v", r.Header)
	}
	s.mu.Lock()
	answer := s.answer
	s.mu.Unlock()
	if answer != nil {
		answer(w, r)
		return
	}
	if r.Method == http.MethodPost && r.URL.Path == "/v1/checkout/sessions" {
		if err := r.ParseForm(); err != nil {
			s.t.Errorf("parse the form: %v", err)
		}
		s.opened = append(s.opened, r.PostForm)
		_, _ = fmt.Fprintf(w, `{"id":"cs_test_new","url":%q}`, payPage)
		return
	}
	if r.URL.Query().Get("expand[]") != "payment_intent.latest_charge" {
		s.t.Errorf("the session was read without its charge: %s", r.URL)
	}
	body, ok := s.sessions[strings.TrimPrefix(r.URL.Path, "/v1/checkout/sessions/")]
	if !ok {
		w.WriteHeader(http.StatusNotFound)
		return
	}
	_, _ = io.WriteString(w, body)
}

// stripeSession is a Checkout Session as Stripe's API answers it.
func stripeSession(id, status, paymentIntent string, refunded bool) string {
	return stripeSale(id, status, paymentIntent, refunded, "", "")
}

// stripeSale is a Checkout Session that sold the guide of badge, "" for
// every guide, to a buyer who agreed to updates at the time updates.
func stripeSale(id, status, paymentIntent string, refunded bool, badge, updates string) string {
	return fmt.Sprintf(`{"id":%q,"payment_status":%q,
		"metadata":{"product":"counselor-guides","badge":%q,"updates_agreed_at":%q},
		"customer_details":{"email":%q},"payment_intent":{"id":%q,"latest_charge":{"refunded":%t}}}`,
		id, status, badge, updates, buyer, paymentIntent, refunded)
}

// passFixture is the API with a database, one released guide and a fake
// Stripe that holds one paid session.
type passFixture struct {
	*usersFixture
	stripe *fakeStripe
	deps   Deps
}

func newPassFixture(t *testing.T) *passFixture {
	t.Helper()
	f := &passFixture{
		usersFixture: &usersFixture{t: t, db: testdb.New(t), now: testNow},
		stripe:       &fakeStripe{t: t, sessions: map[string]string{sessionOne: stripeSession(sessionOne, "paid", paymentOne, false)}},
	}
	server := httptest.NewServer(f.stripe)
	t.Cleanup(server.Close)
	seller := guidepass.NewStripe("sk_test_key", webhookSecret)
	seller.BaseURL = server.URL

	f.deps = testDeps()
	f.deps.DB = f.db.App
	f.deps.Now = func() time.Time { return f.now }
	f.deps.Guides = guides.Files{FS: guideFiles()}
	f.deps.Stripe = seller
	f.deps.SiteOrigin = siteURL
	f.deps.ExpectedOrigins = []string{siteURL}
	f.h = routes(f.deps)
	return f
}

// do sends one request of a browser and reads the answer.
func (f *passFixture) do(method, path, cookie, form string) guideAnswer {
	f.t.Helper()
	req := httptest.NewRequestWithContext(f.t.Context(), method, path, strings.NewReader(form))
	if method == http.MethodPost {
		req.Header.Set("Content-Type", "application/x-www-form-urlencoded")
		req.Header.Set("Origin", siteURL)
	}
	if cookie != "" {
		addSessionCookie(req, cookie)
	}
	rec := httptest.NewRecorder()
	f.h.ServeHTTP(rec, req)
	return guideAnswer{rec.Code, rec.Header(), rec.Body.String()}
}

// comeBack opens the return address of the session id and returns the
// answer with the cookie it set, "" for none.
func (f *passFixture) comeBack(id, cookie string) (guideAnswer, string) {
	f.t.Helper()
	got := f.do(http.MethodGet, guidepass.ReturnPath+"?badge=chess&page=req1&session_id="+id, cookie, "")
	resp := http.Response{Header: got.header}
	for _, c := range resp.Cookies() {
		if c.Name == authn.SessionCookieName {
			return got, c.Value
		}
	}
	return got, ""
}

// buy comes back from a paid session and returns the browser's cookie.
func (f *passFixture) buy() string {
	f.t.Helper()
	got, cookie := f.comeBack(sessionOne, "")
	if got.status != http.StatusSeeOther || cookie == "" {
		f.t.Fatalf("return = %d with cookie %q: %s", got.status, cookie, got.body)
	}
	return cookie
}

// wantPage checks what the requirement page shows the browser.
func (f *passFixture) wantPage(cookie, body string) {
	f.t.Helper()
	if got := f.do(http.MethodGet, guidePage, cookie, ""); got.status != http.StatusOK || got.body != body {
		f.t.Fatalf("the page = %d %q, want %q", got.status, got.body, body)
	}
}

// sign is the Stripe-Signature of body at the time at.
func sign(body string, at time.Time) string {
	mac := hmac.New(sha256.New, []byte(webhookSecret))
	_, _ = fmt.Fprintf(mac, "%d.%s", at.Unix(), body)
	return fmt.Sprintf("t=%d,v1=00ff,v1=%s,v0=old", at.Unix(), hex.EncodeToString(mac.Sum(nil)))
}

// webhook sends body with signature and returns the status.
func (f *passFixture) webhook(body, signature string) int {
	f.t.Helper()
	req := httptest.NewRequestWithContext(f.t.Context(), http.MethodPost, guidepass.WebhookPath, strings.NewReader(body))
	req.Header.Set("Stripe-Signature", signature)
	rec := httptest.NewRecorder()
	f.h.ServeHTTP(rec, req)
	return rec.Code
}

// stripeSends delivers one signed event about object.
func (f *passFixture) stripeSends(kind string, object map[string]any) int {
	f.t.Helper()
	body, err := json.Marshal(map[string]any{"type": kind, "data": map[string]any{"object": object}})
	if err != nil {
		f.t.Fatal(err)
	}
	return f.webhook(string(body), sign(string(body), f.now))
}

func TestGuidePass_CheckoutOpensStripesPage(t *testing.T) {
	f := newPassFixture(t)
	shared := map[string]string{
		"mode":                                "payment",
		"managed_payments[enabled]":           "true",
		"line_items[0][price_data][currency]": "usd",
		"line_items[0][price_data][product_data][tax_code]": "txcd_10503004",
		"line_items[0][quantity]":                           "1",
		"metadata[product]":                                 "counselor-guides",
		"success_url":                                       siteURL + "/api/guides/return?badge=chess&page=req1&session_id={CHECKOUT_SESSION_ID}",
		"cancel_url":                                        siteURL + guidePage,
	}
	const cents, name = "line_items[0][price_data][unit_amount]", "line_items[0][price_data][product_data][name]"
	for i, tt := range []struct {
		form string
		want map[string]string
	}{
		{"&offer=guide", map[string]string{cents: "200", name: "Chess counselor guide, lifetime access", "metadata[badge]": "chess"}},
		{"&offer=all", map[string]string{cents: "4900", name: "All counselor guides, lifetime access"}},
		{"&offer=all&updates=yes", map[string]string{
			cents: "4900", name: "All counselor guides, lifetime access",
			"metadata[updates_agreed_at]": testNow.UTC().Format(time.RFC3339),
		}},
	} {
		got := f.do(http.MethodPost, guidepass.CheckoutPath, "", "badge=chess&page=req1"+tt.form)
		if got.status != http.StatusSeeOther || got.header.Get("Location") != payPage || got.header.Get("Cache-Control") != "private, no-store" {
			t.Fatalf("checkout = %d %v, want an uncached redirect to %s", got.status, got.header, payPage)
		}
		maps.Copy(tt.want, shared)
		if len(f.stripe.opened) != i+1 || len(f.stripe.opened[i]) != len(tt.want) {
			t.Fatalf("%s: Stripe was asked for %v", tt.form, f.stripe.opened)
		}
		for key, value := range tt.want {
			if sent := f.stripe.opened[i].Get(key); sent != value {
				t.Errorf("%s: %s = %q, want %q", tt.form, key, sent, value)
			}
		}
	}
	if got := f.do(http.MethodPost, guidepass.CheckoutPath, "", "badge=chess"); got.status != http.StatusSeeOther ||
		f.stripe.opened[3].Get("cancel_url") != siteURL+guideOverview {
		t.Errorf("checkout from the overview = %d, cancel to %q", got.status, f.stripe.opened[3].Get("cancel_url"))
	}
}

func TestGuidePass_ABuyerReadsTheGuides(t *testing.T) {
	f := newPassFixture(t)
	f.wantPage("", pageLocked)

	got, cookie := f.comeBack(sessionOne, "")
	if to := got.header.Get("Location"); got.status != http.StatusSeeOther || to != guidePage {
		t.Fatalf("return = %d to %q, want %q", got.status, to, guidePage)
	}
	set := got.header.Get("Set-Cookie")
	const age = "Max-Age=34560000" // 400 days
	for _, part := range []string{age, "HttpOnly", "Secure", "SameSite=Lax", "Path=/"} {
		if !strings.Contains(set, part) {
			t.Errorf("Set-Cookie = %q, want %s", set, part)
		}
	}
	f.wantPage(cookie, pagePaid)
	f.wantPage("someone-elses-token", pageLocked)
	if n := f.count(`SELECT count(*) FROM guide_devices WHERE token_hash = $1`, cookie); n != 0 {
		t.Error("the table holds the plaintext token")
	}
	if n := f.count(`SELECT count(*) FROM guide_passes WHERE email = 'buyer@example.com'`); n != 1 {
		t.Errorf("%d passes for the buyer, want 1", n)
	}

	// The same browser again: a reload of the return address, long after
	// the purchase, and a second press of the button.
	f.now = testNow.Add(48 * time.Hour)
	if again, second := f.comeBack(sessionOne, cookie); again.status != http.StatusSeeOther || second != "" {
		t.Errorf("a reload = %d with cookie %q, want a redirect and no new device", again.status, second)
	}
	if got := f.do(http.MethodPost, guidepass.CheckoutPath, cookie, "badge=chess&page=req1"); got.header.Get("Location") != guidePage {
		t.Errorf("checkout with a pass went to %q, want the page", got.header.Get("Location"))
	}
	if len(f.stripe.opened) != 0 {
		t.Error("a pass holder was sent to pay again")
	}

	// It has no end, and each visit keeps the cookie for longer. A locked
	// page sets none.
	f.now = testNow.AddDate(30, 0, 0)
	f.wantPage(cookie, pagePaid)
	kept := f.do(http.MethodGet, guidePage, cookie, "").header.Get("Set-Cookie")
	if !strings.Contains(kept, cookie) || !strings.Contains(kept, age) {
		t.Errorf("a visit set %q, want the same cookie for longer", kept)
	}
	if set := f.do(http.MethodGet, guidePage, "someone-elses-token", "").header.Get("Set-Cookie"); set != "" {
		t.Errorf("a locked page set %q", set)
	}
}

// sell puts a paid session in Stripe, and comes back from it in the
// browser with cookie. It returns the cookie the browser has then.
func (f *passFixture) sell(name, badge, updates, cookie string) string {
	f.t.Helper()
	id := "cs_test_" + name
	f.stripe.sessions[id] = stripeSale(id, "paid", "pi_"+name, false, badge, updates)
	got, set := f.comeBack(id, cookie)
	if got.status != http.StatusSeeOther || set == "" || set == cookie {
		f.t.Fatalf("return = %d with cookie %q: %s", got.status, set, got.body)
	}
	return set
}

func TestGuidePass_OneGuideOrAll(t *testing.T) {
	f := newPassFixture(t)
	buys := func(cookie, offer string) bool {
		before := len(f.stripe.opened)
		f.do(http.MethodPost, guidepass.CheckoutPath, cookie, "badge=chess&page=req1&offer="+offer)
		return len(f.stripe.opened) > before
	}

	golf := f.sell("golf", "golf", "", "")
	f.wantPage(golf, pageLocked)
	if !buys(golf, "guide") {
		t.Error("a holder of another guide cannot buy this one")
	}

	// A second purchase in the same browser: one cookie opens both, and
	// the old one opens nothing.
	both := f.sell("chess", "chess", "", golf)
	f.wantPage(both, pagePaid)
	f.wantPage(golf, pageLocked)
	if n := f.count(`SELECT count(*) FROM guide_devices`); n != 2 {
		t.Errorf("%d devices, want one for each pass", n)
	}
	if buys(both, "guide") {
		t.Error("a holder was sent to pay for the same guide again")
	}
	if !buys(both, "all") {
		t.Error("a holder of one guide cannot buy them all")
	}

	// Refunding one purchase leaves the other.
	all := f.sell("all", "", "", both)
	f.stripeSends(eventRefunded, map[string]any{keyPayment: "pi_chess", keyRefunded: true})
	f.wantPage(all, pagePaid)
	if buys(all, "all") || buys(all, "guide") {
		t.Error("a holder of every guide was sent to pay again")
	}
	f.stripeSends(eventRefunded, map[string]any{keyPayment: "pi_all", keyRefunded: true})
	f.wantPage(all, pageLocked)
}

func TestGuidePass_ABuyerWhoWantsUpdates(t *testing.T) {
	f := newPassFixture(t)
	f.sell("quiet", "chess", "", "")
	f.sell("updates", "chess", "2026-12-27T21:00:00Z", "")
	if n := f.count(`SELECT count(*) FROM guide_passes WHERE updates_agreed_at IS NULL`); n != 1 {
		t.Errorf("%d buyers who did not agree, want 1", n)
	}
	if n := f.count(`SELECT count(*) FROM guide_passes WHERE updates_agreed_at = '2026-12-27T21:00:00Z'`); n != 1 {
		t.Errorf("%d buyers who agreed then, want 1", n)
	}
}

func TestGuidePass_WebhookAndReturnGrantOnePass(t *testing.T) {
	f := newPassFixture(t)
	for range 2 {
		if status := f.stripeSends(eventCompleted, map[string]any{"id": sessionOne}); status != http.StatusOK {
			t.Fatalf("webhook = %d, want 200", status)
		}
	}
	f.wantPage(f.buy(), pagePaid)
	if status := f.stripeSends("checkout.session.async_payment_succeeded", map[string]any{"id": sessionOne}); status != http.StatusOK {
		t.Fatalf("webhook after the return = %d, want 200", status)
	}
	if n := f.count(`SELECT count(*) FROM guide_passes`); n != 1 {
		t.Errorf("%d passes for one payment, want 1", n)
	}
}

func TestGuidePass_WhatEndsAPass(t *testing.T) {
	tests := []struct {
		name, kind string
		object     map[string]any
		page       string
	}{
		{"a full refund", eventRefunded, map[string]any{keyPayment: paymentOne, keyRefunded: true}, pageLocked},
		{"a part refund", eventRefunded, map[string]any{keyPayment: paymentOne, keyRefunded: false}, pagePaid},
		{"a lost dispute", eventDispute, map[string]any{keyPayment: paymentOne, keyStatus: "lost"}, pageLocked},
		{"a won dispute", eventDispute, map[string]any{keyPayment: paymentOne, keyStatus: "won"}, pagePaid},
		{"a refund of another payment", eventRefunded, map[string]any{keyPayment: "pi_other", keyRefunded: true}, pagePaid},
		{"an event about something else", "customer.created", map[string]any{"id": "cus_1"}, pagePaid},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			f := newPassFixture(t)
			cookie := f.buy()
			for range 2 {
				if status := f.stripeSends(tt.kind, tt.object); status != http.StatusOK {
					t.Fatalf("webhook = %d, want 200", status)
				}
			}
			f.wantPage(cookie, tt.page)
			if tt.page == pageLocked {
				if got, _ := f.comeBack(sessionOne, cookie); got.status != http.StatusForbidden || !strings.Contains(got.body, "has ended") {
					t.Errorf("return after it = %d %q, want 403", got.status, got.body)
				}
			}
		})
	}
}

func TestGuidePass_ARefundThatArrivesFirst(t *testing.T) {
	f := newPassFixture(t)
	f.stripe.sessions[sessionOne] = stripeSession(sessionOne, "paid", paymentOne, true)
	if status := f.stripeSends(eventRefunded, map[string]any{keyPayment: paymentOne, keyRefunded: true}); status != http.StatusOK {
		t.Fatalf("webhook = %d, want 200", status)
	}
	if got, cookie := f.comeBack(sessionOne, ""); got.status != http.StatusForbidden || cookie != "" {
		t.Errorf("return = %d with cookie %q, want 403 and none", got.status, cookie)
	}
}

func TestGuidePass_FiveDevices(t *testing.T) {
	f := newPassFixture(t)
	var cookies []string
	for range 6 {
		cookies = append(cookies, f.buy())
		f.now = f.now.Add(time.Minute)
	}
	f.wantPage(cookies[0], pageLocked)
	for _, cookie := range cookies[1:] {
		f.wantPage(cookie, pagePaid)
	}
	// The return address stops opening the guides after an hour.
	f.now = testNow.Add(time.Hour + time.Second)
	if got, cookie := f.comeBack(sessionOne, ""); got.status != http.StatusForbidden || cookie != "" {
		t.Errorf("return after an hour = %d with cookie %q, want 403 and none", got.status, cookie)
	}
}

func TestGuidePass_Return(t *testing.T) {
	f := newPassFixture(t)
	f.stripe.sessions["cs_test_slow"] = stripeSession("cs_test_slow", "unpaid", "pi_slow", false)
	f.stripe.sessions["cs_test_shirt"] = `{"id":"cs_test_shirt","payment_status":"paid","metadata":{}}`
	f.stripe.sessions["cs_test_free"] = `{"id":"cs_test_free","payment_status":"no_payment_required",
		"metadata":{"product":"counselor-guides"},"customer_details":{"email":"free@example.com"},"payment_intent":null}`
	tests := []struct {
		name, query string
		status      int
		body, to    string
	}{
		{"a bank debit on its way", "session_id=cs_test_slow", 200, "still processing", ""},
		{"another product", "session_id=cs_test_shirt", 404, notBought, ""},
		{"an unknown session", "session_id=cs_test_gone", 404, notBought, ""},
		{"an id of the wrong shape", "session_id=../refunds", 404, notBought, ""},
		{"no id", "", 404, notBought, ""},
		{"nothing to pay", "session_id=cs_test_free", 303, "", hub},
		{"a page that is not a guide", "session_id=cs_test_one&badge=//evil.example&page=x", 303, "", hub},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := f.do(http.MethodGet, guidepass.ReturnPath+"?"+tt.query, "", "")
			if got.status != tt.status || !strings.Contains(got.body, tt.body) || got.header.Get("Location") != tt.to {
				t.Errorf("return = %d to %q: %s", got.status, got.header.Get("Location"), got.body)
			}
		})
	}
	// The debit went through.
	f.stripe.sessions["cs_test_slow"] = stripeSession("cs_test_slow", "paid", "pi_slow", false)
	if _, cookie := f.comeBack("cs_test_slow", ""); cookie == "" {
		t.Error("the paid debit opened nothing")
	}
}

func TestGuidePass_WebhookRefusals(t *testing.T) {
	f := newPassFixture(t)
	body := `{"type":"` + eventCompleted + `","data":{"object":{"id":"` + sessionOne + `"}}}`
	tests := []struct {
		name, body, signature string
	}{
		{"no signature", body, ""},
		{"a signature of another body", body, sign(body+" ", f.now)},
		{"an old event", body, sign(body, f.now.Add(-6*time.Minute))},
		{"a body that is too long", strings.Repeat(" ", 1<<20+1), "t=1"},
		{"a body that is not JSON", "{", sign("{", f.now)},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if status := f.webhook(tt.body, tt.signature); status != http.StatusBadRequest {
				t.Errorf("webhook = %d, want 400", status)
			}
		})
	}
	if n := f.count(`SELECT count(*) FROM guide_passes`); n != 0 {
		t.Errorf("%d passes, want none", n)
	}
	if status := f.stripeSends(eventCompleted, map[string]any{"id": "cs_test_gone"}); status != http.StatusOK {
		t.Errorf("a session that is not a pass = %d, want 200", status)
	}
}

func TestGuidePass_StripeFaults(t *testing.T) {
	f := newPassFixture(t)
	for name, answer := range map[string]http.HandlerFunc{
		"a refusal": func(w http.ResponseWriter, _ *http.Request) {
			w.WriteHeader(http.StatusBadRequest)
			_, _ = io.WriteString(w, `{"error":{"code":"resource_missing","message":"No such price"}}`)
		},
		"an answer that is not JSON": func(w http.ResponseWriter, _ *http.Request) { _, _ = io.WriteString(w, "<html>") },
		"no answer":                  func(http.ResponseWriter, *http.Request) { panic(http.ErrAbortHandler) },
	} {
		t.Run(name, func(t *testing.T) {
			f.stripe.answerWith(answer)
			if got := f.do(http.MethodPost, guidepass.CheckoutPath, "", "badge=chess"); got.status != http.StatusServiceUnavailable {
				t.Errorf("checkout = %d, want 503", got.status)
			}
			if got, _ := f.comeBack(sessionOne, ""); got.status != http.StatusServiceUnavailable {
				t.Errorf("return = %d, want 503", got.status)
			}
			if status := f.stripeSends(eventCompleted, map[string]any{"id": sessionOne}); status != http.StatusInternalServerError {
				t.Errorf("webhook = %d, want 500, so Stripe sends it again", status)
			}
		})
	}
}

func TestGuidePass_DatabaseFaults(t *testing.T) {
	f := newPassFixture(t)
	cookie := f.buy()
	// The rate limiter still counts, and the pass tables are gone.
	f.exec(`DROP TABLE guide_devices`)
	if got := f.do(http.MethodGet, guidePage, cookie, ""); got.status != http.StatusServiceUnavailable {
		t.Errorf("a page = %d, want 503 and not the locked page", got.status)
	}
	if got := f.do(http.MethodPost, guidepass.CheckoutPath, cookie, "badge=chess"); got.status != http.StatusServiceUnavailable {
		t.Errorf("checkout = %d, want 503", got.status)
	}
	if got, _ := f.comeBack(sessionOne, cookie); got.status != http.StatusServiceUnavailable {
		t.Errorf("return with no device table = %d, want 503", got.status)
	}
	f.exec(`REVOKE INSERT, UPDATE ON guide_passes FROM app_runtime`)
	f.exec(`DELETE FROM guide_passes`)
	if got, _ := f.comeBack(sessionOne, ""); got.status != http.StatusServiceUnavailable {
		t.Errorf("return that cannot grant = %d, want 503", got.status)
	}
	if status := f.stripeSends(eventRefunded, map[string]any{keyPayment: paymentOne, keyRefunded: true}); status != http.StatusInternalServerError {
		t.Errorf("refund = %d, want 500", status)
	}
	f.exec(`DROP TABLE guide_passes CASCADE`)
	if got, _ := f.comeBack(sessionOne, ""); got.status != http.StatusServiceUnavailable {
		t.Errorf("return = %d, want 503", got.status)
	}
}

func TestGuidePass_NothingForSale(t *testing.T) {
	f := newPassFixture(t)
	checkout := func(form string) int {
		return f.do(http.MethodPost, guidepass.CheckoutPath, "", form).status
	}
	for _, form := range []string{"badge=art", "badge=chess&page=req9", ""} {
		if status := checkout(form); status != http.StatusNotFound {
			t.Errorf("checkout for %q = %d, want 404", form, status)
		}
	}
	if len(f.stripe.opened) != 0 {
		t.Error("a payment page was opened for a guide that is not released")
	}

	f.deps.Guides = &brokenStore{Store: f.deps.Guides, fail: guideManifest}
	f.h = routes(f.deps)
	if status := checkout("badge=chess"); status != http.StatusServiceUnavailable {
		t.Errorf("checkout with storage down = %d, want 503", status)
	}

	f.deps.Guides = guides.Files{FS: guideFiles()}
	f.deps.Stripe = nil
	f.h = routes(f.deps)
	if status := checkout("badge=chess"); status != http.StatusNotFound {
		t.Errorf("checkout with no Stripe key = %d, want 404", status)
	}
	if got, _ := f.comeBack(sessionOne, ""); got.status != http.StatusNotFound {
		t.Errorf("return with no Stripe key = %d, want 404", got.status)
	}
	if status := f.stripeSends(eventCompleted, map[string]any{"id": sessionOne}); status != http.StatusNotFound {
		t.Errorf("webhook with no Stripe key = %d, want 404", status)
	}
}

func TestGuideStripe(t *testing.T) {
	env := func(pairs ...string) func(string) string {
		return func(key string) string {
			for i := 0; i < len(pairs); i += 2 {
				if pairs[i] == key {
					return pairs[i+1]
				}
			}
			return ""
		}
	}
	const key, secret, bucket = "STRIPE_SECRET_KEY", "STRIPE_WEBHOOK_SECRET", "GUIDES_BUCKET" //nolint:gosec // G101: names of variables, not their values
	tests := []struct {
		name   string
		getenv func(string) string
		sells  bool
		err    error
	}{
		{"no key", env(secret, "s"), false, nil},
		{"a key alone", env(key, "sk_live_x"), false, errStripeIncomplete},
		{"a test key on a local run", env(key, "sk_test_x", secret, "s"), true, nil},
		{"a test key with the real guides", env(key, "sk_test_x", secret, "s", bucket, "b"), false, errStripeTestKey},
		{"a live key without the real guides", env(key, "sk_live_x", secret, "s"), false, errStripeLiveKey},
		{"a live key", env(key, "sk_live_x", secret, "s", bucket, "b"), true, nil},
		{"a restricted live key", env(key, "rk_live_x", secret, "s", bucket, "b"), true, nil},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got, err := guideStripe(tt.getenv)
			if (got != nil) != tt.sells || !errors.Is(err, tt.err) {
				t.Errorf("guideStripe = %v, %v, want sells %v and %v", got, err, tt.sells, tt.err)
			}
		})
	}
	if got := siteOrigin(env()); got != siteURL {
		t.Errorf("siteOrigin = %q, want %q", got, siteURL)
	}
	if got := siteOrigin(env("SITE_ORIGIN", "http://localhost:8080/")); got != "http://localhost:8080" {
		t.Errorf("siteOrigin = %q, want no final slash", got)
	}
}
