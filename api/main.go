// Command api runs mbu-api, the event-platform API on Cloud Run.
package main

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"log"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"
	"time"

	"mbu/api/internal/authn"
	"mbu/api/internal/clientip"
	"mbu/api/internal/clock"
	"mbu/api/internal/feedback"
	"mbu/api/internal/guidepass"
	"mbu/api/internal/guides"
	"mbu/api/internal/internalauth"
	"mbu/api/internal/mail"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/stdlib"
	"google.golang.org/api/option"
)

// resolvePort reads PORT, which Cloud Run sets, and defaults to 8080.
func resolvePort(getenv func(string) string) string {
	if port := getenv("PORT"); port != "" {
		return port
	}
	return "8080"
}

// errNoProjectID stops startup when GCP_PROJECT_ID is unset. Without it
// the Admin SDK starts, then refuses every ID token, so every
// authenticated route answers 401 and nothing says why.
var errNoProjectID = errors.New("GCP_PROJECT_ID is not set")

// firebaseProjectID reads GCP_PROJECT_ID, the Firebase project whose ID
// tokens the API accepts.
func firebaseProjectID(getenv func(string) string) (string, error) {
	projectID := strings.TrimSpace(getenv("GCP_PROJECT_ID"))
	if projectID == "" {
		return "", errNoProjectID
	}
	return projectID, nil
}

// errNoDatabaseURL stops startup when DATABASE_URL is unset, so the
// service never serves a route that would fail on its first query.
var errNoDatabaseURL = errors.New("DATABASE_URL is not set")

// maxOpenConns is the pool size of one instance. db-f1-micro allows 25
// connections, 3 of them kept for superusers. During a deploy the old
// and new revisions both run, each with at most 2 instances (Cloud Run
// max_instance_count, terraform/cloud_run.tf): 2 x 2 x 4 = 16, which
// leaves room for the migration and a psql session.
// api/docs/infrastructure.md has the numbers.
const maxOpenConns = 4

// errBadMaxConns stops startup when DATABASE_MAX_CONNS is set to anything
// but a whole number from 1 to maxOpenConns.
var errBadMaxConns = fmt.Errorf("DATABASE_MAX_CONNS is not a whole number from 1 to %d", maxOpenConns)

// poolSize reads DATABASE_MAX_CONNS: unset is maxOpenConns. The paywall
// sandbox sets less, because it shares the instance (paywall-sandbox.md).
func poolSize(getenv func(string) string) (int, error) {
	raw := strings.TrimSpace(getenv("DATABASE_MAX_CONNS"))
	if raw == "" {
		return maxOpenConns, nil
	}
	size, err := strconv.Atoi(raw)
	if err != nil || size < 1 || size > maxOpenConns {
		return 0, fmt.Errorf("%w: %q", errBadMaxConns, raw)
	}
	return size, nil
}

// openDB opens the Postgres pool from DATABASE_URL with the pgx driver.
// The URL logs in as a member of app_runtime (ADR 0002). A malformed URL
// stops startup; the pool does not connect yet, so a database that is
// down fails the first query, not startup. The pool holds at most
// poolSize connections.
func openDB(getenv func(string) string) (*sql.DB, error) {
	dsn := strings.TrimSpace(getenv("DATABASE_URL"))
	if dsn == "" {
		return nil, errNoDatabaseURL
	}
	cfg, err := pgx.ParseConfig(dsn)
	if err != nil {
		return nil, fmt.Errorf("parse DATABASE_URL: %w", err)
	}
	size, err := poolSize(getenv)
	if err != nil {
		return nil, err
	}
	db := stdlib.OpenDB(*cfg)
	db.SetMaxOpenConns(size)
	db.SetMaxIdleConns(size)
	return db, nil
}

// errBadProxyHops stops startup when CLIENT_IP_PROXY_HOPS is set to
// anything but a whole number of 0 or more.
var errBadProxyHops = errors.New("CLIENT_IP_PROXY_HOPS is not a whole number of 0 or more")

