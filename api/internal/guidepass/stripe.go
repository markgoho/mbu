package guidepass

import (
	"context"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"strconv"
	"strings"
	"time"
)

// DefaultAPIBase is Stripe's API host. Tests set another.
const DefaultAPIBase = "https://api.stripe.com"

// apiVersion pins the shape of what Stripe answers, so a change of the
// account's default version cannot change this code's behavior. Managed
// Payments needs 2025-03-31.basil or later.
const apiVersion = "2026-12-16.endive"

// callTimeout bounds one call. A buyer is waiting for the page.
const callTimeout = 10 * time.Second

// product marks this product's Checkout Sessions, so a sale of anything
// else from the same Stripe account never grants a pass.
const product = "counselor-guides"

// Stripe is the shop's side of Stripe: it opens a Checkout Session,
// reads one back, and checks a webhook's signature. It speaks to the HTTP
// API with no SDK, as mail.MailgunSender does. Stripe Managed Payments is
// the seller, so Stripe adds and files the sales tax.
type Stripe struct {
	// Key is a secret or restricted key: Checkout Sessions write, and
	// PaymentIntents and Charges read.
	Key string
	// WebhookSecret signs the events of the webhook endpoint (whsec_...).
	WebhookSecret string
	BaseURL       string
	HTTPClient    *http.Client
}

// NewStripe builds a Stripe client.
func NewStripe(key, webhookSecret string) *Stripe {
	return &Stripe{
		Key:           key,
		WebhookSecret: webhookSecret,
		BaseURL:       DefaultAPIBase,
		HTTPClient:    &http.Client{Timeout: callTimeout},
	}
}

// errNoSession is what session returns for an id Stripe does not know.
var errNoSession = errors.New("guidepass: Stripe has no such checkout session")

// checkoutSession is what this package reads of a Checkout Session.
type checkoutSession struct {
	ID              string            `json:"id"`
	URL             string            `json:"url"`
	PaymentStatus   string            `json:"payment_status"`
	Metadata        map[string]string `json:"metadata"`
	CustomerDetails struct {
		Email string `json:"email"`
	} `json:"customer_details"`
	PaymentIntent *struct {
		ID           string `json:"id"`
		LatestCharge *struct {
			Refunded bool `json:"refunded"`
		} `json:"latest_charge"`
	} `json:"payment_intent"`
}

// paid reports whether the money arrived, or none was due. A bank debit
// completes the session days before it is paid.
func (s checkoutSession) paid() bool {
	return s.PaymentStatus == "paid" || s.PaymentStatus == "no_payment_required"
}

// refunded reports whether all of the money went back.
func (s checkoutSession) refunded() bool {
	return s.PaymentIntent != nil && s.PaymentIntent.LatestCharge != nil && s.PaymentIntent.LatestCharge.Refunded
}

// taxCode is "documents to view online, with permanent rights". Managed
// Payments accepts only some codes, and this is one.
const taxCode = "txcd_10503004"

// openCheckout makes a Checkout Session that sells it and returns the
// address of Stripe's payment page. The session names its product and
// price inline, so nothing has to be set up in Stripe for each guide.
// updates is the value of metaUpdates.
func (s *Stripe) openCheckout(ctx context.Context, it item, updates, successURL, cancelURL string) (string, error) {
	form := url.Values{
		"mode":                                              {"payment"},
		"managed_payments[enabled]":                         {"true"},
		"line_items[0][price_data][currency]":               {"usd"},
		"line_items[0][price_data][unit_amount]":            {strconv.Itoa(it.Cents)},
		"line_items[0][price_data][product_data][name]":     {it.Name},
		"line_items[0][price_data][product_data][tax_code]": {taxCode},
		"line_items[0][quantity]":                           {"1"},
		"metadata[product]":                                 {product},
		"success_url":                                       {successURL},
		"cancel_url":                                        {cancelURL},
	}
	for key, value := range map[string]string{metaBadge: it.Badge, metaUpdates: updates} {
		if value != "" {
			form.Set("metadata["+key+"]", value)
		}
	}
	created, err := s.call(ctx, http.MethodPost, "/v1/checkout/sessions", form)
	if err != nil {
		return "", err
	}
	return created.URL, nil
}

// session reads a Checkout Session with its charge, or errNoSession.
func (s *Stripe) session(ctx context.Context, id string) (checkoutSession, error) {
	return s.call(ctx, http.MethodGet,
		"/v1/checkout/sessions/"+url.PathEscape(id)+"?expand[]=payment_intent.latest_charge", nil)
}

func (s *Stripe) call(ctx context.Context, method, path string, form url.Values) (checkoutSession, error) {
	req, err := http.NewRequestWithContext(ctx, method, strings.TrimSuffix(s.BaseURL, "/")+path, strings.NewReader(form.Encode())) //nolint:gosec // G704: the host is a constant, and session() escapes the id
	if err != nil {
		// coverage:ignore reason: fails only on a malformed BaseURL, which is a constant
		return checkoutSession{}, fmt.Errorf("guidepass: build the Stripe request: %w", err)
	}
	req.Header.Set("Authorization", "Bearer "+s.Key)
	req.Header.Set("Stripe-Version", apiVersion)
	if method == http.MethodPost {
		req.Header.Set("Content-Type", "application/x-www-form-urlencoded")
	}
	resp, err := s.HTTPClient.Do(req) //nolint:gosec // G704: the host is a constant, and session() escapes the id
	if err != nil {
		return checkoutSession{}, fmt.Errorf("guidepass: call Stripe: %w", err)
	}
	defer func() { _ = resp.Body.Close() }()
	if resp.StatusCode == http.StatusNotFound {
		return checkoutSession{}, errNoSession
	}
	var answer struct {
		checkoutSession
		Error struct {
			Code    string `json:"code"`
			Message string `json:"message"`
		} `json:"error"`
	}
	// A read that fails half way leaves a body that does not decode.
	body, _ := io.ReadAll(io.LimitReader(resp.Body, maxBodyBytes))
	err = json.Unmarshal(body, &answer)
	if resp.StatusCode != http.StatusOK {
		return checkoutSession{}, fmt.Errorf("guidepass: Stripe answered %d %s: %s", resp.StatusCode, answer.Error.Code, answer.Error.Message)
	}
	if err != nil {
		return checkoutSession{}, fmt.Errorf("guidepass: decode Stripe's answer: %w", err)
	}
	return answer.checkoutSession, nil
}

// signatureTolerance is how old a signed event may be, Stripe's own
// default. It stops a copied request from being sent again later.
const signatureTolerance = 5 * time.Minute

// signed reports whether header, a Stripe-Signature, signs body. Stripe
// sends one v1 for each active secret, so any of them may match.
func (s *Stripe) signed(header string, body []byte, now time.Time) bool {
	var stamp string
	var signatures []string
	for part := range strings.SplitSeq(header, ",") {
		switch key, value, _ := strings.Cut(strings.TrimSpace(part), "="); key {
		case "t":
			stamp = value
		case "v1":
			signatures = append(signatures, value)
		}
	}
	seconds, err := strconv.ParseInt(stamp, 10, 64)
	if err != nil || now.Sub(time.Unix(seconds, 0)).Abs() > signatureTolerance {
		return false
	}
	mac := hmac.New(sha256.New, []byte(s.WebhookSecret))
	mac.Write([]byte(stamp + "."))
	mac.Write(body)
	want := mac.Sum(nil)
	for _, signature := range signatures {
		if got, err := hex.DecodeString(signature); err == nil && hmac.Equal(got, want) {
			return true
		}
	}
	return false
}
