package main

import "mbu/api/internal/guides"

// registerGuidesRoutes mounts the paid counselor guides (ADR 0008).
// Firebase Hosting sends these paths of merit-badge.university here only
// when it has no file for them, so the free guides stay static.
func registerGuidesRoutes(rt *router, d Deps) {
	site := guides.New(d.Guides, d.GuidePass)
	rt.public("GET /merit-badges/{badge}/counselor/{page...}", site.Page())
	rt.public("GET /api/guides/assets/{file}", site.Asset())
}
