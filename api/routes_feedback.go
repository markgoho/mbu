package main

import (
	"time"

	"mbu/api/internal/feedback"
	"mbu/api/internal/ratelimit"
)

// registerFeedbackRoutes mounts the public site's feedback form (ADR
// 0010). Anyone can send it, so it is limited (docs/api-design.md
// section 6).
func registerFeedbackRoutes(rt *router, d Deps) {
	limit := ratelimit.Wrap(d.DB, "feedback", []ratelimit.Rule{
		ratelimit.IPRule(d.ClientIP, 30, time.Hour),
		ratelimit.PeerRule(300, time.Hour),
	})
	rt.public("POST "+feedback.Path, limit(feedback.Submit(d.Feedback, d.SiteOrigin)),
		exempt("no Caller to scope a key by; a repeat opens a second issue, which is closed by hand"))
}
