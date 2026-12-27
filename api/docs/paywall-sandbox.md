# The paywall sandbox

<https://mbu-sandbox.web.app> sells the guide pass with Stripe's test card, so the whole purchase can be tried on a deployed site ([ADR 0009](adr/0009-guide-pass-sold-through-stripe.md)). It locks the **free** Camping guide as if it were a paid one: anyone can open it with the test card, so it never holds the text of a paid guide.

| Part | Sandbox | Real |
| --- | --- | --- |
| Site | Hosting site `mbu-sandbox` (`firebase.sandbox.json`) | `merit-badge-university` |
| API | Cloud Run `mbu-api-sandbox` (`terraform/sandbox.tf`) | `mbu-api` |
| Database | `mbu_sandbox` on `mbu-pg`, login `sandbox_login` | `mbu` |
| Guides | `/guides` in the image, from `scripts/build-paywall-sandbox.sh` | the guides bucket |
| Stripe | a sandbox key | a live key |
| Mail | Mailgun's test domain, sent by the job `sandbox-outbox-drain` | `mg.merit-badge.university` |

`mbu-sandbox-runtime@` cannot read the real service's secrets or guides. A live Stripe key stops the sandbox at startup, and a test key stops the real service.

`.github/workflows/paywall-sandbox.yml` deploys it on a push to trunk that changes `api/` or the guide build, when the repository variable `PAYWALL_SANDBOX_ENABLED` is `true`.

## Try it

1. Open <https://mbu-sandbox.web.app/merit-badges/camping/counselor/> and choose a requirement. It is locked.
2. Select one of the two prices: this guide, or all guides. On Stripe's page, use any email, the card `4242 4242 4242 4242`, any future date and any CVC.
3. Stripe sends you back, and every requirement page is open in this browser.
4. Refund the payment in full in the Stripe sandbox. The pages lock again within a few seconds.

## Try the emailed link

Buy the pass with an email address that is an **authorized recipient** of the Mailgun test domain. Mailgun delivers to nobody else, so the sandbox can't mail a stranger.

1. Open a locked page in another browser or a private window.
2. Under **Already have a pass?**, enter that address. The mail comes within a minute or two.
3. Gmail puts it in the spam folder, because the test domain fails DMARC.
4. Open its link in the same window. The guide opens.

## Set it up

Once, as the project owner, on the laptop:

1. `npx firebase-tools hosting:sites:create mbu-sandbox --project merit-badge-university`
2. In `terraform/`: `terraform apply -target=google_secret_manager_secret.sandbox`. A service whose secret has no value does not start, so the values come before the rest.
3. `scripts/paywall-sandbox-setup.sh database`
4. Add two keys. Run these in your own terminal, not through Claude. The prompts show nothing. First the sandbox's `sk_test_` key:

   ```sh
   read -rsp "Stripe sandbox key: " MBU_SANDBOX_STRIPE_KEY && printf %s "$MBU_SANDBOX_STRIPE_KEY" | gcloud secrets versions add mbu-sandbox-stripe-key --project merit-badge-university --data-file=- ; unset MBU_SANDBOX_STRIPE_KEY
   ```

   Then a sending key of Mailgun's test domain (Mailgun, the domain's **Sending Keys** tab):

   ```sh
   read -rsp "Mailgun test domain key: " MBU_SANDBOX_MAILGUN_KEY && printf %s "$MBU_SANDBOX_MAILGUN_KEY" | gcloud secrets versions add mbu-sandbox-mailgun-key --project merit-badge-university --data-file=- ; unset MBU_SANDBOX_MAILGUN_KEY
   ```

5. `scripts/paywall-sandbox-setup.sh webhook`
6. `terraform apply`, then merge, run the workflow by hand, and set `PAYWALL_SANDBOX_ENABLED`.
