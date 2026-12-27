# The paywall sandbox (api/docs/paywall-sandbox.md): a second copy of the API
# with a Stripe test key and the free Camping guide locked, behind
# https://mbu-sandbox.web.app. Anyone can open it with Stripe's test card, so
# it holds no paid guide and can read nothing of the real service: not its
# DSN, not the guides bucket, not Firebase Auth.
#
# The database `mbu_sandbox` and its login are made by hand
# (scripts/paywall-sandbox-setup.sh), as are the secret values.

locals {
  sandbox_origin = "https://mbu-sandbox.web.app"

  # What the sandbox reads from Secret Manager, by the variable it sets.
  sandbox_secrets = {
    DATABASE_URL          = "mbu-sandbox-pg-dsn"
    STRIPE_SECRET_KEY     = "mbu-sandbox-stripe-key"
    STRIPE_WEBHOOK_SECRET = "mbu-sandbox-stripe-webhook-secret"
  }
}

resource "google_service_account" "sandbox_runtime" {
  project      = local.project_id
  account_id   = "mbu-sandbox-runtime"
  display_name = "mbu-api-sandbox runtime"
  description  = "The identity the paywall sandbox runs as. No access to the real service's secrets or guides."
}

resource "google_project_iam_member" "sandbox_runtime_cloudsql_client" {
  project = local.project_id
  role    = "roles/cloudsql.client"
  member  = google_service_account.sandbox_runtime.member
}

resource "google_service_account_iam_member" "deploy_acts_as_sandbox_runtime" {
  service_account_id = google_service_account.sandbox_runtime.name
  role               = "roles/iam.serviceAccountUser"
  member             = google_service_account.deploy.member
}

resource "google_secret_manager_secret" "sandbox" {
  for_each  = local.sandbox_secrets
  project   = local.project_id
  secret_id = each.value

  replication {
    user_managed {
      replicas {
        location = local.region
      }
    }
  }

  depends_on = [google_project_service.enabled["secretmanager.googleapis.com"]]
}

resource "google_secret_manager_secret_iam_member" "sandbox_runtime_accessor" {
  for_each  = google_secret_manager_secret.sandbox
  project   = each.value.project
  secret_id = each.value.secret_id
  role      = "roles/secretmanager.secretAccessor"
  member    = google_service_account.sandbox_runtime.member
}

# The deploy migrates the sandbox database (.github/workflows/paywall-sandbox.yml).
resource "google_secret_manager_secret_iam_member" "sandbox_pg_dsn_deploy_accessor" {
  project   = google_secret_manager_secret.sandbox["DATABASE_URL"].project
  secret_id = google_secret_manager_secret.sandbox["DATABASE_URL"].secret_id
  role      = "roles/secretmanager.secretAccessor"
  member    = google_service_account.deploy.member
}

resource "google_cloud_run_v2_service" "sandbox" {
  project             = local.project_id
  name                = "mbu-api-sandbox"
  location            = local.region
  ingress             = "INGRESS_TRAFFIC_ALL"
  deletion_protection = false

  template {
    service_account = google_service_account.sandbox_runtime.email

    # One instance with two connections: the sandbox shares mbu-pg, whose
    # connection budget is in api/docs/infrastructure.md.
    scaling {
      min_instance_count = 0
      max_instance_count = 1
    }

    volumes {
      name = "cloudsql"
      cloud_sql_instance {
        instances = [google_sql_database_instance.mbu.connection_name]
      }
    }

    containers {
      # A placeholder, as in cloud_run.tf. The sandbox's workflow sets the
      # real image, which holds the locked guide in /guides.
      image = "us-docker.pkg.dev/cloudrun/container/hello"

      ports {
        name           = "http1"
        container_port = 8080
      }

      resources {
        cpu_idle          = true
        startup_cpu_boost = true
        limits = {
          cpu    = "1000m"
          memory = "512Mi"
        }
      }

      startup_probe {
        initial_delay_seconds = 0
        period_seconds        = 5
        timeout_seconds       = 3
        failure_threshold     = 12
        http_get {
          path = "/api/health"
          port = 8080
        }
      }

      volume_mounts {
        name       = "cloudsql"
        mount_path = local.cloudsql_mount
      }

      dynamic "env" {
        for_each = google_secret_manager_secret.sandbox
        content {
          name = env.key
          value_source {
            secret_key_ref {
              secret  = env.value.secret_id
              version = "latest"
            }
          }
        }
      }

      # GUIDES_BUCKET is not set: with it, a test key stops startup.
      dynamic "env" {
        for_each = {
          GCP_PROJECT_ID         = local.project_id
          CLIENT_IP_PROXY_HOPS   = "1"
          DATABASE_MAX_CONNS     = "2"
          EXPECTED_ORIGINS       = local.sandbox_origin
          SITE_ORIGIN            = local.sandbox_origin
          GUIDES_DIR             = "/guides"
          STRIPE_GUIDES_PRICE_ID = "price_1UqzD4QCM0Grm0sqPugkzcw1"
        }
        content {
          name  = env.key
          value = env.value
        }
      }
    }
  }

  lifecycle {
    # What each deploy writes, as in cloud_run.tf.
    ignore_changes = [
      client,
      client_version,
      template[0].containers[0].image,
      template[0].labels["commit-sha"],
      template[0].labels["goog-terraform-provisioned"],
    ]
  }

  depends_on = [
    google_project_service.enabled["run.googleapis.com"],
    google_secret_manager_secret_iam_member.sandbox_runtime_accessor,
    google_project_iam_member.sandbox_runtime_cloudsql_client,
  ]
}

resource "google_cloud_run_v2_service_iam_member" "sandbox_public_invoker" {
  project  = google_cloud_run_v2_service.sandbox.project
  location = google_cloud_run_v2_service.sandbox.location
  name     = google_cloud_run_v2_service.sandbox.name
  role     = "roles/run.invoker"
  member   = "allUsers"
}
