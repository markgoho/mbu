package guidepass

import (
	"context"
	"crypto/rand"
	"database/sql"
	"errors"
	"fmt"
	"html"
	"log"
	"time"

	"mbu/api/internal/clock"
	"mbu/api/internal/mail"
	"mbu/api/internal/outbox"
)

const (
	// linkLifetime is how long a link works after its mail went out.
	linkLifetime = time.Hour
	// linksPerHour is how many links one email gets in an hour, so that
	// nobody can fill a holder's inbox.
	linksPerHour = 3
	// linkRetention is how long a row stays after the request.
	linkRetention = 48 * time.Hour
	// linkBatch and linkBudget bound one drain call. The registration
	// mail runs after this in the same call, so the budget is short.
	linkBatch  = 100
	linkBudget = 15 * time.Second
)

// requestLink writes the mail of a link for the live passes of email. The
// row names the one that ends last, and the link opens them all. No pass, or too many links in the last hour, writes
// nothing and is not an error.
func requestLink(ctx context.Context, db *sql.DB, email, badge, page string, now time.Time) error {
	if _, err := db.ExecContext(ctx,
		`INSERT INTO guide_access_links (pass_id, badge, page, next_attempt_at, created_at)
		 SELECT p.id, $2, $3, $4, $4 FROM (
		     SELECT id FROM guide_passes
		     WHERE email = $1 AND revoked_at IS NULL AND starts_at <= $4 AND ends_at > $4
		     ORDER BY ends_at DESC, id LIMIT 1) p
		 WHERE (SELECT count(*) FROM guide_access_links l JOIN guide_passes o ON o.id = l.pass_id
		        WHERE o.email = $1 AND l.created_at > $5) < $6`,
		email, badge, page, now, now.Add(-time.Hour), linksPerHour); err != nil {
		return fmt.Errorf("guidepass: ask for a link: %w", err)
	}
	return nil
}

// workingLink is the condition of a link l of the pass p that still works
// at the time $1, with the digest of its token in $2. The holder needs any
// live pass: a refund of one leaves the link good for the others.
const workingLink = `p.id = l.pass_id AND l.token_hash = $2 AND l.expires_at > $1
	AND EXISTS (SELECT 1 FROM guide_passes o WHERE o.email = p.email
	    AND o.revoked_at IS NULL AND o.starts_at <= $1 AND o.ends_at > $1)`

// linkWorks reports whether token is a link of a live pass that has not
// expired.
func linkWorks(ctx context.Context, db *sql.DB, token string, now time.Time) (bool, error) {
	var works bool
	if err := db.QueryRowContext(ctx,
		`SELECT EXISTS (SELECT 1 FROM guide_access_links l, guide_passes p WHERE `+workingLink+`)`,
		now, tokenHash(token)).Scan(&works); err != nil {
		return false, fmt.Errorf("guidepass: look up a link: %w", err)
	}
	return works, nil
}

// usedLink is whose passes a link opens and where it lands.
type usedLink struct{ Email, Badge, Page string }

// useLink returns what the link of token opens, and marks its first use. A
// link that does not work is sql.ErrNoRows. A used one works until it
// expires, so a mail scanner that opens it first takes nothing away.
func useLink(ctx context.Context, db *sql.DB, token string, now time.Time) (usedLink, error) {
	var u usedLink
	if err := db.QueryRowContext(ctx,
		`UPDATE guide_access_links l SET used_at = COALESCE(l.used_at, $1) FROM guide_passes p WHERE `+workingLink+`
		 RETURNING p.email, l.badge, l.page`,
		now, tokenHash(token)).Scan(&u.Email, &u.Badge, &u.Page); err != nil {
		return usedLink{}, fmt.Errorf("guidepass: use a link: %w", err)
	}
	return u, nil
}

// PurgeLinks deletes the links asked for more than 48 hours before now
// and returns how many. The Retention Purge calls it.
func PurgeLinks(ctx context.Context, db *sql.DB, now time.Time) (int64, error) {
	var n int64
	if err := db.QueryRowContext(ctx,
		`WITH purged AS (DELETE FROM guide_access_links WHERE created_at <= $1 RETURNING 1)
		 SELECT count(*) FROM purged`, now.Add(-linkRetention)).Scan(&n); err != nil {
		return 0, fmt.Errorf("guidepass: purge the links: %w", err)
	}
	return n, nil
}

