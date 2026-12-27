package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"net/http/httptest"
	"slices"
	"strings"
	"testing"
	"time"

	"mbu/api/internal/apierr"
	"mbu/api/internal/apierrtest"
	"mbu/api/internal/feedback"
	"mbu/api/internal/testdb"
)

// openedIssue is what the API sent to GitHub.
type openedIssue struct {
	Title  string   `json:"title"`
	Body   string   `json:"body"`
	Labels []string `json:"labels"`
}

// feedbackFixture is the API with a database and a fake GitHub.
type feedbackFixture struct {
	t      *testing.T
	h      http.Handler
	issues []openedIssue
	// status is what GitHub answers.
	status int
}

func newFeedbackFixture(t *testing.T) *feedbackFixture {
	t.Helper()
	f := &feedbackFixture{t: t, status: http.StatusCreated}
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost || r.URL.Path != "/repos/owner/inbox/issues" || r.Header.Get("Authorization") != "Bearer gh-token" {
			t.Errorf("GitHub got %s %s with %v", r.Method, r.URL.Path, r.Header)
		}
		var i openedIssue
		if err := json.NewDecoder(r.Body).Decode(&i); err != nil {
			t.Errorf("decode the issue: %v", err)
		}
		f.issues = append(f.issues, i)
		w.WriteHeader(f.status)
	}))
	t.Cleanup(server.Close)
	gh := feedback.NewGitHub("owner/inbox", "gh-token")
	gh.BaseURL = server.URL

	d := testDeps()
	d.DB = testdb.New(t).App
	d.SiteOrigin = siteURL
	d.ExpectedOrigins = []string{siteURL}
	d.Feedback = gh
	f.h = routes(d)
	return f
}

// send posts fields as the form does.
func (f *feedbackFixture) send(fields map[string]string) *http.Response {
	f.t.Helper()
	body, err := json.Marshal(fields)
	if err != nil {
		f.t.Fatalf("encode: %v", err)
	}
	req := httptest.NewRequestWithContext(f.t.Context(), http.MethodPost, feedback.Path, strings.NewReader(string(body)))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Origin", siteURL)
	return serveRequest(f.h, req)
}

// wantAnswer sends fields and checks the status of the answer.
func (f *feedbackFixture) wantAnswer(fields map[string]string, want int) {
	f.t.Helper()
	resp := f.send(fields)
	defer resp.Body.Close()
	wantStatus(f.t, resp, want)
}

const (
	campingPage   = "/merit-badges/camping/requirements/"
	counselorPage = "/merit-badges/first-aid/counselor/req1/"
	senderAddress = "leader@example.com"

	fieldKind        = "kind"
	fieldMessage     = "message"
	fieldPage        = "page"
	fieldRequirement = "requirement"
	fieldEmail       = "email"
	kindProblem      = "problem"
	labelFeedback    = "feedback"
)

func TestFeedback_OpensAnIssue(t *testing.T) {
	long := strings.TrimSpace(strings.Repeat("word ", 40))
	for name, tc := range map[string]struct {
		fields map[string]string
		want   openedIssue
	}{
		"about a requirement": {
			map[string]string{fieldKind: kindProblem, fieldMessage: " The link\r\nis broken ", fieldPage: campingPage, fieldRequirement: "4.b"},
			openedIssue{
				Title:  "[camping/requirements 4.b] The link is broken",
				Body:   "**Page:** " + siteURL + campingPage + "#4.b\n**Requirement:** 4.b\n\n```text\nThe link\nis broken\n```\n",
				Labels: []string{labelFeedback, kindProblem},
			},
		},
		"about the home page, with Markdown that must not run": {
			map[string]string{fieldKind: "idea", fieldMessage: "```\n@someone ![x](https://example.com/x.png)", fieldPage: "/"},
			openedIssue{
				Title:  "[home] ``` @someone ![x](https://example.com/x.png)",
				Body:   "**Page:** " + siteURL + "/\n\n````text\n```\n@someone ![x](https://example.com/x.png)\n````\n",
				Labels: []string{labelFeedback, "idea"},
			},
		},
		"a counselor who wants an answer, at length": {
			map[string]string{fieldKind: "confusing", fieldMessage: long, fieldPage: counselorPage, fieldEmail: " " + senderAddress + " "},
			openedIssue{
				Title: "[first-aid/counselor/req1] " + strings.TrimSpace(strings.Repeat("word ", 14)) + "…",
				Body: "**Page:** " + siteURL + counselorPage + "\n**Reply to:** `" + senderAddress + "`\n\n```text\n" +
					strings.TrimSpace(strings.Repeat("word ", 20)) + "\n" + strings.TrimSpace(strings.Repeat("word ", 20)) + "\n```\n",
				Labels: []string{labelFeedback, "confusing"},
			},
		},
		"an address from a page for Scouts is dropped": {
			map[string]string{fieldKind: kindProblem, fieldMessage: "Hi", fieldPage: campingPage, fieldEmail: senderAddress},
			openedIssue{
				Title:  "[camping/requirements] Hi",
				Body:   "**Page:** " + siteURL + campingPage + "\n\n```text\nHi\n```\n",
				Labels: []string{labelFeedback, kindProblem},
			},
		},
	} {
		t.Run(name, func(t *testing.T) {
			f := newFeedbackFixture(t)
			f.wantAnswer(tc.fields, http.StatusCreated)
			if len(f.issues) != 1 {
				t.Fatalf("opened %d issues, want 1", len(f.issues))
			}
			got := f.issues[0]
			if got.Title != tc.want.Title || got.Body != tc.want.Body || !slices.Equal(got.Labels, tc.want.Labels) {
				t.Errorf("issue = %+v\nwant    %+v", got, tc.want)
			}
		})
	}
}

