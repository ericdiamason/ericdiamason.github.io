# GCP mirror of the portfolio (Terraform, Cloud Run)

A second, independent copy of the site on Google Cloud. The OCI server stays the production site. This mirror exists to show the infrastructure working end to end: infrastructure as code, a container build, a least-cost serving model, and a budget guard.

> **Status: written, not deployed.** Nothing here has been applied. Do not apply it before your exam; there is no reason to spend study time on it.

## What it creates

| Resource | Purpose |
|---|---|
| APIs: Cloud Run, Artifact Registry, Cloud Build, Billing Budgets | Required services |
| Artifact Registry repo `portfolio` | Holds the site image. Keeps the last 3 images and deletes anything older than 30 days |
| Cloud Run service `portfolio-mirror` | Serves the site. Scales to zero, request-based CPU, 128 MiB, at most 2 instances |
| Invoker binding for `allUsers` | Makes the site public |
| Billing budget | Emails billing admins at 50, 90 and 100 percent of the monthly budget (default 5 USD) |

The container is `nginx-unprivileged` with security headers and a strict Content-Security-Policy.

## Cost

- Cloud Run has a permanent free tier of 2 million requests a month, and an idle service scales to zero. A low-traffic portfolio normally costs nothing, but a billing account must be linked.
- A budget **alerts**; it does not cap spending. The `max_instances` limit is the real brake.
- Deliberately not included: a custom domain through a global external load balancer, which costs about 18 USD a month. Use the `run.app` address, or decide on a domain after the exam.
- Check current prices before applying: https://cloud.google.com/run/pricing

## Prerequisites

- A Google Cloud project with billing linked, and a billing account where you can create budgets.
- `gcloud` signed in (`gcloud auth application-default login`) and Terraform 1.9 or later.
- If your organisation blocks `allUsers` access, the invoker binding will fail by design.

## Deploy (after the exam)

```bash
cd infra/gcp-mirror
cp terraform.tfvars.example terraform.tfvars      # edit with your values
terraform init
terraform apply                                   # creates APIs, registry, service (hello image), budget

PROJECT_ID=your-project-id ./container/build.sh   # prints IMAGE=...
terraform apply -var "image=<the IMAGE value>"    # switches the service to your site

curl -sI "$(terraform output -raw service_url)" | head -n 5
```

Expected: an HTTP 200 and the security headers from `nginx.conf`.

## Update the mirror after a site change

Run `build.sh` again and re-apply with the new image tag. `build.sh` packages the same files the production server publishes (`index.html`, `robots.txt`, `sitemap.xml`, `assets/`, `content/`, `brand/`), so the mirror always matches production.

## Tear down

```bash
terraform destroy
```

APIs stay enabled (`disable_on_destroy = false`), which costs nothing.

## Notes

- This uses Google provider 6.x; the landing-zone repo pins 5.x. Keep them separate.
- For remote state, rename `backend.tf.example` to `backend.tf`, as in the landing zone.
- Validation status: the CI workflow runs `terraform validate` on every change; it was not run locally when this was written.
