// Package guides serves the paid counselor guides of merit-badge.university
// (ADR 0008). The pages are built in the private repo and stored in a
// private bucket: this package reads them and decides who sees which.
//
// The layout is what scripts/build-paid-guides.ts writes: current.json
// names the version in use and its pages, and each version is a complete
// set that never changes, so a page is never half old and half new.
package guides

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"html"
	"io"
	"log"
	"net/http"
	"regexp"
	"slices"
	"strings"
	"sync"
	"time"

	"mbu/api/internal/clock"
)

// ErrNotFound is what a Store returns for a name it does not hold.
var ErrNotFound = errors.New("guides: no such file")

// Store reads the published files. Get returns ErrNotFound for a name
// that is not there.
type Store interface {
	Get(ctx context.Context, name string) ([]byte, error)
}

// HasPass reports whether the request comes from somebody who may read
// the requirement pages. It may set a cookie on w, so nothing may cache
// the answer.
type HasPass func(w http.ResponseWriter, r *http.Request, badge string) (bool, error)

// manifestTTL is how long one instance uses the manifest it read. It
// bounds how long a new release, or a guide taken back, takes to show.
const manifestTTL = time.Minute

// The Cache-Control values. An overview is the same for everybody, so
// the CDN may keep it. A requirement page depends on the reader, so
// nothing keeps it.
const (
	cacheOverview = "public, max-age=300, s-maxage=600"
	cacheNever    = "private, no-store"
	cacheAsset    = "public, max-age=31536000, immutable"
)

// manifest is current.json: the version in use, and each released
// badge's requirement pages.
type manifest struct {
	Version string              `json:"version"`
	Badges  map[string][]string `json:"badges"`
}

// Site serves the guides of one Store.
type Site struct {
	store   Store
	hasPass HasPass

	mu     sync.Mutex
	cached manifest
	readAt time.Time
}

// New builds a Site. A nil store holds no guide, so every page is a 404:
// the local stack and CI run that way.
func New(store Store, hasPass HasPass) *Site {
	return &Site{store: store, hasPass: hasPass}
}

// manifest returns the current manifest, read again when the last one is
// older than manifestTTL. When that read fails, the last one stays in
// use: a short storage fault does not take the guides down.
func (s *Site) manifest(ctx context.Context) (manifest, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	now := clock.Now(ctx)
	if !s.readAt.IsZero() && now.Sub(s.readAt) < manifestTTL {
		return s.cached, nil
	}
	fresh, err := s.readManifest(ctx)
	if err != nil {
		if s.readAt.IsZero() {
			return manifest{}, err
		}
		log.Printf("guides: keeping version %s: %v", s.cached.Version, err)
		fresh = s.cached
	}
	s.cached, s.readAt = fresh, now
	return fresh, nil
}

func (s *Site) readManifest(ctx context.Context) (manifest, error) {
	body, err := s.store.Get(ctx, "current.json")
	if err != nil {
		return manifest{}, fmt.Errorf("read the manifest: %w", err)
	}
	var m manifest
	if err := json.Unmarshal(body, &m); err != nil {
		return manifest{}, fmt.Errorf("decode the manifest: %w", err)
	}
	return m, nil
}

// lookup returns the manifest, and whether page is a published page of a
// released badge. "" is the overview. No store, or a store with nothing
// published yet, has no page.
func (s *Site) lookup(ctx context.Context, badge, page string) (m manifest, known bool, err error) {
	if s.store == nil {
		return manifest{}, false, nil
	}
	m, err = s.manifest(ctx)
	if errors.Is(err, ErrNotFound) {
		return manifest{}, false, nil
	}
	if err != nil {
		return manifest{}, false, err
	}
	pages, released := m.Badges[badge]
	return m, released && (page == "" || slices.Contains(pages, page)), nil
}

// HasPage reports whether page is a published page of a released badge.
// "" is the overview.
func (s *Site) HasPage(ctx context.Context, badge, page string) (bool, error) {
	_, known, err := s.lookup(ctx, badge, page)
	return known, err
}

// Page is GET /merit-badges/{badge}/counselor/{page...}: the overview
// for everybody, and a requirement page or its locked twin. Only a page
// that the manifest names reaches the store, so no path from a request
// is ever used as a file name.
func (s *Site) Page() http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		badge, rest := r.PathValue("badge"), r.PathValue("page")
		page := strings.TrimSuffix(rest, "/")
		m, known, err := s.lookup(r.Context(), badge, page)
		if err != nil {
			Unavailable(w, r, err)
			return
		}
		if !known || (page == "" && rest != "") {
			notFound(w)
			return
		}
		if rest == "" {
			s.send(w, r, cacheOverview, fmt.Sprintf("versions/%s/open/%s/index.html", m.Version, badge))
			return
		}
		if page == rest {
			// The pages' own links are relative to the folder.
			http.Redirect(w, r, "/merit-badges/"+badge+"/counselor/"+page+"/", http.StatusMovedPermanently) //nolint:gosec // G710: badge and page are names the manifest holds, on this host
			return
		}
		pass, err := s.hasPass(w, r, badge)
		if err != nil {
			Unavailable(w, r, err)
			return
		}
		kind := "locked"
		if pass {
			kind = "paid"
		}
		w.Header().Set("X-Robots-Tag", "noindex")
		s.send(w, r, cacheNever, fmt.Sprintf("versions/%s/%s/%s/%s/index.html", m.Version, kind, badge, page))
	})
}

