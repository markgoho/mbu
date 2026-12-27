#!/usr/bin/env bash
# The parts of the paywall sandbox that Terraform does not own
# (api/docs/paywall-sandbox.md). The project owner runs it on the laptop.
#
#   scripts/paywall-sandbox-setup.sh database   the database and its login
#   scripts/paywall-sandbox-setup.sh webhook    Stripe's webhook endpoint
#   scripts/paywall-sandbox-setup.sh mailgun    Mailgun's test domain and its key
#
# Each part puts its secret straight into Secret Manager and prints none. A
# secret that already has a value is left alone, so a second run is safe.
set -euo pipefail

project=merit-badge-university
instance=$project:us-east4:mbu-pg
webhook_url=https://mbu-sandbox.web.app/api/guides/stripe-webhook

has_value() {
  [[ -n $(gcloud secrets versions list "$1" --project "$project" --filter 'state=ENABLED' --format 'value(name)') ]]
}
read_secret() { gcloud secrets versions access latest --secret "$1" --project "$project"; }
write_secret() { gcloud secrets versions add "$1" --project "$project" --data-file=- >/dev/null; }

database() {
  if has_value mbu-sandbox-pg-dsn; then
    echo "mbu-sandbox-pg-dsn already has a value."
    return
  fi
  local port=15439 dsn password
  # The secret names port 5432, where the deploy job's proxy listens.
  dsn=$(read_secret mbu-pg-migrate-dsn)
  dsn=${dsn/127.0.0.1:5432/127.0.0.1:$port}
  cloud-sql-proxy --port "$port" "$instance" >/dev/null 2>&1 &
  trap "kill $! 2>/dev/null || true" EXIT
  for _ in $(seq 1 30); do
    (exec 3<>"/dev/tcp/127.0.0.1/$port") 2>/dev/null && break
    sleep 1
  done

  password=$(openssl rand -hex 32)
  # The login owns its database, so it migrates and runs the sandbox. It is
  # not in app_runtime: that role can read the real database.
  psql "$dsn" --quiet --set ON_ERROR_STOP=1 <<SQL
DO \$\$ BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'sandbox_login') THEN
    CREATE ROLE sandbox_login LOGIN;
  END IF;
END \$\$;
ALTER ROLE sandbox_login PASSWORD '$password';
GRANT sandbox_login TO CURRENT_USER WITH SET TRUE;
SELECT 'CREATE DATABASE mbu_sandbox OWNER sandbox_login'
 WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'mbu_sandbox') \gexec
SQL
  printf 'postgres://sandbox_login:%s@/mbu_sandbox?host=/cloudsql/%s&sslmode=disable' "$password" "$instance" |
    write_secret mbu-sandbox-pg-dsn
  echo "The database mbu_sandbox is ready."
}

webhook() {
  if has_value mbu-sandbox-stripe-webhook-secret; then
    echo "mbu-sandbox-stripe-webhook-secret already has a value."
    return
  fi
  local key secret
  key=$(read_secret mbu-sandbox-stripe-key)
  if [[ $key != sk_test_* && $key != rk_test_* ]]; then
    echo "mbu-sandbox-stripe-key is not a Stripe test key" >&2
    exit 1
  fi
  # The key goes in on stdin, so it is in no process list. api_version is
  # the one internal/guidepass/stripe.go pins.
  secret=$(curl --silent --show-error --fail-with-body --config - https://api.stripe.com/v1/webhook_endpoints \
    --data-urlencode "url=$webhook_url" \
    --data api_version=2026-12-16.endive \
    --data 'enabled_events[]=checkout.session.completed' \
    --data 'enabled_events[]=checkout.session.async_payment_succeeded' \
    --data 'enabled_events[]=charge.refunded' \
    --data 'enabled_events[]=charge.dispute.closed' \
    <<<"header = \"Authorization: Bearer $key\"" |
    jq -jer .secret)
  printf %s "$secret" | write_secret mbu-sandbox-stripe-webhook-secret
  echo "Stripe sends the sandbox's events to $webhook_url."
}

mailgun() {
  if has_value mbu-sandbox-mailgun-domain && has_value mbu-sandbox-mailgun-key; then
    echo "The Mailgun secrets already have values."
    return
  fi
  local domain key
  read -rp "Mailgun test domain (sandbox….mailgun.org): " domain
  # Any other domain mails whoever types an address into the sandbox.
  if [[ ! $domain =~ ^sandbox[a-z0-9]+\.mailgun\.org$ ]]; then
    echo "That is not a Mailgun test domain" >&2
    exit 1
  fi
  read -rsp "Its sending key (nothing shows): " key
  echo
  if [[ -z $key ]]; then
    echo "No key" >&2
    exit 1
  fi
  printf %s "$domain" | write_secret mbu-sandbox-mailgun-domain
  printf %s "$key" | write_secret mbu-sandbox-mailgun-key
  echo "The sandbox can send mail after terraform apply."
}

case ${1:-} in
database | webhook | mailgun) "$1" ;;
*)
  sed -n '2,11s/^# \{0,1\}//p' "$0"
  exit 1
  ;;
esac