// clientIPProxyHops reads CLIENT_IP_PROXY_HOPS, the number of proxies in
// front of Cloud Run's front end that append to X-Forwarded-For (see
// package clientip): unset is 0, a direct call; behind the Firebase
// Hosting rewrite it is 1. A value that is not a whole number of 0 or
// more stops startup (errBadProxyHops), so a typo cannot silently change
// the rate-limit key.
func clientIPProxyHops(getenv func(string) string) (int, error) {
	raw := strings.TrimSpace(getenv("CLIENT_IP_PROXY_HOPS"))
	if raw == "" {
		return 0, nil
	}
	hops, err := strconv.Atoi(raw)
	if err != nil || hops < 0 {
		return 0, fmt.Errorf("%w: %q", errBadProxyHops, raw)
	}
	return hops, nil
}

// errNoExpectedOrigins stops startup when EXPECTED_ORIGINS names no
// origin. Without one, csrf.Wrap refuses every state-changing request
// from a browser, and nothing says why.
var errNoExpectedOrigins = errors.New("EXPECTED_ORIGINS is not set")

// expectedOrigins reads EXPECTED_ORIGINS, the comma-separated browser
// origins of the app (scheme, host and port, no path), for csrf.Wrap
// (ADR 0007).
func expectedOrigins(getenv func(string) string) ([]string, error) {
	var origins []string
	for origin := range strings.SplitSeq(getenv("EXPECTED_ORIGINS"), ",") {
		if origin = strings.TrimSpace(origin); origin != "" {
			origins = append(origins, origin)
		}
	}
	if len(origins) == 0 {
		return nil, errNoExpectedOrigins
	}
	return origins, nil
}

// internalGuard builds the guard of /api/internal/** (ADR 0005) from
// the environment. getenv and validate are parameters, so a test can
// assert what the service accepts as an internal caller; main() passes
// internalauth.GoogleValidator.
//
// INTERNAL_OIDC_AUDIENCE is the Cloud Run service's own base URL, and
// INTERNAL_OIDC_CALLERS the comma-separated service accounts whose
// tokens are accepted. INTERNAL_WORKER_SECRET is the local stack's
// mechanism and is deliberately unset on Cloud Run: unset means the
// X-Internal-Secret header is refused. With nothing set, the guard
// refuses every request, and the service still starts.
func internalGuard(getenv func(string) string, validate internalauth.ValidateFunc) *internalauth.Guard {
	return internalauth.New(internalauth.Config{
		Audience: getenv("INTERNAL_OIDC_AUDIENCE"),
		Callers:  strings.Split(getenv("INTERNAL_OIDC_CALLERS"), ","),
		Validate: validate,
		Secret:   getenv("INTERNAL_WORKER_SECRET"),
	})
}

// mailSender builds the Sender of the outbox drain from the environment.
// With MAILGUN_API_KEY unset (the local stack, CI) it is a FakeSender
// that logs each mail, so no local run can send real mail. Otherwise
// MAILGUN_DOMAIN (default mg.merit-badge.university) and
// MAILGUN_API_BASE (default Mailgun's US host) apply.
func mailSender(getenv func(string) string, logf func(string, ...any)) mail.Sender {
	key := strings.TrimSpace(getenv("MAILGUN_API_KEY"))
	if key == "" {
		logf("mail: MAILGUN_API_KEY is not set: the drain logs each mail and sends none")
		return &mail.FakeSender{Logf: logf}
	}
	return mail.NewMailgunSender(key, strings.TrimSpace(getenv("MAILGUN_DOMAIN")),
		strings.TrimSpace(getenv("MAILGUN_API_BASE")))
}

