/* Edit this file to update profile details, proof, diagnostics, projects and experience. */
window.PORTFOLIO = {
  profile: {
    name: "Eric Dia Mason",
    statement: "I find what is broken in critical data, cloud and operational systems, design the way forward, and lead practical solutions into use.",
    email: "masonericd@gmail.com",
    github: "https://github.com/ericdiamason",
    linkedin: "https://www.linkedin.com/in/eric-mason-dba/"
  },

  proof: [
    { value: "20+", label: "years in data, systems and IT leadership" },
    { value: "04:00", label: "automated operational visibility before work begins" },
    { value: "625", label: "public-budget pages made queryable" },
    { value: "8", label: "Google Cloud skill badges, each verifiable online" }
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
      evidence: ["Utility wallet visibility", "Liberia EMIS", "Management reporting"],
      project: "utility-wallet-visibility"
    },
    {
      id: "manual",
      short: "Manual work is slowing us down",
      number: "03",
      signal: "Skilled people repeat clicks, copy data, create accounts or fix the same exceptions every day.",
      trace: "Frequency, failure risk, handoffs, exception patterns and the real cost of delay.",
      response: "Automate the stable path, preserve human control for exceptions, and add an operational feedback loop.",
      evidence: ["Wallet balance automation", "REALISE field operations", "Scheduled data pipelines"],
      project: "utility-wallet-visibility"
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
    },
    {
      id: "cloud",
      short: "We cannot prove our cloud is secure",
      number: "05",
      signal: "Infrastructure grew by hand. Nobody can show who has access to what, what is exposed, or how to rebuild it.",
      trace: "Identity and access, network boundaries, logging, key management, and how every change is made and recorded.",
      response: "Baseline the environment against a recognised benchmark, design a governed landing zone, and move changes into reviewed, repeatable code.",
      evidence: ["GCP landing zone as code", "Zero-public-IP network", "Cloud security audit"],
      project: "gcp-landing-zone"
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
      slug: "utility-wallet-visibility",
      number: "01",
      sector: "Electricity · Operational intelligence",
      title: "Utility Wallet Balance Visibility",
      executive: {
        problem: "The CEO of an electricity vending company needed the running balance of the company's utility wallet before the business day, but obtaining it required navigating a multi-step portal.",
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
      slug: "gcp-landing-zone",
      number: "06",
      sector: "Google Cloud · Governance as code",
      title: "GCP Landing Zone as Code",
      executive: {
        problem: "Cloud estates grow project by project, until nobody can show how they are organised, who changed what, or where the audit trail lives.",
        intervention: "I built a Terraform landing zone on Google Cloud: a resource hierarchy separating non-production from production, a project-vending module, organisation-wide audit logs in BigQuery, and a pipeline that applies every change.",
        value: "A repeatable, reviewable foundation where governance lives in version control. This is a personal reference build made while preparing for the Professional Cloud Architect exam, not a client system."
      },
      technical: {
        architecture: "Git → Cloud Build (init, validate, plan, apply) → Terraform state in a versioned Cloud Storage bucket → folders, vended projects and an organisation log sink into a central BigQuery dataset.",
        decisions: "Kept the platform layer apart from workload layers; stored state in an encrypted, versioned bucket with locking; ran the pipeline non-interactively with pinned Terraform and provider versions. Next: push-triggered builds, plan on pull requests and organisation policy constraints.",
        stack: ["Terraform", "Cloud Build", "Resource Manager", "BigQuery", "Cloud Storage", "IAM"]
      },
      links: [
        { label: "Source", url: "https://github.com/ericdiamason/gcp-landing-zone" }
      ]
    },
    {
      slug: "gcp-zero-public-ip-network",
      number: "07",
      sector: "Google Cloud · Network security",
      title: "Zero-Public-IP Network on GCP",
      executive: {
        problem: "Workloads exposed to the internet, and administrators reaching them through open management ports, are among the most common avoidable cloud risks.",
        intervention: "I designed and scripted a private network: a custom-mode VPC with no default firewall rules, a private subnet, managed outbound access through Cloud NAT, and administrator access only through Identity-Aware Proxy.",
        value: "No workload has a public address, and every administrative session is tied to an identity. This is a lab build with a runbook; the next step is Terraform and a true Shared VPC with host and service projects."
      },
      technical: {
        architecture: "Administrator → Identity-Aware Proxy → private VM with no external IP inside a custom-mode VPC → Cloud Router and Cloud NAT for outbound traffic only.",
        decisions: "Chose identity-mediated administration over bastion hosts or open SSH; made egress managed and stateful so workloads never need public addresses; documented each component with its governance purpose.",
        stack: ["VPC", "Cloud NAT", "Cloud Router", "Identity-Aware Proxy", "Firewall rules", "Compute Engine"]
      },
      links: [
        { label: "Source", url: "https://github.com/ericdiamason/gcp-network-governance-lab" }
      ]
    },
    {
      slug: "hipaa-hybrid-blueprint",
      number: "08",
      sector: "Google Cloud · Compliance architecture",
      title: "HIPAA Hybrid Migration Blueprint",
      executive: {
        problem: "A healthcare software provider must leave an expiring data centre without downtime, log every access to patient data, and prevent exfiltration.",
        intervention: "I worked the Professional Cloud Architect EHR Healthcare case study into a requirement-to-service design: phased migration, a VPC Service Controls perimeter, customer-managed keys in Cloud HSM, an encrypted hybrid link and regional high availability.",
        value: "It shows how a compliance requirement becomes a specific, named control. This is a design exercise against a published case study, not a production system."
      },
      technical: {
        architecture: "On-premises → HA VPN or Interconnect with IPsec → VPC Service Controls perimeter around GKE, databases, Cloud Storage and the Healthcare API → customer-managed encryption keys backed by Cloud HSM.",
        decisions: "Mapped each requirement to one named control; enforced Data Access audit logs for health data; chose regional, multi-zone services to meet the availability target.",
        stack: ["VPC Service Controls", "Cloud HSM", "CMEK", "HA VPN", "GKE", "Cloud Spanner", "Healthcare API"]
      },
      links: [
        { label: "Source", url: "https://github.com/ericdiamason/ehr-healthcare-hipaa-security" }
      ]
    },
    {
      slug: "oci-secure-operations",
      number: "09",
      sector: "Oracle Cloud · Production infrastructure",
      title: "Secure Operations on OCI",
      executive: {
        problem: "Production systems for a utility business and its partners had to be reachable, auditable and recoverable, not merely running.",
        intervention: "I deliver and secure OCI environments: a hardened server defined in Terraform for an external operator, a CIS Benchmark audit across a tenancy, load balancing with automated certificates, and recovery of a stalled reporting pipeline.",
        value: "Controls are applied in code or with checkpoints, and verified from outside the network. Client details are withheld; I can walk through the work in detail."
      },
      technical: {
        architecture: "Terraform-defined VCN, a single network security group and a shielded instance with a customer-managed key; Oracle's CIS compliance tooling for the tenancy audit; an OCI load balancer with host-based routing and DNS-challenge certificates.",
        decisions: "Kept infrastructure controls separate from application settings owned by developers; designed health checks per backend; closed management ports and bound internal APIs to localhost behind nginx.",
        stack: ["OCI", "Terraform", "Vault", "Cloud Guard", "Load Balancer", "nginx", "CIS Benchmark"]
      },
      links: []
    },
    {
      slug: "cloud-run-visitor-counter",
      number: "10",
      sector: "Google Cloud · Serverless",
      title: "Serverless API on Cloud Run with Firestore",
      executive: {
        problem: "A public page needed a live visitor count, and the aim was to build it the way production serverless services are built: no servers to patch, a runtime identity with the smallest useful permissions, and a footprint that costs nothing while idle.",
        intervention: "I built a Python API on Cloud Run that increments one Firestore document, running as a dedicated service account that can read and write data and nothing else. Source deploys go through Cloud Build and Artifact Registry. A static page on Firebase Hosting calls the API through a same-origin rewrite, so visitors see one HTTPS address on a custom subdomain.",
        value: "A working public service with a small, auditable surface. A first version used a load balancer and Cloud CDN defined in Terraform; its hourly charge applies even with no traffic, so I replaced it with Firebase Hosting, which provides the CDN and certificate without that charge. This is a demonstration build: the source, the permission history and a hardening backlog are in the repository."
      },
      technical: {
        architecture: "Visitor → Firebase Hosting (global CDN, managed certificate, static page) → /api rewrite → Cloud Run service (Flask on gunicorn, non-root container, scales to zero) → Firestore in Native mode over gRPC. Delivery runs source → Cloud Build → Artifact Registry → a new Cloud Run revision. Request logs and metrics go to Cloud Logging and Cloud Monitoring.",
        decisions: "Used one atomic Firestore increment so concurrent visitors cannot overwrite each other, returned generic errors while logging the detail, and sent no-store headers so the CDN never serves a stale count. Gave the runtime identity the Firestore data role only; the next step is to scope it to the single database with an IAM condition. Worked through the Cloud Build, Artifact Registry and Cloud Storage permission failures of a first source deploy and recorded the remaining broad storage grant as a hardening item. Replaced a billable load balancer with Hosting after pricing it, and serve the page under a strict content security policy.",
        stack: ["Cloud Run", "Firestore", "Firebase Hosting", "Cloud Build", "Artifact Registry", "IAM", "Cloud Logging", "Cloud Monitoring", "Docker", "Python", "Terraform"]
      },
      diagram: {
        src: "assets/diagrams/cloud-run-visitor-counter.svg",
        alt: "Architecture diagram. A visitor reaches Firebase Hosting, which rewrites /api to a Cloud Run service running as a least-privilege service account that increments a Firestore document. Cloud Build and Artifact Registry deliver the container image. Cloud Run sends logs and metrics to Cloud Logging and Cloud Monitoring."
      },
      links: [
        { label: "Source", url: "https://github.com/ericdiamason/gcp-serverless-visitor-counter" },
        { label: "Live demo", url: "https://counter.ericdiamason.tech/" }
      ]
    }
  ],

  credentials: {
    profileUrl: "https://www.credly.com/users/eric-mason.a8470a04",
    inPreparation: { issuer: "Google Cloud", name: "Professional Cloud Architect", note: "Exam in preparation" },
    // Each domain pairs credentials with the case studies (by project slug) that show the skill applied.
    // Rule: only pair a credential with work that really exists on this site.
    domains: [
      {
        title: "Architecture and governance",
        credentials: [
          { issuer: "Google Cloud", name: "Cloud Architecture: Design, Implement, and Manage", date: "Dec 3, 2026", status: "verified", url: "https://www.credly.com/badges/6abda4b5-66f6-455d-a685-f739e1fe0f60" }
        ],
        evidence: ["gcp-landing-zone"]
      },
      {
        title: "Security and compliance",
        credentials: [
          { issuer: "Google Cloud", name: "Implement Cloud Security Fundamentals", date: "Nov 26, 2026", status: "verified", url: "https://www.credly.com/badges/52b2558c-75b1-4234-9a0a-f3c494707fb0" }
        ],
        evidence: ["gcp-zero-public-ip-network", "hipaa-hybrid-blueprint", "cloud-run-visitor-counter"]
      },
      {
        title: "Networking and load balancing",
        credentials: [
          { issuer: "Google Cloud", name: "Implement Load Balancing on Compute Engine", date: "Nov 4, 2026", status: "verified", url: "https://www.credly.com/badges/84cacb4b-5fc1-41f5-b827-7c7322659ea8" },
          { issuer: "Google Cloud", name: "Google Cloud Fundamentals: Core Infrastructure", date: "Sep 7, 2026", status: "verified", url: "https://www.skills.google/public_profiles/e3b1460e-41e1-40ff-86cd-beefbdf9dbab/badges/27705522" }
        ],
        evidence: ["gcp-zero-public-ip-network", "oci-secure-operations"]
      },
      {
        title: "Containers and serverless",
        credentials: [
          { issuer: "Google Cloud", name: "Manage Kubernetes in Google Cloud", date: "Dec 4, 2026", status: "verified", url: "https://www.credly.com/badges/7deec605-14d3-4bd7-b448-412654e69a94" },
          { issuer: "Google Cloud", name: "Develop Serverless Applications on Cloud Run", date: "Dec 8, 2026", status: "verified", url: "https://www.credly.com/badges/1044ff9b-96c9-4ea5-928f-61fe15e41c15" },
          { issuer: "Google Cloud", name: "Set Up an App Dev Environment", date: "Nov 25, 2026", status: "verified", url: "https://www.credly.com/badges/65bef882-2c0c-4026-915c-c771c43aab5c" }
        ],
        evidence: ["hipaa-hybrid-blueprint", "cloud-run-visitor-counter"]
      },
      {
        title: "Data, databases and AI",
        credentials: [
          { issuer: "Oracle", name: "AI Autonomous Database 2025 Certified Professional", date: "Issued Sep 2025 · valid to Sep 2027", status: "verified", url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=B44C687572E7CAE48BAF9D7A7CFBF0A4EF8F0AB6D64CA7B075DCC31BB43E06A4" },
          { issuer: "Google Cloud", name: "Engineer AI Agents with Agent Development Kit", date: "Dec 5, 2026", status: "verified", url: "https://www.credly.com/badges/a6c422a8-c139-4546-a938-92acfaeb98e2" }
        ],
        evidence: ["liberia-emis"]
      },
      {
        title: "Leadership and delivery",
        credentials: [
          { issuer: "University of Cape Town", name: "Executive Certificate in IT Management", date: "Oct 2022 to Jan 2023", status: "record", url: "" }
        ],
        evidence: []
      }
    ]
  },

  experience: [
    { period: "Current", organization: "Electricity vending and integration company", role: "Head of IT", summary: "Technology leadership for an electricity vending and integration platform, spanning transaction operations, partner connectivity, infrastructure, reconciliation and executive reporting." },
    { period: "Recent", organization: "REALISE Project / Liberia Household Social Registry", role: "MIS Officer & Systems Consultant", summary: "MIS and social-registry delivery across field operations, data quality, application workflows, user administration, targeting and reporting." },
    { period: "9+ years", organization: "MTN Liberia", role: "Database Specialist, DBA & Customer Applications Supervisor", summary: "Database administration, application support and team responsibility in a high-volume telecommunications environment." }
  ]
};
