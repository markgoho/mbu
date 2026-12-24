package main

import (
	"context"
	"errors"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"testing/fstest"
	"time"

	"mbu/api/internal/guides"

	"google.golang.org/api/option"
)

const (
	guideOverview = "/merit-badges/chess/counselor/"
	guidePage     = guideOverview + "req1/"
	guideCSS      = "/api/guides/assets/site.min.0f.css"
	guideStyle    = "body{}"
	guideGone     = "not found"
)

// guideFiles is one published version with one released badge.
func guideFiles() fstest.MapFS {
	return fstest.MapFS{
		"current.json":                             {Data: []byte(`{"version":"v1","badges":{"chess":["req1"]}}`)},
		"versions/v1/open/chess/index.html":        {Data: []byte("the overview")},
		"versions/v1/paid/chess/req1/index.html":   {Data: []byte("the paid page")},
		"versions/v1/locked/chess/req1/index.html": {Data: []byte("the locked page")},
		"versions/v1/open/art/index.html":          {Data: []byte("not in the manifest")},
		"assets/site.min.0f.css":                   {Data: []byte(guideStyle)},
	}
}

// guideAnswer is what a test reads of a response.
type guideAnswer struct {
	status int
	header http.Header
	body   string
}

// getGuide sends one GET.
func getGuide(t *testing.T, h http.Handler, path string) guideAnswer {
	t.Helper()
	resp := serve(t, h, http.MethodGet, path, "")
	defer resp.Body.Close()
	body, err := io.ReadAll(resp.Body)
	if err != nil {
		t.Fatalf("read the body: %v", err)
	}
	return guideAnswer{resp.StatusCode, resp.Header, string(body)}
}

func TestGuides_WhoSeesWhat(t *testing.T) {
	d := testDeps()
	d.Guides = guides.Files{FS: guideFiles()}
	noPass := routes(d)
	d.GuidePass = func(*http.Request) (bool, error) { return true, nil }
	withPass := routes(d)
	d.GuidePass = func(*http.Request) (bool, error) { return false, errors.New("database down") }
	passFails := routes(d)
	d.Guides = nil
	noStore := routes(d)

	const never = "private, no-store"
	tests := []struct {
		name    string
		handler http.Handler
		path    string
		status  int
		body    string
		cache   string
		noindex bool
	}{
		{"the overview is free", noPass, guideOverview, 200, "the overview", "public, max-age=300, s-maxage=600", false},
		{"a requirement page is locked", noPass, guidePage, 200, "the locked page", never, true},
		{"a pass opens it", withPass, guidePage, 200, "the paid page", never, true},
		{"a failed pass check does not open it", passFails, guidePage, 503, "try again", never, true},
		{"the overview needs no pass check", passFails, guideOverview, 200, "the overview", "public, max-age=300, s-maxage=600", false},
		{"an unreleased badge", withPass, "/merit-badges/art/counselor/", 404, guideGone, never, true},
		{"an unknown page", withPass, guideOverview + "req9/", 404, guideGone, never, true},
		{"a deeper path", withPass, guidePage + "x/", 404, guideGone, never, true},
		{"no store", noStore, guideOverview, 404, guideGone, never, true},
		{"the stylesheet", noPass, guideCSS, 200, guideStyle, "public, max-age=31536000, immutable", false},
		{"an unknown stylesheet", noPass, "/api/guides/assets/other.css", 404, guideGone, never, true},
		{"a file that is no stylesheet", noPass, "/api/guides/assets/current.json", 404, guideGone, never, true},
		{"an encoded path out of the folder", noPass, "/api/guides/assets/..%2Fcurrent.json", 404, guideGone, never, true},
		{"a stylesheet with no store", noStore, guideCSS, 404, guideGone, never, true},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := getGuide(t, tt.handler, tt.path)
			if got.status != tt.status || !strings.Contains(got.body, tt.body) {
				t.Errorf("GET %s = %d %q, want %d with %q", tt.path, got.status, got.body, tt.status, tt.body)
			}
			if cache := got.header.Get("Cache-Control"); cache != tt.cache {
				t.Errorf("Cache-Control = %q, want %q", cache, tt.cache)
			}
			if noindex := got.header.Get("X-Robots-Tag") == "noindex"; noindex != tt.noindex {
				t.Errorf("noindex = %v, want %v", noindex, tt.noindex)
			}
		})
	}
}

func TestGuides_RedirectsToTheFolder(t *testing.T) {
	d := testDeps()
	d.Guides = guides.Files{FS: guideFiles()}
	h := routes(d)
	for path, want := range map[string]string{
		"/merit-badges/chess/counselor": guideOverview,
		guideOverview + "req1":          guidePage,
	} {
		got := getGuide(t, h, path)
		if to := got.header.Get("Location"); got.status/100 != 3 || to != want {
			t.Errorf("GET %s = %d to %q, want a redirect to %q", path, got.status, to, want)
		}
	}
}

// brokenStore fails each read of a name with the prefix fail.
type brokenStore struct {
	guides.Store
	fail string
}

func (b *brokenStore) Get(ctx context.Context, name string) ([]byte, error) {
	if b.fail != "" && strings.HasPrefix(name, b.fail) {
		return nil, errors.New("storage down")
	}
	return b.Store.Get(ctx, name) //nolint:wrapcheck // ErrNotFound must reach the Site as it is
}

