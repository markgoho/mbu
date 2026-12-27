// Package guidepass sells the pass to the paid counselor guides and
// decides who holds one (ADR 0009). A buyer pays on Stripe's page and
// needs no account: the browser that comes back from it gets a cookie.
//
// The pass is granted by whichever runs first, Stripe's webhook or the
// buyer's return, and once for each payment.
package guidepass

import (
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"io"
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"
	"time"

	"mbu/api/internal/apierr"
	"mbu/api/internal/authn"
	"mbu/api/internal/clock"
	"mbu/api/internal/guides"
)

// The paths under /api/guides/, which Firebase Hosting sends to the API.
const (
	CheckoutPath = "/api/guides/checkout"
	ReturnPath   = "/api/guides/return"
	WebhookPath  = "/api/guides/stripe-webhook"
)

// maxBodyBytes bounds a body from Stripe.
const maxBodyBytes = 1 << 20

// returnWindow is how long after the purchase its return address still
// opens the guides in a browser. The address is in that browser's
// history, so it must not work for as long as the pass does.
const returnWindow = time.Hour

// cookieAge is how long a browser keeps its cookie after its last visit to
// a paid page. A pass has no end, but Chrome keeps no cookie longer than
// this. A holder who stays away longer asks for a link by email.
const cookieAge = 400 * 24 * time.Hour

// guideHub is where a buyer lands when the page they came from is unknown.
const guideHub = "/counselors/"

// Reader is the guides.HasPass of the deployed service. It reads the
// __session cookie, the only one Firebase Hosting lets through; a request
// without it makes no query. The event platform's cookie has the same
// name on another host, and its token names no device here.
//
// Each page that a pass opens sets the cookie again, so it lasts for as
// long as the reader keeps coming back.
func Reader(db *sql.DB) guides.HasPass {
	return func(w http.ResponseWriter, r *http.Request, badge string) (bool, error) {
		token := cookieToken(r)
		if token == "" {
			return false, nil
		}
		has, err := opens(r.Context(), db, token, badge, clock.Now(r.Context()))
		if has {
			setCookie(w, token)
		}
		return has, err
	}
}

// cookieToken is the token of the browser of r, "" for none.
func cookieToken(r *http.Request) string {
	cookie, err := r.Cookie(authn.SessionCookieName)
	if err != nil {
		return ""
	}
	return cookie.Value
}

// setCookie gives the browser token for cookieAge.
func setCookie(w http.ResponseWriter, token string) {
	http.SetCookie(w, &http.Cookie{
		Name:     authn.SessionCookieName,
		Value:    token,
		Path:     "/",
		MaxAge:   int(cookieAge.Seconds()),
		HttpOnly: true,
		Secure:   true,
		SameSite: http.SameSiteLaxMode,
	})
}

// Shop sells the pass.
type Shop struct {
	DB   *sql.DB
	Site *guides.Site
	// Stripe is nil when no key is set. Then nothing is for sale.
	Stripe *Stripe
	// Origin is the site a buyer comes back to, with no final slash.
	Origin string
}

// Checkout is POST /api/guides/checkout, the form on a locked page. Its
// buttons sell the guide of that page or every guide. It sends the buyer
// to Stripe's payment page. A badge that is not released is a 404, so
// nothing can be sold while no guide is released.
func (s *Shop) Checkout() http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		r.Body = http.MaxBytesReader(w, r.Body, maxBodyBytes)
		badge, page := r.FormValue("badge"), r.FormValue("page")
		known, err := s.Site.HasPage(r.Context(), badge, page)
		if err != nil {
			guides.Unavailable(w, r, err)
			return
		}
		if s.Stripe == nil || !known {
			guides.WriteMessage(w, http.StatusNotFound, "This guide isn't for sale yet", "There's no pass to buy for this page.")
			return
		}
		here := guidePath(badge, page)
		it := itemFor(r.FormValue("offer"), badge)
		has, err := Reader(s.DB)(w, r, it.Badge)
		if err != nil {
			guides.Unavailable(w, r, err)
			return
		}
		if has {
			redirect(w, r, here)
			return
		}
		// Stripe puts the session's id in place of the braces, so they
		// must not be escaped.
		back := url.Values{"badge": {badge}, "page": {page}}
		var updates string
		if r.FormValue("updates") != "" {
			updates = clock.Now(r.Context()).UTC().Format(time.RFC3339)
		}
		payURL, err := s.Stripe.openCheckout(r.Context(), it, updates,
			s.Origin+ReturnPath+"?"+back.Encode()+"&session_id={CHECKOUT_SESSION_ID}", s.Origin+here)
		if err != nil {
			guides.Unavailable(w, r, err)
			return
		}
		redirect(w, r, payURL)
	})
}

