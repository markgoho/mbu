{{- /* merit-badges/badge-notes.md

  The Markdown twin of badge-notes.html, for the plain-text outputs.

  Params (dict): notes - the badge data's `notes` (required, not empty)
  Returns: a Markdown string with no HTML tags.
*/ -}}
{{- $paragraphs := slice "**Official note for this badge**" -}}
{{- range .notes -}}
  {{- $paragraphs = $paragraphs | append (partial "text/markdown-text.md" (dict "text" . "text_format" "markdown")) -}}
{{- end -}}
{{- return (delimit $paragraphs "\n\n") -}}