func TestGuides_ManifestIsReadAgainAfterAMinute(t *testing.T) {
	files := guideFiles()
	store := &brokenStore{Store: guides.Files{FS: files}}
	now := testNow
	d := testDeps()
	d.Guides = store
	d.Now = func() time.Time { return now }
	h := routes(d)
	status := func(path string) int {
		return getGuide(t, h, path).status
	}

	// A first read that fails has nothing to fall back on.
	store.fail = "current"
	if got := status(guideOverview); got != http.StatusServiceUnavailable {
		t.Fatalf("no manifest yet: %d, want 503", got)
	}
	store.fail = ""
	if got := status(guideOverview); got != http.StatusOK {
		t.Fatalf("the manifest is back: %d, want 200", got)
	}

	// Taking a badge back shows after the TTL, not before.
	files["current.json"].Data = []byte(`{"version":"v1","badges":{}}`)
	if got := status(guideOverview); got != http.StatusOK {
		t.Errorf("inside the TTL: %d, want 200", got)
	}
	// A failed read keeps the last manifest.
	now = now.Add(time.Minute)
	store.fail = "current"
	if got := status(guideOverview); got != http.StatusOK {
		t.Errorf("storage down with a manifest: %d, want 200", got)
	}
	now = now.Add(time.Minute)
	store.fail = ""
	if got := status(guideOverview); got != http.StatusNotFound {
		t.Errorf("after the badge is taken back: %d, want 404", got)
	}
}

func TestGuides_StorageFaults(t *testing.T) {
	tests := []struct {
		name   string
		change func(files fstest.MapFS, store *brokenStore)
		path   string
		status int
	}{
		{"nothing published yet", func(f fstest.MapFS, _ *brokenStore) { delete(f, "current.json") }, guideOverview, 404},
		{"a broken manifest", func(f fstest.MapFS, _ *brokenStore) { f["current.json"].Data = []byte("{") }, guideOverview, 503},
		{"a page the manifest names is missing", func(f fstest.MapFS, _ *brokenStore) { delete(f, "versions/v1/open/chess/index.html") }, guideOverview, 503},
		{"the stylesheet cannot be read", func(_ fstest.MapFS, s *brokenStore) { s.fail = "assets/" }, guideCSS, 503},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			files := guideFiles()
			store := &brokenStore{Store: guides.Files{FS: files}}
			tt.change(files, store)
			d := testDeps()
			d.Guides = store
			if got := getGuide(t, routes(d), tt.path).status; got != tt.status {
				t.Errorf("GET %s = %d, want %d", tt.path, got, tt.status)
			}
		})
	}
}

// guideEnv is a getenv that knows one variable.
func guideEnv(name, value string) func(string) string {
	return func(key string) string {
		if key == name {
			return value
		}
		return ""
	}
}

func TestGuideStore_Bucket(t *testing.T) {
	gcs := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch {
		case strings.HasSuffix(r.URL.Path, "/guides-bucket/there.css"):
			_, _ = io.WriteString(w, guideStyle)
		case strings.HasSuffix(r.URL.Path, "/guides-bucket/short.css"):
			// Promise more than is sent, so the read fails half way.
			w.Header().Set("Content-Length", "100")
			_, _ = io.WriteString(w, "bo")
		case strings.HasSuffix(r.URL.Path, "/guides-bucket/refused.css"):
			w.WriteHeader(http.StatusForbidden)
		default:
			w.WriteHeader(http.StatusNotFound)
		}
	}))
	defer gcs.Close()

	store, err := guideStore(t.Context(), guideEnv("GUIDES_BUCKET", "guides-bucket"),
		option.WithEndpoint(gcs.URL), option.WithoutAuthentication())
	if err != nil {
		t.Fatalf("guideStore: %v", err)
	}
	if body, err := store.Get(t.Context(), "there.css"); err != nil || string(body) != guideStyle {
		t.Errorf("Get(there.css) = %q, %v", body, err)
	}
	if _, err := store.Get(t.Context(), "gone.css"); !errors.Is(err, guides.ErrNotFound) {
		t.Errorf("Get(gone.css) = %v, want ErrNotFound", err)
	}
	for _, name := range []string{"refused.css", "short.css"} {
		if _, err := store.Get(t.Context(), name); err == nil || errors.Is(err, guides.ErrNotFound) {
			t.Errorf("Get(%s) = %v, want a fault that is not ErrNotFound", name, err)
		}
	}

	if _, err := guideStore(t.Context(), guideEnv("GUIDES_BUCKET", "guides-bucket"),
		option.WithoutAuthentication(), option.WithAPIKey("both")); err == nil {
		t.Error("guideStore with options that contradict each other: no error")
	}
}

func TestGuideStore_Folder(t *testing.T) {
	dir := t.TempDir()
	if err := os.WriteFile(filepath.Join(dir, "a.css"), []byte(guideStyle), 0o600); err != nil {
		t.Fatal(err)
	}
	store, err := guideStore(t.Context(), guideEnv("GUIDES_DIR", dir))
	if err != nil {
		t.Fatalf("guideStore: %v", err)
	}
	if body, err := store.Get(t.Context(), "a.css"); err != nil || string(body) != guideStyle {
		t.Errorf("Get(a.css) = %q, %v", body, err)
	}
	if _, err := store.Get(t.Context(), "../a.css"); err == nil || errors.Is(err, guides.ErrNotFound) {
		t.Errorf("Get(../a.css) = %v, want a refusal", err)
	}
	if store, err := guideStore(t.Context(), guideEnv("", "")); store != nil || err != nil {
		t.Errorf("guideStore with nothing set = %v, %v, want nil, nil", store, err)
	}
}
