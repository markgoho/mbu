{{- /* The Markdown twin of edition-notice.html, for a guide page. Params
  (dict): slug, page. */ -}}
{{- $e := partial "merit-badges/edition.html" (dict "slug" .slug) -}}
{{- if $e.held -}}
{{- $number := index (findRE `^[0-9]+` (string (.page.Params.req_number | default ""))) 0 | default "" -}}
{{- if or .page.IsSection (in $e.changed $number) -}}
**This covers the {{ $e.edition }} requirements.** Changed for {{ $e.next }}: {{ delimit $e.ids ", " }}. Scouts who start this badge in {{ $e.next }} use the current requirements. Scouts who started earlier may finish with the {{ $e.edition }} ones.
{{- end -}}
{{- end -}}