func TestFeedback_RefusesWhatItCannotUse(t *testing.T) {
	f := newFeedbackFixture(t)
	for name, tc := range map[string]struct{ field, value string }{
		"no such kind":              {fieldKind, "praise"},
		"an empty message":          {fieldMessage, " \n "},
		"a message that is too big": {fieldMessage, strings.Repeat("é", 4001)},
		"another site":              {fieldPage, "https://example.com/"},
		"a page that is too long":   {fieldPage, "/" + strings.Repeat("a", 300)},
		"a requirement with markup": {fieldRequirement, "4](x)"},
		"no address":                {fieldEmail, "leader"},
		"an address with a name":    {fieldEmail, "Lee <" + senderAddress + ">"},
		"an address with backticks": {fieldEmail, "a`b@example.com"},
	} {
		t.Run(name, func(t *testing.T) {
			fields := map[string]string{fieldKind: kindProblem, fieldMessage: "Hi", fieldPage: counselorPage}
			fields[tc.field] = tc.value
			resp := f.send(fields)
			defer resp.Body.Close()
			refusal := apierrtest.Decode(t, resp)
			if resp.StatusCode != http.StatusBadRequest || refusal.Code != apierr.CodeInvalidArgument || refusal.Details[tc.field] == "" {
				t.Errorf("answer = %d %+v, want 400 about %s", resp.StatusCode, refusal, tc.field)
			}
		})
	}
	req := httptest.NewRequestWithContext(t.Context(), http.MethodPost, feedback.Path, strings.NewReader("{"))
	resp := serveRequest(f.h, req)
	defer resp.Body.Close()
	wantStatus(t, resp, http.StatusBadRequest)
	if len(f.issues) != 0 {
		t.Errorf("opened %d issues, want none", len(f.issues))
	}
}

// TestFeedback_TellsAScriptNothing: a filled hidden field gets the same
// answer as a real message, and opens nothing.
func TestFeedback_TellsAScriptNothing(t *testing.T) {
	f := newFeedbackFixture(t)
	f.wantAnswer(map[string]string{fieldKind: kindProblem, fieldMessage: "Buy", fieldPage: "/", "website": "x"}, http.StatusCreated)
	if len(f.issues) != 0 {
		t.Errorf("opened %d issues, want none", len(f.issues))
	}
}

func TestFeedback_IsLimited(t *testing.T) {
	f := newFeedbackFixture(t)
	fields := map[string]string{fieldKind: kindProblem, fieldMessage: "Hi", fieldPage: "/"}
	for range 30 {
		f.wantAnswer(fields, http.StatusCreated)
	}
	f.wantAnswer(fields, http.StatusTooManyRequests)
}

// TestFeedback_SaysWhenItIsNotSaved: the sender must know, so they can
// try again.
func TestFeedback_SaysWhenItIsNotSaved(t *testing.T) {
	fields := map[string]string{fieldKind: kindProblem, fieldMessage: "Hi", fieldPage: "/"}

	t.Run("GitHub refuses", func(t *testing.T) {
		f := newFeedbackFixture(t)
		f.status = http.StatusUnauthorized
		f.wantAnswer(fields, http.StatusInternalServerError)
	})
	t.Run("GitHub cannot be reached", func(t *testing.T) {
		f := newFeedbackFixture(t)
		d := testDeps()
		d.DB = testdb.New(t).App
		d.ExpectedOrigins = []string{siteURL}
		d.Feedback = feedback.NewGitHub("owner/inbox", "gh-token")
		d.Feedback.BaseURL = "http://127.0.0.1:1"
		d.Feedback.HTTPClient.Timeout = time.Second
		f.h = routes(d)
		f.wantAnswer(fields, http.StatusInternalServerError)
	})
	t.Run("feedback is off", func(t *testing.T) {
		f := newFeedbackFixture(t)
		d := testDeps()
		d.DB = testdb.New(t).App
		d.ExpectedOrigins = []string{siteURL}
		f.h = routes(d)
		f.wantAnswer(fields, http.StatusNotFound)
	})
}

func TestFeedbackIssues(t *testing.T) {
	for _, tc := range []struct {
		repo, token string
		want        string
		err         error
	}{
		{"", " ", "", nil},
		{" owner/inbox ", "t", "owner/inbox", nil},
		{"owner/inbox", "", "", errFeedbackIncomplete},
		{"", "t", "", errFeedbackIncomplete},
		{"https://github.com/owner/inbox", "t", "", errBadFeedbackRepo},
	} {
		t.Run(fmt.Sprintf("%q with token %q", tc.repo, tc.token), func(t *testing.T) {
			vars := map[string]string{"FEEDBACK_REPO": tc.repo, "FEEDBACK_GITHUB_TOKEN": tc.token}
			got, err := feedbackIssues(func(key string) string { return vars[key] })
			if !errors.Is(err, tc.err) {
				t.Fatalf("err = %v, want %v", err, tc.err)
			}
			if (got == nil) != (tc.want == "") || (got != nil && got.Repo != tc.want) {
				t.Errorf("client = %+v, want one for %q", got, tc.want)
			}
		})
	}
}
