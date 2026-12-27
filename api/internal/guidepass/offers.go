package guidepass

import (
	_ "embed" // prices.json
	"encoding/json"

	"mbu/api/internal/catalog"
)

// pricesJSON holds the price of each offer in US cents, before tax. The
// locked page shows the same file (scripts/lib/paid-guides.ts), so the two
// cannot drift.
//
//go:embed prices.json
var pricesJSON []byte

// prices is the decoded prices.json.
var prices = func() map[string]int {
	var p map[string]int
	if err := json.Unmarshal(pricesJSON, &p); err != nil || p[offerGuide] == 0 || p[offerAll] == 0 {
		// coverage:ignore reason: prices.json is built in, and every test runs this
		panic("guidepass: prices.json must hold the two prices")
	}
	return p
}()

// The offers, by the value of the button on a locked page.
const (
	offerGuide = "guide"
	offerAll   = "all"
)

// item is one thing to buy.
type item struct {
	// Badge is the guide it opens. "" is every guide.
	Badge string
	Name  string
	Cents int
}

// itemFor is what the button offer sells on a page of badge.
func itemFor(offer, badge string) item {
	if offer == offerAll {
		return item{Name: "All counselor guides, lifetime access", Cents: prices[offerAll]}
	}
	return item{Badge: badge, Name: badgeTitle(badge) + " counselor guide, lifetime access", Cents: prices[offerGuide]}
}

// badgeTitle is the name of badge, or its slug for one that is not in the
// catalog.
func badgeTitle(badge string) string {
	if b, ok := catalog.Lookup(badge); ok {
		return b.Title
	}
	return badge
}
