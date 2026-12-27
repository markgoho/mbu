package main

import (
	"net/http"
	"time"

	"mbu/api/internal/guidepass"
	"mbu/api/internal/guides"
	"mbu/api/internal/ratelimit"
)

// registerGuidesRoutes mounts the paid counselor guides (ADR 0008) and
// the sale of the pass that opens them (ADR 0009). Firebase Hosting sends
// the pages of merit-badge.university here only when it has no file for
// them, so the free guides stay static.
func registerGuidesRoutes(rt *router, d Deps) {
	site := guides.New(d.Guides, guidepass.Reader(d.DB))
	rt.public("GET /merit-badges/{badge}/counselor/{page...}", site.Page())
	rt.public("GET /api/guides/assets/{file}", site.Asset())

	shop := &guidepass.Shop{DB: d.DB, Site: site, Stripe: d.Stripe, Origin: d.SiteOrigin}
	// They call Stripe or send mail, so they are limited (docs/api-design.md section 6).
	limit := func(endpoint string, perHour int) func(http.Handler) http.Handler {
		return ratelimit.Wrap(d.DB, endpoint, []ratelimit.Rule{
			ratelimit.IPRule(d.ClientIP, perHour, time.Hour),
			ratelimit.PeerRule(10*perHour, time.Hour),
		})
	}
	rt.public("POST "+guidepass.CheckoutPath, limit("guides-checkout", 60)(shop.Checkout()),
		exempt("it opens a payment page; nothing is charged until the buyer pays on one"))
	rt.public("GET "+guidepass.ReturnPath, limit("guides-return", 60)(shop.Return()))
	rt.public("POST "+guidepass.WebhookPath, shop.Webhook(),
		exempt("a pass is unique for each payment, and a second revoke changes nothing"))
	rt.public("POST "+guidepass.AccessPath, limit("guides-access", 30)(shop.RequestAccess()),
		exempt("a repeat mails one more link, at most three an hour for a pass"))
	open := limit("guides-open", 60)
	rt.public("GET "+guidepass.OpenPath, open(shop.AskOpen()))
	rt.public("POST "+guidepass.OpenPath, open(shop.Open()), exempt("a browser that is open already changes nothing"))
}
