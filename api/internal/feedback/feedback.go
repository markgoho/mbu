// Package feedback takes a reader's message from the public site and
// opens it as a GitHub issue (ADR 0010). It stores nothing.
package feedback

import (
	"net/http"
	"net/mail"
	"regexp"
	"strings"
	"unicode/utf8"

	"mbu/api/internal/apierr"
)

// Path is where the site's form posts.
const Path = "/api/feedback"

// The limits of a message, in characters. The form has the same ones.
const (
	maxMessage = 4000
	maxPage    = 300
	maxEmail   = 254
)

// The shape of an issue: the length of the message's first words in its
// title, and the width its lines are wrapped to.
const (
	titleRunes = 70
	wrapRunes  = 100
)

// kinds are the choices of the form, with each one's issue label.
var kinds = map[string]string{
	"problem":   "problem",
	"confusing": "confusing",
	"idea":      "idea",
}

var (
	// pagePath is a page of the site. It has no character that means
	// something in Markdown or that could name another host.
	pagePath = regexp.MustCompile(`^/[A-Za-z0-9/_.-]*$`)
	// requirementPath is a Requirement Path, such as "4.b" or
	// "2.beef-cattle-option.a".
	requirementPath = regexp.MustCompile(`^[A-Za-z0-9][A-Za-z0-9_.-]{0,99}$`)
	// counselorPage is a page written for adults, the only kind that asks
	// for an email address.
	counselorPage = regexp.MustCompile(`^/(counselors|merit-badges/[^/]+/counselor)(/|$)`)
)

// message is the body the form sends.
type message struct {
	Kind        string `json:"kind"`
	Message     string `json:"message"`
	Page        string `json:"page"`
	Requirement string `json:"requirement"`
	Email       string `json:"email"`
	// Website is a field no person sees. A script that fills in every
	// field fills it in too.
	Website string `json:"website"`
}

// received is the answer to a message that was taken.
type received struct {
	Status string `json:"status"`
}

// Submit is POST /api/feedback. A nil gh means feedback is turned off.
// origin is the public site, for the link back to the page.
func Submit(gh *GitHub, origin string) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if gh == nil {
			apierr.WriteError(w, "feedback is not turned on", http.StatusNotFound)
			return
		}
		var m message
		if !apierr.DecodeJSON(w, r, &m) {
			return
		}
		if m.Website != "" {
			apierr.WriteJSON(w, http.StatusCreated, received{Status: "received"})
			return
		}
		if field, problem := m.clean(); field != "" {
			apierr.WriteFieldError(w, http.StatusBadRequest, apierr.CodeInvalidArgument, field, problem)
			return
		}
		if err := gh.open(r.Context(), m.issue(origin)); err != nil {
			apierr.WriteInternal(w, r, err)
			return
		}
		apierr.WriteJSON(w, http.StatusCreated, received{Status: "received"})
	})
}

// clean trims m and names the first field that cannot be used, "" for
// none. An address from a page for Scouts is dropped, whatever sent it:
// the readers there are children, so the site keeps no way to reach them.
func (m *message) clean() (field, problem string) {
	m.Message = strings.TrimSpace(strings.ReplaceAll(m.Message, "\r\n", "\n"))
	m.Email = strings.TrimSpace(m.Email)
	switch {
	case kinds[m.Kind] == "":
		return "kind", "choose problem, confusing or idea"
	case m.Message == "":
		return "message", "write a message"
	case utf8.RuneCountInString(m.Message) > maxMessage:
		return "message", "the message is longer than 4000 characters"
	case len(m.Page) > maxPage || !pagePath.MatchString(m.Page):
		return "page", "not a page of this site"
	case m.Requirement != "" && !requirementPath.MatchString(m.Requirement):
		return "requirement", "not a requirement"
	}
	if !counselorPage.MatchString(m.Page) {
		m.Email = ""
	}
	if m.Email != "" && !isAddress(m.Email) {
		return "email", "not an email address"
	}
	return "", ""
}

// isAddress reports whether s is one bare email address that is safe
// between backticks.
func isAddress(s string) bool {
	if len(s) > maxEmail || strings.ContainsAny(s, "`\n\r") {
		return false
	}
	address, err := mail.ParseAddress(s)
	return err == nil && address.Address == s
}

// issue is the issue m becomes.
func (m *message) issue(origin string) issue {
	where := strings.Trim(strings.TrimPrefix(m.Page, "/merit-badges/"), "/")
	if where == "" {
		where = "home"
	}
	link := origin + m.Page
	if m.Requirement != "" {
		where += " " + m.Requirement
		link += "#" + m.Requirement
	}
	var body strings.Builder
	body.WriteString("**Page:** " + link + "\n")
	if m.Requirement != "" {
		body.WriteString("**Requirement:** " + m.Requirement + "\n")
	}
	if m.Email != "" {
		body.WriteString("**Reply to:** `" + m.Email + "`\n")
	}
	body.WriteString("\n" + fenced(m.Message) + "\n")
	return issue{
		Title:  "[" + where + "] " + firstWords(m.Message),
		Body:   body.String(),
		Labels: []string{"feedback", kinds[m.Kind]},
	}
}

// fenced puts a stranger's text in a code block, so GitHub shows it as
// typed: no image loads, no @name is notified and no #number is linked.
// The fence is longer than any run of backticks in the text. Lines are
// wrapped, because GitHub does not wrap a code block.
func fenced(text string) string {
	fence := "```"
	for strings.Contains(text, fence) {
		fence += "`"
	}
	lines := strings.Split(text, "\n")
	for i, line := range lines {
		lines[i] = wrap(line)
	}
	return fence + "text\n" + strings.Join(lines, "\n") + "\n" + fence
}

// wrap breaks line at spaces, so each part fits wrapRunes where its
// words allow.
func wrap(line string) string {
	if utf8.RuneCountInString(line) <= wrapRunes {
		return line
	}
	var out strings.Builder
	width := 0
	for i, word := range strings.Fields(line) {
		n := utf8.RuneCountInString(word)
		switch {
		case i == 0:
		case width+1+n > wrapRunes:
			out.WriteByte('\n')
			width = 0
		default:
			out.WriteByte(' ')
			width++
		}
		out.WriteString(word)
		width += n
	}
	return out.String()
}

// firstWords is the start of text, on one line.
func firstWords(text string) string {
	runes := []rune(strings.Join(strings.Fields(text), " "))
	if len(runes) <= titleRunes {
		return string(runes)
	}
	return strings.TrimSpace(string(runes[:titleRunes])) + "…"
}
