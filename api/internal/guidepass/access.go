package guidepass

import (
	"database/sql"
	"errors"
	"net/http"
	"slices"

	"mbu/api/internal/clock"
	"mbu/api/internal/guides"
)

// The paths of the access link: the form that asks for one, and the
// address in the mail.
const (
	AccessPath = "/api/guides/access"
	OpenPath   = "/api/guides/open"
)

// maxFormBytes bounds the body of the two forms.
const maxFormBytes = 16 << 10

// RequestAccess is POST /api/guides/access, the "Already have a pass?"
// form on a locked page. It asks for a link to the email of the purchase.
// The answer is the same with and without a pass, so it tells nobody who
// bought one. It works with no Stripe key: a pass outlives the sale.
func (s *Shop) RequestAccess() http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		r.Body = http.MaxBytesReader(w, r.Body, maxFormBytes)
		ctx := r.Context()
		email := normalEmail(r.PostFormValue("email"))
		if email == "" {
			guides.WriteMessage(w, http.StatusBadRequest, "Enter your email address",
				"Go back and enter the email address you bought the pass with.")
			return
		}
		badge, page := r.PostFormValue("badge"), r.PostFormValue("page")
		known, err := s.Site.HasPage(ctx, badge, page)
		if err != nil {
			guides.Unavailable(w, r, err)
			return
		}
		if !known {
			badge, page = "", ""
		}
		if err := requestLink(ctx, s.DB, email, badge, page, clock.Now(ctx)); err != nil {
			guides.Unavailable(w, r, err)
			return
		}
		guides.WriteMessage(w, http.StatusOK, "Check your email",
			"If that address has a pass, a link that opens the guides will arrive in a few minutes. It works once, for an hour. "+
				"If nothing comes, check your spam folder, and check that it's the address you gave when you paid.")
	})
}

// AskOpen is GET /api/guides/open, the address in the mail. It changes
// nothing and shows a button, because mail scanners open every link and
// would use it up.
func (s *Shop) AskOpen() http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		token := r.FormValue("token")
		works, err := linkWorks(r.Context(), s.DB, token, clock.Now(r.Context()))
		if err != nil {
			guides.Unavailable(w, r, err)
			return
		}
		if !works {
			deadLink(w)
			return
		}
		guides.WriteAction(w, "Open the counselor guides",
			"This opens the guides in the browser you're using now, until your pass ends. To read them in another browser, copy this page's address there first.",
			guides.Action{Path: OpenPath, Field: "token", Value: token, Button: "Open the guides"})
	})
}

// Open is POST /api/guides/open, the button on that page. It uses the
// link up, gives this browser its cookie, and goes to the page the link
// was asked from.
func (s *Shop) Open() http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		r.Body = http.MaxBytesReader(w, r.Body, maxFormBytes)
		now := clock.Now(r.Context())
		link, err := useLink(r.Context(), s.DB, r.PostFormValue("token"), now)
		if errors.Is(err, sql.ErrNoRows) {
			deadLink(w)
			return
		}
		if err != nil {
			guides.Unavailable(w, r, err)
			return
		}
		// The mail went to the address of the purchases, so all of them
		// open here.
		token, err := s.openHere(w, r, whose{Email: link.Email})
		if err != nil {
			guides.Unavailable(w, r, err)
			return
		}
		badges, err := held(r.Context(), s.DB, token, now)
		if err != nil {
			// coverage:ignore reason: openHere just used the same pool, so only a failure between the two reaches this
			guides.Unavailable(w, r, err)
			// coverage:ignore reason: openHere just used the same pool, so only a failure between the two reaches this
			return
		}
		to := s.landing(r.Context(), link.Badge, link.Page)
		if to == guideHub || slices.Contains(badges, "") || slices.Contains(badges, link.Badge) {
			redirect(w, r, to)
			return
		}
		// They asked from a guide they did not buy: say what is open, or
		// the locked page would look like a link that failed.
		var open []guides.Link
		for _, badge := range badges {
			open = append(open, guides.Link{Path: guidePath(badge, ""), Text: badgeTitle(badge)})
		}
		guides.WriteLinks(w, "Your guides are open",
			"You don't have a pass for the "+badgeTitle(link.Badge)+" guide. This browser now opens:", open)
	})
}

func deadLink(w http.ResponseWriter) {
	guides.WriteMessage(w, http.StatusForbidden, "This link doesn't work anymore",
		`A link works once, for an hour, while the pass lasts. To get a new one, open any locked guide page and use "Already have a pass?".`)
}
