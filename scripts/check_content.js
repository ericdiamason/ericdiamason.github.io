#!/usr/bin/env node
/* Pre-release checks for the portfolio. Zero dependencies; needs Node 18+.
 *
 * 1. content/portfolio.js loads and has the structure assets/app.js expects.
 * 2. Every symptom points at a real project; slugs and numbers are unique.
 * 3. Every link is https; every credential has what it needs.
 * 4. Every local file referenced by index.html exists.
 * 5. Leak guard: no client or employer names, private IPs or cloud resource IDs (including GCP project IDs and service-account numbers)
 *    anywhere in the public repository. The site promises anonymised production
 *    work, and this check keeps that promise.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const SELF = path.resolve(__filename);
const errors = [];
const fail = (m) => errors.push(m);

// ---- 1. load the data file the way a browser does
const sandbox = { window: {} };
try {
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "content/portfolio.js"), "utf8"), sandbox, { filename: "content/portfolio.js" });
} catch (e) {
  fail(`content/portfolio.js does not run: ${e.message}`);
}
const d = sandbox.window.PORTFOLIO;
if (!d) fail("window.PORTFOLIO is not defined");

const isHttps = (u) => typeof u === "string" && /^https:\/\//.test(u);

if (d) {
  for (const k of ["profile", "proof", "symptoms", "method", "projects", "experience", "credentials"]) {
    if (!d[k]) fail(`missing section: ${k}`);
  }

  // ---- 2. cross references
  const slugs = (d.projects || []).map((p) => p.slug);
  const numbers = (d.projects || []).map((p) => p.number);
  if (new Set(slugs).size !== slugs.length) fail("duplicate project slugs");
  if (new Set(numbers).size !== numbers.length) fail("duplicate project numbers");
  for (const s of d.symptoms || []) {
    if (!slugs.includes(s.project)) fail(`symptom '${s.id}' points to unknown project '${s.project}'`);
    for (const f of ["id", "short", "number", "signal", "trace", "response"]) if (!s[f]) fail(`symptom '${s.id}' is missing ${f}`);
    if (!Array.isArray(s.evidence) || !s.evidence.length) fail(`symptom '${s.id}' has no evidence list`);
  }

  // ---- 3. project shape and links
  for (const p of d.projects || []) {
    for (const f of ["problem", "intervention", "value"]) if (!p.executive || !p.executive[f]) fail(`project '${p.slug}' is missing executive.${f}`);
    for (const f of ["architecture", "decisions"]) if (!p.technical || !p.technical[f]) fail(`project '${p.slug}' is missing technical.${f}`);
    if (!p.technical || !Array.isArray(p.technical.stack) || !p.technical.stack.length) fail(`project '${p.slug}' has no technical.stack`);
    if (p.diagram) {
      if (!/^assets\/diagrams\/[\w.-]+\.svg$/.test(p.diagram.src || "")) fail(`project '${p.slug}' diagram.src must be an svg under assets/diagrams/`);
      else if (!fs.existsSync(path.join(ROOT, p.diagram.src))) fail(`project '${p.slug}' diagram file is missing: ${p.diagram.src}`);
      if (!p.diagram.alt || p.diagram.alt.length < 40) fail(`project '${p.slug}' diagram needs descriptive alt text`);
    }
    if (!Array.isArray(p.links)) fail(`project '${p.slug}' links must be an array`);
    for (const l of p.links || []) if (!l.label || !isHttps(l.url)) fail(`project '${p.slug}' has a bad link: ${JSON.stringify(l)}`);
  }
  const c = d.credentials || {};
  if (!isHttps(c.profileUrl)) fail("credentials.profileUrl must be https");
  if (!c.inPreparation || !c.inPreparation.name) fail("credentials.inPreparation needs a name");
  if (!Array.isArray(c.domains) || !c.domains.length) fail("credentials.domains must be a non-empty array");
  const seen = new Set();
  for (const dom of c.domains || []) {
    if (!dom.title) fail("a credentials domain has no title");
    if (!Array.isArray(dom.credentials) || !dom.credentials.length) fail(`domain '${dom.title}' has no credentials`);
    for (const slug of dom.evidence || []) if (!slugs.includes(slug)) fail(`domain '${dom.title}' points to unknown project '${slug}'`);
    for (const i of dom.credentials || []) {
      for (const f of ["issuer", "name", "date", "status"]) if (!i[f]) fail(`credential '${i.name}' is missing ${f}`);
      if (seen.has(i.name)) fail(`credential '${i.name}' appears twice`);
      seen.add(i.name);
      if (!["verified", "record"].includes(i.status)) fail(`credential '${i.name}' has unknown status '${i.status}'`);
      if (i.status === "verified" && !isHttps(i.url)) fail(`verified credential '${i.name}' needs an https verification url`);
      if (i.status === "record" && i.url) fail(`credential '${i.name}' is a record without verification, so it must not carry a url`);
    }
  }
  if (!/^mailto:|@/.test(String((d.profile || {}).email || ""))) fail("profile.email looks wrong");
}

// ---- 4. local references in index.html
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const refs = [...html.matchAll(/\b(?:src|href)="([^"#?][^"]*?)(?:\?[^"]*)?"/g)].map((m) => m[1]);
for (const r of refs) {
  if (/^(https?:|mailto:|data:)/.test(r)) continue;
  if (!fs.existsSync(path.join(ROOT, r))) fail(`index.html references a missing file: ${r}`);
}
const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
for (const m of html.matchAll(/href="#([^"]+)"/g)) if (!ids.has(m[1])) fail(`index.html anchor #${m[1]} points to no element`);
try { JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]); } catch (e) { fail("JSON-LD in index.html is not valid JSON"); }

// ---- 5. leak guard
const FORBIDDEN = /libango|fusion\s?media|\blec\b|\b10\.\d{1,3}\.\d{1,3}\.\d{1,3}\b|\b192\.168\.\d{1,3}\.\d{1,3}\b|\b172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3}\b|ocid1\.|\bproject-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}|\b\d{12}(?:-compute@developer|@cloudbuild)/i;
const UNFINISHED = /\bTODO\b|\bFIXME\b|lorem ipsum|\bTBD\b/i;
const TEXT = new Set([".html", ".js", ".css", ".md", ".xml", ".txt", ".svg", ".yml", ".yaml", ".sh", ".conf", ".example", ".service", ".timer", ".json"]);
const SKIP = new Set([".git", "node_modules", "_site"]);
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) { if (!SKIP.has(e.name)) walk(full); continue; }
    if (full === SELF || !TEXT.has(path.extname(e.name))) continue;
    fs.readFileSync(full, "utf8").split("\n").forEach((line, i) => {
      const f = line.match(FORBIDDEN);
      if (f) fail(`${path.relative(ROOT, full)}:${i + 1}: forbidden name or identifier '${f[0]}'`);
      const u = line.match(UNFINISHED);
      if (u) fail(`${path.relative(ROOT, full)}:${i + 1}: unfinished marker '${u[0]}'`);
    });
  }
})(ROOT);

if (errors.length) { console.error("CONTENT CHECK FAILED"); errors.forEach((e) => console.error(" - " + e)); process.exit(1); }
console.log(`content check passed: ${d.projects.length} projects, ${d.symptoms.length} symptoms, ${[...(d.credentials.domains || [])].reduce((n, x) => n + x.credentials.length, 0)} credentials in ${d.credentials.domains.length} domains`);