// guideStore opens the published paid counselor guides (ADR 0008):
// GUIDES_BUCKET on Cloud Run, or GUIDES_DIR, a folder that
// scripts/build-paid-guides.ts wrote, on a local run. With neither set
// there are no guides, and the service still starts.
func guideStore(ctx context.Context, getenv func(string) string, opts ...option.ClientOption) (guides.Store, error) {
	if bucket := strings.TrimSpace(getenv("GUIDES_BUCKET")); bucket != "" {
		store, err := guides.OpenBucket(ctx, bucket, opts...)
		if err != nil {
			return nil, fmt.Errorf("GUIDES_BUCKET: %w", err)
		}
		return store, nil
	}
	if dir := strings.TrimSpace(getenv("GUIDES_DIR")); dir != "" {
		return guides.Files{FS: os.DirFS(dir)}, nil
	}
	return nil, nil //nolint:nilnil // no store is a valid state: routes() then serves no guide
}

// The refusals of guideStripe.
var (
	errStripeIncomplete = errors.New("STRIPE_SECRET_KEY is set, so STRIPE_WEBHOOK_SECRET and STRIPE_GUIDES_PRICE_ID must be too")
	errStripeTestKey    = errors.New("GUIDES_BUCKET is set, so STRIPE_SECRET_KEY must be a live key")
	errStripeLiveKey    = errors.New("GUIDES_BUCKET is not set, so STRIPE_SECRET_KEY must be a test key")
)

// guideStripe builds the seller of the guide pass (ADR 0009) from
// STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET and STRIPE_GUIDES_PRICE_ID.
// With no key nothing is for sale. A key without the other two stops
// startup: a buyer could pay and get nothing. So does a test key next to
// the real guides: Stripe's test card would open them for free. And so
// does a live key without them: a sandbox must not take real money.
func guideStripe(getenv func(string) string) (*guidepass.Stripe, error) {
	key := strings.TrimSpace(getenv("STRIPE_SECRET_KEY"))
	if key == "" {
		return nil, nil //nolint:nilnil // no seller is a valid state: every requirement page stays locked
	}
	webhookSecret := strings.TrimSpace(getenv("STRIPE_WEBHOOK_SECRET"))
	priceID := strings.TrimSpace(getenv("STRIPE_GUIDES_PRICE_ID"))
	if webhookSecret == "" || priceID == "" {
		return nil, errStripeIncomplete
	}
	realGuides := strings.TrimSpace(getenv("GUIDES_BUCKET")) != ""
	switch live := guidepass.Live(key); {
	case realGuides && !live:
		return nil, errStripeTestKey
	case !realGuides && live:
		return nil, errStripeLiveKey
	}
	return guidepass.NewStripe(key, webhookSecret, priceID), nil
}

// siteOrigin reads SITE_ORIGIN, the public site that Stripe sends a buyer
// back to. Unset, it is the real one.
func siteOrigin(getenv func(string) string) string {
	if origin := strings.TrimSuffix(strings.TrimSpace(getenv("SITE_ORIGIN")), "/"); origin != "" {
		return origin
	}
	return "https://merit-badge.university"
}

// The refusals of feedbackIssues.
var (
	errFeedbackIncomplete = errors.New("FEEDBACK_REPO and FEEDBACK_GITHUB_TOKEN must be set together")
	errBadFeedbackRepo    = errors.New("FEEDBACK_REPO is not owner/name")
)

// repoName is a GitHub repository as owner/name.
var repoName = regexp.MustCompile(`^[A-Za-z0-9-]+/[A-Za-z0-9_.-]+$`)

// feedbackIssues builds the client that opens the site's feedback as
// issues (ADR 0010) from FEEDBACK_REPO and FEEDBACK_GITHUB_TOKEN. With
// neither, feedback is off. One without the other, or a name that is not
// a repository, stops startup: every message would be lost.
func feedbackIssues(getenv func(string) string) (*feedback.GitHub, error) {
	repo := strings.TrimSpace(getenv("FEEDBACK_REPO"))
	token := strings.TrimSpace(getenv("FEEDBACK_GITHUB_TOKEN"))
	switch {
	case repo == "" && token == "":
		return nil, nil //nolint:nilnil // off is a valid state: the route then answers 404
	case repo == "" || token == "":
		return nil, errFeedbackIncomplete
	case !repoName.MatchString(repo):
		return nil, fmt.Errorf("%w: %q", errBadFeedbackRepo, repo)
	}
	return feedback.NewGitHub(repo, token), nil
}