// sessionID is the shape of a Checkout Session's id.
var sessionID = regexp.MustCompile(`^cs_(test|live)_[A-Za-z0-9]{1,200}$`)

// Return is GET /api/guides/return, where Stripe sends the buyer after
// the payment. It grants the pass if the webhook has not, gives this
// browser its cookie, and goes back to the page they came from.
func (s *Shop) Return() http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		ctx, now := r.Context(), clock.Now(r.Context())
		id := r.FormValue("session_id")
		if s.Stripe == nil || !sessionID.MatchString(id) {
			noPurchase(w)
			return
		}
		p, err := findPass(ctx, s.DB, id)
		if errors.Is(err, errNoPass) {
			var paid bool
			paid, err = s.fulfil(r, id)
			if errors.Is(err, errNoSession) {
				noPurchase(w)
				return
			}
			if err == nil && !paid {
				guides.WriteMessage(w, http.StatusOK, "Your payment is still processing",
					"Some banks take a few days. Keep this page's address and open it again when the payment has gone through.")
				return
			}
			if err == nil {
				p, err = findPass(ctx, s.DB, id)
			}
		}
		if err != nil {
			guides.Unavailable(w, r, err)
			return
		}
		if p.Revoked {
			guides.WriteMessage(w, http.StatusForbidden, "This pass has ended", "The payment for it was returned.")
			return
		}
		// Only this pass: the email of a purchase proves nothing about who
		// typed it, so it opens no other one here.
		mine := whose{PassID: p.ID}
		lacks, err := missing(ctx, s.DB, cookieToken(r), mine, now)
		if err != nil {
			guides.Unavailable(w, r, err)
			return
		}
		if lacks && now.Sub(p.CreatedAt) > returnWindow {
			guides.WriteMessage(w, http.StatusForbidden, "This link has expired",
				`It opens your guides for an hour after you buy them. To get a new link by email, open any locked guide page and use "Already have a pass?".`)
			return
		}
		if _, err := s.openHere(w, r, mine); err != nil {
			// coverage:ignore reason: missing just read the same pool, so only a failure between the two statements reaches this
			guides.Unavailable(w, r, err)
			// coverage:ignore reason: missing just read the same pool, so only a failure between the two statements reaches this
			return
		}
		redirect(w, r, s.landing(ctx, r.FormValue("badge"), r.FormValue("page")))
	})
}

// openHere makes the browser of r a device of the live passes that mine
// picks, and returns its token. A browser that has them all keeps its
// cookie.
func (s *Shop) openHere(w http.ResponseWriter, r *http.Request, mine whose) (string, error) {
	now, old := clock.Now(r.Context()), cookieToken(r)
	lacks, err := missing(r.Context(), s.DB, old, mine, now)
	if err != nil || !lacks {
		return old, err
	}
	token, err := addDevice(r.Context(), s.DB, old, mine, now)
	if err != nil {
		return "", err
	}
	setCookie(w, token)
	return token, nil
}

// landing is where a reader goes once their pass is open here: the page
// they came from, or the hub when that is unknown. The pass is theirs
// either way, so a fault only changes where they land.
func (s *Shop) landing(ctx context.Context, badge, page string) string {
	if known, err := s.Site.HasPage(ctx, badge, page); err == nil && known {
		return guidePath(badge, page)
	}
	return guideHub
}

