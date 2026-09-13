/* Edit this file to update profile details, proof, diagnostics, projects and experience. */
window.PORTFOLIO = {
  profile: {
    name: "Eric Dia Mason",
    statement: "I find what is broken in critical data and operational systems, design the way forward, and lead practical solutions into use.",
    email: "admin@ericdiamason.tech",
    github: "https://github.com/ericdiamason",
    linkedin: "https://www.linkedin.com/in/eric-mason-dba/"
  },

  proof: [
    { value: "20+", label: "years in data, systems and IT leadership" },
    { value: "04:00", label: "automated operational visibility before work begins" },
    { value: "625", label: "public-budget pages made queryable" },
    { value: "E2E", label: "diagnosis, architecture and delivery" }
  ],

  symptoms: [
    {
      id: "trust",
      short: "We cannot trust the data",
      number: "01",
      signal: "Reports conflict, reconciliations consume time, or teams argue about which figure is correct.",
      trace: "Definitions, source lineage, transformations, validation rules and ownership.",
      response: "Audit the flow from source to decision, isolate failure points, define controls, and make confidence visible.",
      evidence: ["Household Social Registry", "FiscalTrace", "Telecom database operations"],
      project: "household-social-registry"
    },
    {
      id: "visibility",
      short: "Leaders cannot see what matters",
      number: "02",
      signal: "A decision-critical answer exists, but it is buried behind portals, spreadsheets or specialist access.",
      trace: "The decision, timing, source, access path, calculation and presentation layer.",
      response: "Design the shortest reliable path from source data to the person who must act on it.",
      evidence: ["LEC wallet visibility", "Liberia EMIS", "Management reporting"],
      project: "lec-wallet-visibility"
    },
    {
      id: "manual",
      short: "Manual work is slowing us down",
      number: "03",
      signal: "Skilled people repeat clicks, copy data, create accounts or fix the same exceptions every day.",
      trace: "Frequency, failure risk, handoffs, exception patterns and the real cost of delay.",
      response: "Automate the stable path, preserve human control for exceptions, and add an operational feedback loop.",
      evidence: ["LEC balance automation", "REALISE field operations", "Scheduled data pipelines"],
      project: "lec-wallet-visibility"
    },
    {
      id: "integration",
      short: "Our systems do not connect",
      number: "04",
      signal: "Data is stranded across applications, partners or infrastructure boundaries.",
      trace: "Interfaces, identifiers, security boundaries, transaction states and accountability between parties.",
      response: "Create a pragmatic integration architecture with observable data movement and explicit failure handling.",
      evidence: ["Electricity vending integration", "OmniSight", "Secure cloud foundations"],
      project: "omnisight"
    }
  ],

  method: [
    { number: "01", title: "Frame", text: "Define the blocked decision, workflow or outcome in operational language." },
    { number: "02", title: "Trace", text: "Follow the symptom through data, process, systems and ownership." },
    { number: "03", title: "Design", text: "Turn the diagnosis into a bounded architecture and delivery path." },
    { number: "04", title: "Prove", text: "Pilot in real conditions, measure what changed, then harden what works." }
  ],

  projects: [
    {
      slug: "lec-wallet-visibility",
      number: "01",
      sector: "Electricity · Operational intelligence",
      title: "LEC Wallet Balance Visibility",
      executive: {
        problem: "Libango's CEO needed the running LEC wallet balance before the business day, but obtaining it required navigating a multi-step portal.",
        intervention: "I designed a scheduled workflow that retrieves the balance, stores the observation and serves a direct executive view.",
        value: "The balance becomes available by 4:00 a.m. through one URL, reducing friction before daily operations begin. The reporting logic is being audited and hardened before broader claims are made."
      },
      technical: {
        architecture: "Browser automation → scheduled orchestration → PostgreSQL history → FastAPI → executive dashboard.",
        decisions: "Used Playwright because the source exposed the figure through a portal rather than a direct integration; retained observations so changes can be traced.",
        stack: ["Playwright", "Python", "Airflow", "PostgreSQL", "FastAPI"]
      },
      links: []
    },
    {
      slug: "fiscaltrace",
      number: "02",
      sector: "Public finance · Data product",
      title: "FiscalTrace",
      executive: {
        problem: "Liberia's public budget is available, but hundreds of PDF pages make expenditure questions slow to investigate.",
        intervention: "I built a pipeline and interface that turn source documents into structured, searchable public-expenditure data.",
        value: "A 625-page source became queryable through a web product and API, with source-page traceability as a design principle."
      },
      technical: {
        architecture: "PDF extraction → validation workflow → PostgreSQL → FastAPI → searchable web interface.",
        decisions: "Preserved source-page references and separated extraction from serving so data quality can be improved without redesigning the product.",
        stack: ["Python", "pdfplumber", "PostgreSQL", "FastAPI", "Nginx"]
      },
      links: [
        { label: "Live project", url: "https://fiscaltrace.ericdiamason.tech/" },
        { label: "Source", url: "https://github.com/ericdiamason/fiscaltrace" }
      ]
    },
    {
      slug: "omnisight",
      number: "03",
      sector: "Blockchain · Data engineering",
      title: "OmniSight",
      executive: {
        problem: "Public blockchain activity is transparent but raw events are not immediately useful for behavioral analysis.",
        intervention: "I researched the unfamiliar domain and built an end-to-end learning system for ingesting Base USDC activity and scoring statistically unusual wallet behavior.",
        value: "The project demonstrates rapid domain learning and full-stack ownership. Its anomaly score is an analytical signal—not a claim of fraud."
      },
      technical: {
        architecture: "EVM logs → decoding and normalization → partitioned PostgreSQL → wallet features → Isolation Forest → FastAPI.",
        decisions: "Designed idempotent ingestion, robust scaling for extreme values and a documented API boundary between analytics and consumers.",
        stack: ["Web3.py", "Airflow", "PostgreSQL", "Scikit-learn", "FastAPI", "OCI"]
      },
      links: [
        { label: "Live project", url: "https://omnisight.ericdiamason.tech/" },
        { label: "API docs", url: "https://omnisight.ericdiamason.tech/docs" },
        { label: "Source", url: "https://github.com/ericdiamason/omnisight" }
      ]
    },
    {
      slug: "household-social-registry",
      number: "04",
      sector: "Social protection · MIS",
      title: "Household Registry & REALISE MIS",
      executive: {
        problem: "Large field operations needed dependable household data, eligibility logic, user access, synchronization and program reporting.",
        intervention: "I led and supported MIS delivery across data models, validation, targeting, field troubleshooting and implementation coordination.",
        value: "The work supported household registration and multiple social-protection workflows, connecting field reality to management systems."
      },
      technical: {
        architecture: "Mobile field collection → synchronization and validation → registry data → targeting and program workflows → reporting.",
        decisions: "Worked across the system rather than one component: credentials, data quality, operating procedures, workflows and stakeholder coordination.",
        stack: ["MIS", "SQL", "Mobile data collection", "Validation", "Reporting"]
      },
      links: []
    },
    {
      slug: "liberia-emis",
      number: "05",
      sector: "Education · Information system",
      title: "Liberia EMIS MVP",
      executive: {
        problem: "Education decisions need consistent school, student and enrollment data in one operating system.",
        intervention: "I designed a focused data model and workflows for schools, students, academic years, grades and enrollment.",
        value: "The MVP connects operational data entry to management-level education indicators."
      },
      technical: {
        architecture: "Oracle Database data model → APEX workflows → ORDS services → dashboard and annual reporting.",
        decisions: "Structured the core entities and relationships first so reporting rests on a coherent operational model.",
        stack: ["Oracle APEX", "Oracle Database", "ORDS", "SQL", "PL/SQL"]
      },
      links: []
    },
    {
      slug: "cloud-platform-architecture",
      number: "06",
      sector: "Cloud · Architecture labs",
      title: "Secure Cloud Foundations",
      executive: {
        problem: "Cloud systems need trust boundaries, controlled connectivity and repeatable delivery—not a collection of isolated virtual machines.",
        intervention: "I designed hands-on OCI and GCP environments to explore landing zones, network governance, security and application delivery.",
        value: "The work demonstrates how I connect architecture decisions to security, availability and operations while deepening formal cloud expertise."
      },
      technical: {
        architecture: "Organization and IAM controls → shared networks → tiered subnets → controlled egress and administration → application delivery.",
        decisions: "Focused on repeatable policy, explicit network boundaries, least-privilege access and auditable infrastructure patterns.",
        stack: ["GCP", "OCI", "IAM", "Networking", "Terraform", "CI/CD"]
      },
      links: [
        { label: "GCP landing zone", url: "https://github.com/ericdiamason/gcp-landing-zone" },
        { label: "Governance lab", url: "https://github.com/ericdiamason/gcp-network-governance-lab" }
      ]
    }
  ],

  experience: [
    { period: "Current", organization: "Libango Holdings", role: "Head of IT", summary: "Technology leadership for an electricity vending and integration platform, spanning transaction operations, partner connectivity, infrastructure, reconciliation and executive reporting." },
    { period: "Recent", organization: "REALISE Project / Liberia Household Social Registry", role: "MIS Officer & Systems Consultant", summary: "MIS and social-registry delivery across field operations, data quality, application workflows, user administration, targeting and reporting." },
    { period: "9+ years", organization: "MTN Liberia", role: "Database Specialist, DBA & Customer Applications Supervisor", summary: "Database administration, application support and team responsibility in a high-volume telecommunications environment." }
  ]
};
