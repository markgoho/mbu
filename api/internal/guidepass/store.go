package guidepass

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"database/sql"
	"encoding/hex"
	"errors"
	"fmt"
	"strings"
	"time"
)

// metaBadge is the metadata of a Checkout Session that names the guide it
// sells. It is empty for every guide.
const metaBadge = "badge"

// metaUpdates is the metadata that says when the buyer agreed to get
// updates by mail, in RFC 3339. It is empty for a buyer who did not.
const metaUpdates = "updates_agreed_at"

// maxDevices is how many browsers one pass opens the guides in. A sixth
// one signs out the oldest: that limits sharing and locks nobody out.
const maxDevices = 5

// passMonths is how long a pass lasts.
const passMonths = 12

// pass is one guide_passes row.
type pass struct {
	ID        string
	CreatedAt time.Time
	Revoked   bool
}

// errNoPass is what findPass returns when no pass was granted yet.
var errNoPass = errors.New("guidepass: no pass for this checkout session")

// findPass returns the pass of a Checkout Session, or errNoPass.
func findPass(ctx context.Context, db *sql.DB, sessionID string) (pass, error) {
	var p pass
	err := db.QueryRowContext(ctx,
		`SELECT id, created_at, revoked_at IS NOT NULL FROM guide_passes WHERE stripe_session_id = $1`,
		sessionID).Scan(&p.ID, &p.CreatedAt, &p.Revoked)
	if errors.Is(err, sql.ErrNoRows) {
		return pass{}, errNoPass
	}
	if err != nil {
		return pass{}, fmt.Errorf("guidepass: find the pass: %w", err)
	}
	return p, nil
}

// grant writes the pass of a paid Checkout Session. The webhook and the
// return page both call it, in either order or at once: the first one
// writes the row and the others change nothing. A session that was
// refunded before this ran gets a pass that is already revoked, so the
// order of Stripe's events does not matter.
func grant(ctx context.Context, db *sql.DB, s checkoutSession, now time.Time) error {
	var paymentIntent, reason sql.NullString
	var revokedAt sql.NullTime
	if s.PaymentIntent != nil {
		paymentIntent = sql.NullString{String: s.PaymentIntent.ID, Valid: true}
	}
	if s.refunded() {
		revokedAt = sql.NullTime{Time: now, Valid: true}
		reason = sql.NullString{String: reasonRefunded, Valid: true}
	}
	_, err := db.ExecContext(ctx,
		`INSERT INTO guide_passes (stripe_session_id, stripe_payment_intent_id, email, badge, updates_agreed_at, starts_at, ends_at,
		     revoked_at, revoked_reason, created_at, updated_at)
		 VALUES ($1, $2, $3, NULLIF($8, ''), NULLIF($9, '')::timestamptz, $4, $5, $6, $7, $4, $4)
		 ON CONFLICT (stripe_session_id) DO NOTHING`,
		s.ID, paymentIntent, normalEmail(s.CustomerDetails.Email), now, now.AddDate(0, passMonths, 0),
		revokedAt, reason, s.Metadata[metaBadge], s.Metadata[metaUpdates])
	if err != nil {
		return fmt.Errorf("guidepass: grant the pass: %w", err)
	}
	return nil
}

// normalEmail is the form an address is stored and looked up in.
func normalEmail(email string) string {
	return strings.ToLower(strings.TrimSpace(email))
}

// Why a pass was revoked.
const (
	reasonRefunded    = "refunded"
	reasonDisputeLost = "dispute_lost"
)

// revoke ends the pass that paymentIntent paid for. A payment that bought
// no pass, or one whose pass is already revoked, changes nothing.
func revoke(ctx context.Context, db *sql.DB, paymentIntent, reason string, now time.Time) error {
	if _, err := db.ExecContext(ctx,
		`UPDATE guide_passes SET revoked_at = $3, revoked_reason = $2, updated_at = $3
		 WHERE stripe_payment_intent_id = $1 AND revoked_at IS NULL`,
		paymentIntent, reason, now); err != nil {
		return fmt.Errorf("guidepass: revoke the pass: %w", err)
	}
	return nil
}

// live is the condition of a pass p that opens guides at the time $1.
const live = `p.revoked_at IS NULL AND p.starts_at <= $1 AND p.ends_at > $1`

// whose picks passes: the one with an id, or every one bought with an
// email. The other field is empty.
type whose struct{ PassID, Email string }

// picked is the condition of a pass p that whose picks, with PassID in $2
// and Email in $3.
const picked = `(p.id::text = $2 OR p.email = $3)`

