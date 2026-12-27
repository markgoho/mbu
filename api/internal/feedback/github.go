package feedback

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"strings"
	"time"
)

// DefaultAPIBase is GitHub's API host. Tests set another.
const DefaultAPIBase = "https://api.github.com"

// apiVersion pins the shape of GitHub's REST API.
const apiVersion = "2022-11-28"

// callTimeout bounds one call. The sender is waiting for the answer.
const callTimeout = 10 * time.Second

// GitHub opens issues in one repository over the REST API, with no SDK,
// as mail.MailgunSender does for Mailgun.
type GitHub struct {
	// Repo is "owner/name".
	Repo string
	// Token may write issues in Repo, and needs nothing else.
	Token      string
	BaseURL    string
	HTTPClient *http.Client
}

// NewGitHub builds a GitHub client.
func NewGitHub(repo, token string) *GitHub {
	return &GitHub{Repo: repo, Token: token, BaseURL: DefaultAPIBase, HTTPClient: &http.Client{Timeout: callTimeout}}
}

// issue is the body of GitHub's "create an issue" call.
type issue struct {
	Title  string   `json:"title"`
	Body   string   `json:"body"`
	Labels []string `json:"labels"`
}

// open creates one issue.
func (g *GitHub) open(ctx context.Context, i issue) error {
	payload, err := json.Marshal(i)
	if err != nil {
		// coverage:ignore reason: a struct of strings always encodes
		return fmt.Errorf("feedback: encode the issue: %w", err)
	}
	endpoint := strings.TrimSuffix(g.BaseURL, "/") + "/repos/" + g.Repo + "/issues"
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, endpoint, bytes.NewReader(payload))
	if err != nil {
		// coverage:ignore reason: fails only on a malformed address, and main() checks the repository's name
		return fmt.Errorf("feedback: build the request: %w", err)
	}
	req.Header.Set("Accept", "application/vnd.github+json")
	req.Header.Set("Authorization", "Bearer "+g.Token)
	req.Header.Set("X-GitHub-Api-Version", apiVersion)

	resp, err := g.HTTPClient.Do(req)
	if err != nil {
		return fmt.Errorf("feedback: call GitHub: %w", err)
	}
	defer func() { _ = resp.Body.Close() }()
	if resp.StatusCode != http.StatusCreated {
		detail, _ := io.ReadAll(io.LimitReader(resp.Body, 512))
		return fmt.Errorf("feedback: GitHub answered %d: %q", resp.StatusCode, detail)
	}
	return nil
}
