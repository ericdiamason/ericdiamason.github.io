# Eric Dia Mason — Diagnostic Portfolio

A static, dependency-free portfolio for [ericdiamason.tech](https://ericdiamason.tech/), self-hosted on OCI.

## What makes this version different

- Interactive client symptom diagnostic
- Executive and technical views of the same evidence
- Expandable, honest case studies with explicit boundaries
- Problem-brief email generator
- Light/dark themes and responsive, accessible interactions
- All recurring content is maintained in one file: `content/portfolio.js`
- Final Trace Mark logo system and usage guide in `brand/`

## Update content

Edit `content/portfolio.js`. Add or update proof points, symptoms, projects and experience without changing the HTML layout.

Each project has two narratives:

- `executive`: problem, intervention and operational value
- `technical`: architecture, design decisions and technology

Credentials live in the `credentials` array in the same file. A credential with `status: "verified"` must carry its public verification link; one that is in progress or only a record must not.

Keep outcome claims specific and verifiable. For the wallet-balance case, update it only after the figures, timestamps and calculations have been audited.

## Preview locally

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Checks

```bash
node scripts/check_content.js
```

This runs on every push and pull request (`.github/workflows/check.yml`). It validates the data file and its cross-references, every https link, every local file the page uses, and fails the build if a client or employer name, a private IP address or a cloud resource ID appears anywhere in the repository. Extend the name list in the script whenever you take on a new client.

## Deploy to OCI / Nginx

Releases are **pulled** by the server, so the server needs no inbound access from CI and no secrets (this repository is public).

1. `deploy/pull-deploy.sh` runs on a timer (`deploy/portfolio-deploy.timer`). It fetches `main`, builds an immutable release directory, switches the `current` symlink atomically, runs a smoke test, and rolls back automatically if the test fails. A commit that failed is not retried until a new commit is pushed.
2. Only `index.html`, `robots.txt`, `sitemap.xml`, `assets/`, `content/` and `brand/` are published. Scripts, CI and docs never reach the web root.
3. Nginx serves `/var/www/portfolio/current` (see `deploy/nginx.conf.example`). This is a one-time change from the old root.
4. `deploy/rollback.sh` points the site at the previous release by hand.
5. Run `sudo nginx -t` before reloading Nginx.

One-time setup, as root: create a `portfolio-deploy` user, install the scripts in `/opt/portfolio-deploy`, create `/var/www/portfolio` owned by that user with group `nginx`, copy the two systemd units into `/etc/systemd/system`, then `systemctl enable --now portfolio-deploy.timer`.

## Google Cloud mirror

`infra/gcp-mirror` holds Terraform and a container build for an independent copy on Cloud Run. See its README. It is written but not applied.

The Formspree dependency from the earlier page is removed. The contact builder creates a structured `mailto:` message and does not store visitor input.

## Recommended next content upgrades

- Add a professional portrait when you have one you like.
- Replace or supplement the 04:00 proof point after the wallet-balance audit with a verified reliability or time-saved measure.
- Add concise client/stakeholder testimonials with permission.
- Add a downloadable one-page capability statement.
