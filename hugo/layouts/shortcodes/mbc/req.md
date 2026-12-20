{{- $r := partial "mbc/req-lookup.html" (dict "page" .Page "path" (.Get "path") "badge" (.Get "badge")) -}}
{{- $body := $r.text -}}
{{- range $r.children }}{{ $body = printf "%s\n%s. %s" $body (replace .path "." "") .text }}{{ end -}}
{{ partial "drg/blockquote.md" (dict "label" (printf "%s." $r.label) "body" $body "inline" true) }}