// LinkMailer is the outbox worker (ADR 0004) that mails the links.
type LinkMailer struct {
	Sender mail.Sender
	// Origin is the site the link opens, with no final slash.
	Origin string
}

// Registration is this outbox's entry in the drain's registry.
func (m LinkMailer) Registration() outbox.Registration {
	return outbox.Registration{Name: "guide-access-links", Worker: m}
}

// Process mails the due links, each in its own transaction. A failed send
// is recorded on the row and is not an error of Process.
func (m LinkMailer) Process(ctx context.Context, db *sql.DB) error {
	budget, cancel := context.WithTimeout(ctx, linkBudget)
	defer cancel()
	for range linkBatch {
		if budget.Err() != nil {
			// coverage:ignore reason: the 15-second budget, which a test does not wait for
			return ctx.Err() //nolint:wrapcheck // nil unless the request itself ended
		}
		more, err := m.sendOne(ctx, db)
		if err != nil || !more {
			return err
		}
	}
	// coverage:ignore reason: more than 100 due links in one minute; the next call takes the rest
	return nil
}

// sendOne mails the oldest due link. more is false when none was due.
//
// The token exists only in the mail: the row gets its digest after the
// send. A crash between the two leaves a dead link in that mail, and the
// next drain sends another.
func (m LinkMailer) sendOne(ctx context.Context, db *sql.DB) (more bool, err error) {
	tx, err := db.BeginTx(ctx, nil)
	if err != nil {
		return false, fmt.Errorf("guidepass: begin: %w", err)
	}
	defer func() { _ = tx.Rollback() }()

	now := clock.Now(ctx)
	var id, email string
	var attempts int
	err = tx.QueryRowContext(ctx,
		`SELECT l.id, l.attempts, p.email FROM guide_access_links l JOIN guide_passes p ON p.id = l.pass_id
		 WHERE l.status = 'pending' AND l.next_attempt_at <= $1
		 ORDER BY l.next_attempt_at, l.id LIMIT 1
		 FOR UPDATE OF l SKIP LOCKED`, now).Scan(&id, &attempts, &email)
	if errors.Is(err, sql.ErrNoRows) {
		return false, nil
	}
	if err != nil {
		return false, fmt.Errorf("guidepass: claim a link: %w", err)
	}
	attempts++

	token := rand.Text()
	status, next := "sent", now
	hash := sql.NullString{String: tokenHash(token), Valid: true}
	expires := sql.NullTime{Time: now.Add(linkLifetime), Valid: true}
	var errorID sql.NullString
	if _, sendErr := m.Sender.Send(ctx, linkMail(email, m.Origin+OpenPath+"?token="+token)); sendErr != nil {
		log.Printf("guidepass: mail link %s (attempt %d): %v", id, attempts, sendErr)
		reason, permanent := mail.Classify(sendErr)
		retryAt, last := outbox.Retry(attempts, now)
		status, next = "pending", retryAt
		if permanent || last {
			status, next = "failed", now
		}
		hash, expires = sql.NullString{}, sql.NullTime{}
		errorID = sql.NullString{String: reason, Valid: true}
	}
	if _, err := tx.ExecContext(ctx,
		`UPDATE guide_access_links SET status = $2, attempts = $3, next_attempt_at = $4, token_hash = $5,
		     expires_at = $6, error_id = $7
		 WHERE id = $1`, id, status, attempts, next, hash, expires, errorID); err != nil {
		// coverage:ignore reason: a database failure inside the drain transaction, not reachable from a test
		return false, fmt.Errorf("guidepass: mark link %s: %w", id, err)
	}
	if err := tx.Commit(); err != nil {
		// coverage:ignore reason: a database failure inside the drain transaction, not reachable from a test
		return false, fmt.Errorf("guidepass: commit: %w", err)
	}
	return true, nil
}

// linkMail is the mail that carries link.
func linkMail(to, link string) mail.Message {
	const (
		intro = "Use this link to open the counselor guides on Merit Badge University that you have a pass for. It works for an hour, in the browser you open it in."
		outro = "If you didn't ask for this, you can ignore it."
	)
	return mail.Message{
		To:      to,
		Subject: "Open your counselor guides",
		Text:    intro + "\n\n" + link + "\n\n" + outro,
		HTML: fmt.Sprintf(`<p>%s</p><p><a href="%s">Open the counselor guides</a></p><p>%s</p>`,
			html.EscapeString(intro), html.EscapeString(link), html.EscapeString(outro)),
	}
}