// fulfil reads the Checkout Session id from Stripe and grants its pass.
// It reports false for one that is not paid. The state always comes from
// Stripe's API, never from a request. A session that sold something else
// is errNoSession.
func (s *Shop) fulfil(r *http.Request, id string) (bool, error) {
	session, err := s.Stripe.session(r.Context(), id)
	if err != nil {
		return false, err
	}
	if session.Metadata["product"] != product {
		return false, errNoSession
	}
	if !session.paid() {
		return false, nil
	}
	return true, grant(r.Context(), s.DB, session, clock.Now(r.Context()))
}

// event is what the webhook reads of a Stripe event. The object is a
// Checkout Session, a Charge or a Dispute.
type event struct {
	Type string `json:"type"`
	Data struct {
		Object struct {
			ID            string `json:"id"`
			PaymentIntent string `json:"payment_intent"`
			Refunded      bool   `json:"refunded"`
			Status        string `json:"status"`
		} `json:"object"`
	} `json:"data"`
}

// Webhook is POST /api/guides/stripe-webhook. It grants a pass for a paid
// session and ends one after a full refund or a lost dispute. Stripe
// sends an event again until it gets a 2xx, so a fault answers 500, and
// an event that does not matter here answers 200.
func (s *Shop) Webhook() http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if s.Stripe == nil {
			apierr.WriteError(w, "Not found", http.StatusNotFound)
			return
		}
		now := clock.Now(r.Context())
		body, err := io.ReadAll(http.MaxBytesReader(w, r.Body, maxBodyBytes))
		if err != nil || !s.Stripe.signed(r.Header.Get("Stripe-Signature"), body, now) {
			apierr.WriteError(w, "The signature does not match", http.StatusBadRequest)
			return
		}
		var e event
		if err := json.Unmarshal(body, &e); err != nil {
			apierr.WriteError(w, "The body is not an event", http.StatusBadRequest)
			return
		}
		object := e.Data.Object
		switch e.Type {
		case "checkout.session.completed", "checkout.session.async_payment_succeeded":
			if _, err = s.fulfil(r, object.ID); errors.Is(err, errNoSession) {
				log.Printf("guidepass: %s %q is not a pass", e.Type, object.ID)
				err = nil
			}
		case "charge.refunded":
			// Part of the money back does not end the pass.
			if object.Refunded {
				err = revoke(r.Context(), s.DB, object.PaymentIntent, reasonRefunded, now)
			}
		case "charge.dispute.closed":
			if object.Status == "lost" {
				err = revoke(r.Context(), s.DB, object.PaymentIntent, reasonDisputeLost, now)
			}
		}
		if err != nil {
			apierr.WriteInternal(w, r, err)
			return
		}
		w.WriteHeader(http.StatusOK)
	})
}

// guidePath is the address of a page that Site.HasPage knows.
func guidePath(badge, page string) string {
	path := "/merit-badges/" + badge + "/counselor/"
	if page != "" {
		path += page + "/"
	}
	return path
}

// redirect sends the browser on with a GET, and keeps the answer out of
// every cache: it depends on the reader.
func redirect(w http.ResponseWriter, r *http.Request, to string) {
	w.Header().Set("Cache-Control", "private, no-store")
	http.Redirect(w, r, to, http.StatusSeeOther) //nolint:gosec // G710: to is a guide the manifest names, on this host, or the address Stripe answered
}

func noPurchase(w http.ResponseWriter) {
	guides.WriteMessage(w, http.StatusNotFound, "Purchase not found", "This address doesn't belong to a purchase.")
}

// Live reports whether key is a live-mode key: only one of those takes
// real money. Anyone can pay with Stripe's test card in test mode.
func Live(key string) bool {
	return strings.HasPrefix(key, "sk_live_") || strings.HasPrefix(key, "rk_live_")
}
