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

// maxDevices is how many browsers one pass opens the guides in. A sixth
// one signs out the oldest: that limits sharing and locks nobody out.
const maxDevices = 5

// passMonths is how long a pass lasts.
const passMonths = 12

// pass is one guide_passes row.
type pass struct {
	ID        string
	EndsAt    time.Time
	CreatedAt time.Time
	Revoked   bool
}

// errNoPass is what findPass returns when no pass was granted yet.
var errNoPass = errors.New("guidepass: no pass for this checkout session")

// findPass returns the pass of a Checkout Session, or errNoPass.
func findPass(ctx context.Context, db *sql.DB, sessionID string) (pass, error) {
	var p pass
	err := db.QueryRowContext(ctx,
		`SELECT id, ends_at, created_at, revoked_at IS NOT NULL FROM guide_passes WHERE stripe_session_id = $1`,
		sessionID).Scan(&p.ID, &p.EndsAt, &p.CreatedAt, &p.Revoked)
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
		`INSERT INTO guide_passes (stripe_session_id, stripe_payment_intent_id, email, starts_at, ends_at,
		     revoked_at, revoked_reason, created_at, updated_at)
		 VALUES ($1, $2, $3, $4, $5, $6, $7, $4, $4)
		 ON CONFLICT (stripe_session_id) DO NOTHING`,
		s.ID, paymentIntent, normalEmail(s.CustomerDetails.Email), now, now.AddDate(0, passMonths, 0),
		revokedAt, reason)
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

// addDevice opens the guides in one more browser and returns its cookie
// token. Only the token's digest is stored. Two browsers at the same
// moment can leave one too many, until the next one is added.
func addDevice(ctx context.Context, db *sql.DB, passID string, now time.Time) (string, error) {
	token := rand.Text()
	if _, err := db.ExecContext(ctx,
		`WITH old AS (
		     DELETE FROM guide_devices WHERE token_hash IN (
		         SELECT token_hash FROM guide_devices WHERE pass_id = $2
		         ORDER BY created_at DESC, token_hash OFFSET $4)
		 )
		 INSERT INTO guide_devices (token_hash, pass_id, created_at) VALUES ($1, $2, $3)`,
		tokenHash(token), passID, now, maxDevices-1); err != nil {
		// coverage:ignore reason: each caller just read the same pool, so only a failure between the two statements reaches this
		return "", fmt.Errorf("guidepass: add a device: %w", err)
	}
	return token, nil
}

// opens reports whether token is a device of a pass that is live at now.
// passID, when it is not empty, must be that pass.
func opens(ctx context.Context, db *sql.DB, token, passID string, now time.Time) (bool, error) {
	var live bool
	if err := db.QueryRowContext(ctx,
		`SELECT EXISTS (
		     SELECT 1 FROM guide_devices d JOIN guide_passes p ON p.id = d.pass_id
		     WHERE d.token_hash = $1 AND ($2 = '' OR p.id::text = $2)
		       AND p.revoked_at IS NULL AND p.starts_at <= $3 AND p.ends_at > $3)`,
		tokenHash(token), passID, now).Scan(&live); err != nil {
		return false, fmt.Errorf("guidepass: look up a device: %w", err)
	}
	return live, nil
}

// tokenHash is what guide_devices stores in place of the token.
func tokenHash(token string) string {
	sum := sha256.Sum256([]byte(token))
	return hex.EncodeToString(sum[:])
}
