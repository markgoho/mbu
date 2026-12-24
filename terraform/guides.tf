# The paid counselor guides (ADR 0008). A workflow in the private repository
# markgoho/mbu-guides builds the released guides and publishes them to this
# bucket; mbu-api reads them. Nothing else touches it.

resource "google_storage_bucket" "guides" {
  project                     = local.project_id
  name                        = "merit-badge-university-guides"
  location                    = local.region
  uniform_bucket_level_access = true
  public_access_prevention    = "enforced"

  lifecycle {
    prevent_destroy = true
  }
}

resource "google_storage_bucket_iam_member" "guides_api_runtime_viewer" {
  bucket = google_storage_bucket.guides.name
  role   = "roles/storage.objectViewer"
  member = google_service_account.api_runtime.member
}

# ---------------------------------------------------------------------------
# guides-publish@: what the mbu-guides workflow publishes as. It can write
# this one bucket and do nothing else. No JSON key exists for it.
# ---------------------------------------------------------------------------
resource "google_service_account" "guides_publish" {
  project      = local.project_id
  account_id   = "guides-publish"
  display_name = "Guides publish (GitHub Actions)"
  description  = "The identity GitHub Actions in markgoho/mbu-guides publishes the paid counselor guides as (ADR 0008). No JSON key."

  lifecycle {
    prevent_destroy = true
  }
}

resource "google_storage_bucket_iam_member" "guides_publish_object_user" {
  bucket = google_storage_bucket.guides.name
  role   = "roles/storage.objectUser"
  member = google_service_account.guides_publish.member
}

# A pool of its own, not a second provider in `github-actions`. The binding
# of mbu-deploy@ there trusts `attribute.ref` alone (workload_identity.tf):
# in the same pool, a trunk run of mbu-guides could deploy the API.
resource "google_iam_workload_identity_pool" "guides" {
  project                   = local.project_id
  workload_identity_pool_id = "mbu-guides-actions"
  display_name              = "GitHub Actions, mbu-guides"

  lifecycle {
    prevent_destroy = true
  }
}

# Only a trunk run of mbu-guides gets a credential.
#
# Provider path for google-github-actions/auth:
#   projects/643912800060/locations/global/workloadIdentityPools/mbu-guides-actions/providers/github
resource "google_iam_workload_identity_pool_provider" "guides_github" {
  project                            = local.project_id
  workload_identity_pool_id          = google_iam_workload_identity_pool.guides.workload_identity_pool_id
  workload_identity_pool_provider_id = "github"
  display_name                       = "GitHub OIDC"
  attribute_condition                = "assertion.repository == '${local.guides_repository}' && assertion.ref == 'refs/heads/trunk'"
  attribute_mapping = {
    "google.subject"       = "assertion.sub"
    "attribute.repository" = "assertion.repository"
  }

  oidc {
    issuer_uri = "https://token.actions.githubusercontent.com"
  }

  lifecycle {
    prevent_destroy = true
  }
}

resource "google_service_account_iam_member" "guides_publish_workload_identity_user" {
  service_account_id = google_service_account.guides_publish.name
  role               = "roles/iam.workloadIdentityUser"
  member             = "principalSet://iam.googleapis.com/${google_iam_workload_identity_pool.guides.name}/attribute.repository/${local.guides_repository}"
}