func main() {
	// coverage:ignore reason: reads the real environment, not exercised by unit tests; firebaseProjectID is
	projectID, err := firebaseProjectID(os.Getenv)
	if err != nil {
		// coverage:ignore reason: reads the real environment, not exercised by unit tests; firebaseProjectID is
		log.Fatalf("config: %v", err)
	}
	// coverage:ignore reason: builds the real Admin SDK client, not exercised by unit tests
	verifier, err := authn.NewFirebaseVerifier(context.Background(), projectID)
	if err != nil {
		// coverage:ignore reason: builds the real Admin SDK client, not exercised by unit tests
		log.Fatalf("init verifier: %v", err)
	}

	// coverage:ignore reason: reads the real environment, not exercised by unit tests; openDB is
	db, err := openDB(os.Getenv)
	if err != nil {
		// coverage:ignore reason: reads the real environment, not exercised by unit tests; openDB is
		log.Fatalf("config: %v", err)
	}

	// coverage:ignore reason: reads the real environment, not exercised by unit tests; clientIPProxyHops is
	proxyHops, err := clientIPProxyHops(os.Getenv)
	if err != nil {
		// coverage:ignore reason: reads the real environment, not exercised by unit tests; clientIPProxyHops is
		log.Fatalf("config: %v", err)
	}

	// coverage:ignore reason: reads the real environment, not exercised by unit tests; expectedOrigins is
	origins, err := expectedOrigins(os.Getenv)
	if err != nil {
		// coverage:ignore reason: reads the real environment, not exercised by unit tests; expectedOrigins is
		log.Fatalf("config: %v", err)
	}

	// coverage:ignore reason: reads the real environment, not exercised by unit tests; guideStore is
	guideFiles, err := guideStore(context.Background(), os.Getenv)
	if err != nil {
		// coverage:ignore reason: reads the real environment, not exercised by unit tests; guideStore is
		log.Fatalf("config: %v", err)
	}

	// coverage:ignore reason: reads the real environment, not exercised by unit tests; guideStripe is
	stripe, err := guideStripe(os.Getenv)
	if err != nil {
		// coverage:ignore reason: reads the real environment, not exercised by unit tests; guideStripe is
		log.Fatalf("config: %v", err)
	}

	// coverage:ignore reason: reads the real environment, not exercised by unit tests; feedbackIssues is
	issues, err := feedbackIssues(os.Getenv)
	if err != nil {
		// coverage:ignore reason: reads the real environment, not exercised by unit tests; feedbackIssues is
		log.Fatalf("config: %v", err)
	}

	// coverage:ignore reason: wires the real Deps main() serves from; routes() is exercised by main_test.go
	deps := Deps{
		Verifier:        verifier,
		Now:             clock.Real,
		DB:              db,
		ExpectedOrigins: origins,
		ClientIP:        clientip.Resolver{ProxyHops: proxyHops},
		Accounts:        verifier,
		InternalAuth:    internalGuard(os.Getenv, internalauth.GoogleValidator),
		Mail:            mailSender(os.Getenv, log.Printf),
		Guides:          guideFiles,
		Stripe:          stripe,
		SiteOrigin:      siteOrigin(os.Getenv),
		Feedback:        issues,
	}
	// coverage:ignore reason: wires the real Deps main() serves from; routes() is exercised by main_test.go
	port := resolvePort(os.Getenv)
	// coverage:ignore reason: wires the real Deps main() serves from; routes() is exercised by main_test.go
	server := &http.Server{
		Addr:              ":" + port,
		Handler:           routes(deps),
		ReadHeaderTimeout: 10 * time.Second,
	}

	log.Printf("listening on port %s", port)
	// coverage:ignore reason: listener startup, not exercised by unit tests
	if err := server.ListenAndServe(); err != nil {
		log.Fatal(err)
	}
}
