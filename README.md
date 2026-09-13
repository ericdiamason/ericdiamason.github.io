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

Keep outcome claims specific and verifiable. For the LEC dashboard, update the case only after the figures, timestamps and calculations have been audited.

## Preview locally

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Deploy to OCI / Nginx

1. Back up the current web root.
2. Copy the contents of this folder to a versioned directory on the server.
3. Point Nginx `root` to that directory or copy the files into the existing portfolio root.
4. Use `deploy/nginx.conf.example` as a reference and adjust paths.
5. Run `sudo nginx -t` before reloading Nginx.

The Formspree dependency from the earlier page is removed. The contact builder creates a structured `mailto:` message and does not store visitor input.

## Recommended next content upgrades

- Add a professional portrait when you have one you like.
- Replace or supplement the 04:00 proof point after the LEC audit with a verified reliability or time-saved measure.
- Add concise client/stakeholder testimonials with permission.
- Add a downloadable one-page capability statement.