// missing reports whether the browser with token lacks a live pass that w
// picks. An empty token lacks every one.
func missing(ctx context.Context, db *sql.DB, token string, w whose, now time.Time) (bool, error) {
	var lacks bool
	if err := db.QueryRowContext(ctx,
		`SELECT EXISTS (SELECT 1 FROM guide_passes p WHERE `+live+` AND `+picked+`
		     AND NOT EXISTS (SELECT 1 FROM guide_devices d WHERE d.pass_id = p.id AND d.token_hash = $4))`,
		now, w.PassID, w.Email, tokenHash(token)).Scan(&lacks); err != nil {
		return false, fmt.Errorf("guidepass: look for missing passes: %w", err)
	}
	return lacks, nil
}

// addDevice opens the live passes that w picks in one more browser. It
// returns the browser's new cookie token and when its last pass ends. Only
// the token's digest is stored.
//
// old is the token the browser has now. Its passes move to the new token,
// so one cookie opens everything the browser held and holds. The token is
// a new one each time: a cookie that somebody else planted never gets a
// pass.
func addDevice(ctx context.Context, db *sql.DB, old string, w whose, now time.Time) (token string, endsAt time.Time, err error) {
	tx, err := db.BeginTx(ctx, nil)
	if err != nil {
		// coverage:ignore reason: each caller just read the same pool, so only a failure between the two reaches this
		return "", time.Time{}, fmt.Errorf("guidepass: begin: %w", err)
	}
	defer func() { _ = tx.Rollback() }()

	token = rand.Text()
	hash := tokenHash(token)
	for _, step := range []struct {
		query string
		args  []any
	}{
		{`UPDATE guide_devices SET token_hash = $1 WHERE token_hash = $2`, []any{hash, tokenHash(old)}},
		{
			`INSERT INTO guide_devices (token_hash, pass_id, created_at)
			 SELECT $4, p.id, $1 FROM guide_passes p WHERE ` + live + ` AND ` + picked + `
			 ON CONFLICT DO NOTHING`,
			[]any{now, w.PassID, w.Email, hash},
		},
		// Two browsers at the same moment can leave one too many, until
		// the next one is added.
		{
			`DELETE FROM guide_devices d USING (
			     SELECT token_hash, pass_id,
			            row_number() OVER (PARTITION BY pass_id ORDER BY token_hash = $1 DESC, created_at DESC, token_hash) AS place
			     FROM guide_devices
			     WHERE pass_id IN (SELECT pass_id FROM guide_devices WHERE token_hash = $1)) ranked
			 WHERE d.token_hash = ranked.token_hash AND d.pass_id = ranked.pass_id AND ranked.place > $2`,
			[]any{hash, maxDevices},
		},
	} {
		if _, err := tx.ExecContext(ctx, step.query, step.args...); err != nil {
			return "", time.Time{}, fmt.Errorf("guidepass: add a device: %w", err)
		}
	}
	if err := tx.QueryRowContext(ctx,
		`SELECT max(p.ends_at) FROM guide_passes p JOIN guide_devices d ON d.pass_id = p.id WHERE d.token_hash = $1`,
		hash).Scan(&endsAt); err != nil {
		// coverage:ignore reason: a database failure inside the transaction, not reachable from a test
		return "", time.Time{}, fmt.Errorf("guidepass: read when the device ends: %w", err)
	}
	if err := tx.Commit(); err != nil {
		// coverage:ignore reason: a database failure inside the transaction, not reachable from a test
		return "", time.Time{}, fmt.Errorf("guidepass: commit: %w", err)
	}
	return token, endsAt, nil
}

// held returns the badges of the live passes that the browser with token
// holds, "" for one that opens every guide. It holds at least one.
func held(ctx context.Context, db *sql.DB, token string, now time.Time) ([]string, error) {
	var badges string
	if err := db.QueryRowContext(ctx,
		`SELECT string_agg(DISTINCT COALESCE(p.badge, ''), ',')
		 FROM guide_devices d JOIN guide_passes p ON p.id = d.pass_id
		 WHERE `+live+` AND d.token_hash = $2`, now, tokenHash(token)).Scan(&badges); err != nil {
		// coverage:ignore reason: the caller just wrote these rows in the same pool, so only a failure between the two reaches this
		return nil, fmt.Errorf("guidepass: list what a device opens: %w", err)
	}
	return strings.Split(badges, ","), nil
}

// opens reports whether the browser with token holds a live pass that
// opens the guide of badge. "" asks for a pass that opens every guide.
func opens(ctx context.Context, db *sql.DB, token, badge string, now time.Time) (bool, error) {
	var has bool
	if err := db.QueryRowContext(ctx,
		`SELECT EXISTS (
		     SELECT 1 FROM guide_devices d JOIN guide_passes p ON p.id = d.pass_id
		     WHERE `+live+` AND d.token_hash = $2 AND (p.badge IS NULL OR p.badge = $3))`,
		now, tokenHash(token), badge).Scan(&has); err != nil {
		return false, fmt.Errorf("guidepass: look up a device: %w", err)
	}
	return has, nil
}

// tokenHash is what guide_devices stores in place of the token.
func tokenHash(token string) string {
	sum := sha256.Sum256([]byte(token))
	return hex.EncodeToString(sum[:])
}