// send answers with the stored HTML page name.
func (s *Site) send(w http.ResponseWriter, r *http.Request, cache, name string) {
	body, err := s.store.Get(r.Context(), name)
	if err != nil {
		// The manifest names it, so a missing page is a fault, not a 404.
		Unavailable(w, r, err)
		return
	}
	writePage(w, http.StatusOK, cache, body)
}

// assetName is the shape of a stylesheet's name. The hash in it is what
// makes the long cache time safe.
var assetName = regexp.MustCompile(`^[a-z0-9-]+(\.[a-z0-9-]+)*\.css$`)

// Asset is GET /api/guides/assets/{file}: the stylesheets of the pages.
// An old version's stylesheet stays, because a cached overview may still
// ask for it.
func (s *Site) Asset() http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		file := r.PathValue("file")
		if s.store == nil || !assetName.MatchString(file) {
			notFound(w)
			return
		}
		body, err := s.store.Get(r.Context(), "assets/"+file)
		if errors.Is(err, ErrNotFound) {
			notFound(w)
			return
		}
		if err != nil {
			Unavailable(w, r, err)
			return
		}
		w.Header().Set("Content-Type", "text/css; charset=utf-8")
		w.Header().Set("Cache-Control", cacheAsset)
		// coverage:ignore reason: a write fails only when the client is gone
		_, _ = w.Write(body) //nolint:gosec // G705: the body is a published file, or a message with its text escaped
	})
}

// notFound is the 404 of a page that is not there. A person reads it, so
// it is a page and not the JSON body of apierr.
func notFound(w http.ResponseWriter) {
	WriteMessage(w, http.StatusNotFound, "Page not found", "There's no counselor guide page at this address.")
}

// Unavailable logs err and answers 503 with a page.
func Unavailable(w http.ResponseWriter, r *http.Request, err error) {
	log.Printf("guides: %q %q: %v", r.Method, r.URL.Path, err) //nolint:gosec // G706: %q escapes the request fields, so a crafted path cannot forge a log line
	WriteMessage(w, http.StatusServiceUnavailable, "This page isn't loading right now", "Please try again in a minute.")
}

// WriteMessage answers a person with a short page that nothing caches.
func WriteMessage(w http.ResponseWriter, status int, title, text string) {
	writeShort(w, status, title, text, `<p><a href="/counselors/">All counselor guides</a></p>`)
}

// Action is a button that posts one field to Path.
type Action struct {
	Path, Field, Value, Button string
}

// WriteAction answers with a short page that posts a by itself, and has a
// button for a browser that runs no script. The page's
// address can hold a secret, so no other site gets it as a referrer.
func WriteAction(w http.ResponseWriter, title, text string, a Action) {
	// Not "no-referrer": with it the browser posts the form with the
	// Origin "null", which csrf.Wrap refuses.
	w.Header().Set("Referrer-Policy", "same-origin")
	writeShort(w, http.StatusOK, title, text, fmt.Sprintf(
		`<form method="post" action="%s"><input type="hidden" name="%s" value="%s"><button type="submit">%s</button></form><script>document.forms[0].submit()</script>`,
		html.EscapeString(a.Path), html.EscapeString(a.Field), html.EscapeString(a.Value), html.EscapeString(a.Button)))
}

// Link is a link to a page of the site.
type Link struct{ Path, Text string }

// WriteLinks answers with a short page that lists links.
func WriteLinks(w http.ResponseWriter, title, text string, links []Link) {
	var list strings.Builder
	for _, l := range links {
		fmt.Fprintf(&list, `<li><a href="%s">%s</a></li>`, html.EscapeString(l.Path), html.EscapeString(l.Text))
	}
	writeShort(w, http.StatusOK, title, text, "<ul>"+list.String()+"</ul>")
}

// writeShort writes a page of a title, a text and the HTML end.
func writeShort(w http.ResponseWriter, status int, title, text, end string) {
	w.Header().Set("X-Robots-Tag", "noindex")
	// Without a value here, the CDN keeps a 404 for ten minutes, which
	// would hide a new release.
	writePage(w, status, cacheNever, fmt.Appendf(nil, `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>%[1]s | Merit Badge University</title>
<style>body{max-width:36rem;margin:15vh auto;padding:0 1.25rem;font:1.125rem/1.6 system-ui,sans-serif}button{padding:.6em 1.2em;border:0;border-radius:.4em;background:#45653a;color:#fff;font:inherit;font-weight:600;cursor:pointer}</style>
</head>
<body>
<h1>%[1]s</h1>
<p>%[2]s</p>
%[3]s
</body>
</html>
`, html.EscapeString(title), html.EscapeString(text), end))
}

func writePage(w http.ResponseWriter, status int, cache string, body []byte) {
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Header().Set("Cache-Control", cache)
	w.WriteHeader(status)
	// coverage:ignore reason: a write fails only when the client is gone
	_, _ = w.Write(body) //nolint:gosec // G705: the body is a published file, or a message with its text escaped
}

// maxFileBytes bounds one read. A page is about 170 KB.
const maxFileBytes = 8 << 20

// readAll reads and closes a stored file.
func readAll(f io.ReadCloser, name string) ([]byte, error) {
	defer func() { _ = f.Close() }()
	body, err := io.ReadAll(io.LimitReader(f, maxFileBytes))
	if err != nil {
		return nil, fmt.Errorf("read %s: %w", name, err)
	}
	return body, nil
}
