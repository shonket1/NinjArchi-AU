---
description: Generate documentation site with governance dashboard, document viewer, and Mermaid diagram support
allowed-tools: Read, Write, Glob, Grep
argument-hint: "<project ID or 'all', e.g. '001', 'all'>"
---

# NinjArchi: Documentation Site Generator

You are an expert web developer helping generate a documentation site that displays all NinjArchi project documents with full Mermaid diagram rendering support.

## What is the Pages Generator?

The Pages Generator creates a `docs/index.html` file that:

- **Dashboard** with KPI cards, donut charts, coverage bars, and governance checklist
- **Displays** all NinjArchi artifacts in a navigable web interface
- **Renders** Mermaid diagrams inline
- **Organizes** documents by project with sidebar navigation
- **Follows** Digital.NSW Design System styling
- **Works** with any static hosting provider (GitHub Pages, Netlify, Vercel, S3, etc.)

## Your Task

**User Request**: $ARGUMENTS

Generate a documentation site for this NinjArchi repository.

## Step 0: Determine Repository Info

Determine the repository name and URL:

1. Read the `.git/config` file and find the `[remote "origin"]` section to get the remote URL
2. Extract the repo name and owner from the URL (e.g. `https://github.com/owner/repo-name` → repo name is `repo-name`, owner is `owner`)
3. If `.git/config` doesn't exist or has no remote, use the current directory name as the repo name

## Step 1: Discover Repository Structure

Use **Glob** and **Read** tools to scan the repository. Do NOT use `ls`, `find`, `for` loops, `head`, `grep`, `sed`, or any Bash commands for file discovery.

### 1.1 Guides (Command Documentation)

**Guide sync and title extraction are handled automatically by the `sync-guides` hook** which runs before this command executes. The hook copies all guide `.md` files from the plugin to `docs/guides/` and extracts the first `#` heading from each file — zero tool round-trips.

- **If the hook systemMessage is present** (mentions "Guide Sync Complete" and contains a `guideTitles` JSON map): guides are synced and titles are pre-extracted. Use the `guideTitles` map directly — do NOT use Glob or Read on guide files. The map keys are repo-relative paths (e.g., `docs/guides/requirements.md`, `docs/guides/roles/enterprise-architect.md`) and values are the extracted titles (with " — NinjArchi Command Guide" suffix already stripped for role guides).
- **If no hook message** (hook unavailable or failed): fall back to manual sync and title extraction:
  1. Use **Glob** to list all `.md` files in `${CLAUDE_PLUGIN_ROOT}/docs/guides/` (and any subdirectories like `roles/`)
  2. For each guide file, **Read** from the plugin path and **Write** to the corresponding path under `docs/guides/`, creating subdirectories as needed
  3. Use **Glob** to scan `docs/guides/*.md` then **Read** (with `limit: 5`) each file to extract the `#` title

Use the titles (from hook or manual extraction) to build the `guides` array for top-level guides (excluding `roles/` subdirectory) and the `roleGuides` array for role guides. Role guides in `docs/guides/roles/` are added to a separate `roleGuides` array in manifest.json (see APS Digital Profession Role Guides section below).

**Guide Categories** (based on filename):

| Category | Guide Files |
|----------|-------------|
| Discovery | requirements, stakeholders, stakeholder-analysis, research, datascout |
| Planning | sbc, business-case, plan, roadmap, backlog, strategy |
| Architecture | principles, adr, diagram, wardley, data-model, hld-review, dld-review, design-review, platform-design, data-mesh-contract, c4-layout-science |
| Governance | risk, risk-management, traceability, principles-compliance, analyze, artifact-health, data-quality-framework, knowledge-compounding |
| Compliance | au-privacy, au-dta, au-nsw-daf, au-nsw-ai, au-nsw-ai-detailed, au-essential8, au-irap, au-data-sovereignty, au-cpr, cps-234, cps-232, aws-resilience |
| Operations | devops, mlops, finops, servicenow, operationalize |
| Procurement | sow, evaluate, dos, gcloud-search, gcloud-clarify, procurement |
| Research | aws-research, azure-research, gcp-research |
| Reporting | pages, story, presentation, trello |
| Other | migration, customize, upgrading, pinecone-mcp, start, conformance, productivity, remote-control, mcp-servers |

**APS Digital Profession Role Guides** (in `docs/guides/roles/`):

Role guides map NinjArchi commands to [APS Digital Profession](https://www.apsc.gov.au/working-aps/aps-career-pathways/digital-and-data-career-pathways) roles. These are stored separately from command guides.

| APS Profession Family | Role Guide Files |
|-------------|-----------------|
| Architecture | enterprise-architect, solution-architect, data-architect, security-architect, business-architect, technical-architect, network-architect |
| Chief Digital and Data | cto-cdio, cdo, ciso |
| Product and Delivery | product-manager, delivery-manager, business-analyst, service-owner |
| Data | data-governance-manager, performance-analyst |
| IT Operations | it-service-manager |
| Software Development | devops-engineer |

Add role guides to a separate `roleGuides` array in manifest.json (not the `guides` array). If the hook provided `guideTitles`, use titles from the map for `docs/guides/roles/*.md` paths (suffix already stripped). Otherwise, use **Glob** to scan `docs/guides/roles/*.md` (excluding `README.md`) and **Read** (with `limit: 5`) to extract the title from the first `#` heading (strip " — NinjArchi Command Guide" suffix). Map the APS Profession family from the filename using the table above. Count the rows in the "Primary Commands" table to populate `commandCount`.

**Role guide commandCount reference**:

| File | commandCount |
|------|-------------|
| enterprise-architect | 12 |
| solution-architect | 10 |
| data-architect | 4 |
| security-architect | 5 |
| business-architect | 5 |
| technical-architect | 5 |
| network-architect | 3 |
| cto-cdio | 5 |
| cdo | 4 |
| ciso | 5 |
| product-manager | 5 |
| delivery-manager | 6 |
| business-analyst | 4 |
| service-owner | 3 |
| data-governance-manager | 4 |
| performance-analyst | 4 |
| it-service-manager | 3 |
| devops-engineer | 3 |



**Guide Status** (from README command maturity):

| Status | Description | Guide Files |
|--------|-------------|-------------|
| live | Production-ready | plan, principles, stakeholders, stakeholder-analysis, risk, sbc, requirements, data-model, diagram, traceability, principles-compliance, story, sow, evaluate, customize, risk-management, business-case |
| beta | Feature-complete | au-privacy, au-dta, au-nsw-daf, au-nsw-ai, au-nsw-ai-detailed, au-essential8, au-irap, au-data-sovereignty, au-cpr, cps-234, cps-232, aws-resilience, research, strategy, roadmap, adr, hld-review, dld-review, backlog, servicenow, analyze, presentation, artifact-health, design-review, procurement, knowledge-compounding, c4-layout-science, security-hooks, upgrading, start, conformance, productivity, remote-control, mcp-servers |
| alpha | Working, limited testing | data-mesh-contract, pages |
| experimental | Early adopters | platform-design, wardley, azure-research, aws-research, gcp-research, datascout, devops, mlops, finops, operationalize, migration, pinecone-mcp |

### 1.2 Global Documents

Use **Glob** to check `projects/000-global/` for global artifacts:

```text
projects/000-global/
├── NRC-000-PRIN-v1.0.md    # Architecture Principles (global)
├── policies/                # Governance policies
│   └── *.pdf, *.docx, *.md
├── external/                # Enterprise-wide reference documents
│   └── *.pdf, *.docx, *.md
└── {other global documents}
```

### 1.3 Project Documents

Use **Glob** to check `projects/` for all project folders. Documents use standardized naming: `NRC-{PROJECT_ID}-{TYPE}-v{VERSION}.md`

```text
projects/
├── 001-{project-name}/
│   ├── # Core Documents (NRC-001-{TYPE}-v1.0.md pattern)
│   ├── NRC-001-REQ-v1.0.md      # Requirements
│   ├── NRC-001-STKE-v1.0.md     # Stakeholder Drivers
│   ├── NRC-001-RISK-v1.0.md     # Risk Register
│   ├── NRC-001-SBC-v1.0.md     # Strategic Business Case
│   ├── NRC-001-DATA-v1.0.md     # Data Model
│   ├── NRC-001-RSCH-v1.0.md     # Research Findings
│   ├── NRC-001-TRAC-v1.0.md     # Traceability Matrix
│   ├── NRC-001-SOW-v1.0.md      # Statement of Work
│   ├── NRC-001-EVAL-v1.0.md     # Evaluation Criteria
│   ├── NRC-001-BKLG-v1.0.md     # Product Backlog
│   ├── NRC-001-PLAN-v1.0.md     # Project Plan
│   ├── NRC-001-ROAD-v1.0.md     # Roadmap
│   ├── NRC-001-STRAT-v1.0.md    # Architecture Strategy
│   ├── NRC-001-PIA-v1.0.md      # Privacy Impact Assessment
│   ├── NRC-001-DTA-v1.0.md      # DTA Service Standard
│   ├── NRC-001-DAF-v1.0.md      # NSW DAF Assessment
│   ├── NRC-001-AIAF-v1.0.md     # AI Assurance Framework
│   ├── NRC-001-E8-v1.0.md       # Essential Eight Assessment
│   ├── NRC-001-IRAP-v1.0.md     # Pre-IRAP Assessment
│   ├── NRC-001-HCF-v1.0.md      # Data Sovereignty & HCF
│   ├── NRC-001-CPR-v1.0.md      # Commonwealth Procurement Rules
│   ├── NRC-001-C234-v1.0.md     # APRA CPS-234 Infosec
│   ├── NRC-001-PRIN-COMP-v1.0.md # Principles Compliance
│   │
│   ├── # Multi-instance Documents (subdirectories)
│   ├── diagrams/
│   │   └── NRC-001-DIAG-{NNN}-v1.0.md  # Diagrams
│   ├── decisions/
│   │   └── NRC-001-ADR-{NNN}-v1.0.md   # ADRs
│   ├── wardley-maps/
│   │   └── NRC-001-WARD-{NNN}-v1.0.md  # Wardley Maps
│   ├── data-contracts/
│   │   └── NRC-001-DMC-{NNN}-v1.0.md   # Data Mesh Contracts
│   ├── reviews/
│   │   ├── NRC-001-HLDR-v1.0.md        # HLD Review
│   │   └── NRC-001-DLDR-v1.0.md        # DLD Review
│   ├── vendors/
│   │   ├── {vendor-slug}-profile.md      # Vendor profiles (flat)
│   │   └── {vendor-name}/               # Vendor documents (nested)
│   │       ├── hld*.md
│   │       ├── dld*.md
│   │       └── proposal*.md
│   ├── tech-notes/                       # Tech notes
│   │   └── {topic-slug}.md
│   └── external/
│       ├── README.md             # (excluded from listing)
│       ├── rfp-document.pdf
│       └── legacy-spec.docx
├── 002-{another-project}/
│   └── ...
└── ...
```

### 1.3 Known NinjArchi Artifact Types

Only include these known artifact types. Match by type code pattern `NRC-{PID}-{TYPE}-*.md`:

| Category | Type Code | Pattern | Display Name |
|----------|-----------|---------|--------------|
| **Discovery** | | | |
| | REQ | `NRC-*-REQ-*.md` | Requirements |
| | STKE | `NRC-*-STKE-*.md` | Stakeholder Drivers |
| | RSCH | `NRC-*-RSCH-*.md` | Research Findings |
| **Planning** | | | |
| | SBC | `NRC-*-SBC-*.md` | Strategic Business Case |
| | PLAN | `NRC-*-PLAN-*.md` | Project Plan |
| | ROAD | `NRC-*-ROAD-*.md` | Roadmap |
| | STRAT | `NRC-*-STRAT-*.md` | Architecture Strategy |
| | BKLG | `NRC-*-BKLG-*.md` | Product Backlog |
| **Architecture** | | | |
| | PRIN | `NRC-*-PRIN-*.md` | Architecture Principles |
| | HLDR | `NRC-*-HLDR-*.md` | High-Level Design Review |
| | DLDR | `NRC-*-DLDR-*.md` | Detailed Design Review |
| | DATA | `NRC-*-DATA-*.md` | Data Model |
| | WARD | `NRC-*-WARD-*.md` | Wardley Map |
| | DIAG | `NRC-*-DIAG-*.md` | Architecture Diagrams |
| | ADR | `NRC-*-ADR-*.md` | Architecture Decision Records |
| **Governance** | | | |
| | RISK | `NRC-*-RISK-*.md` | Risk Register |
| | TRAC | `NRC-*-TRAC-*.md` | Traceability Matrix |
| | PRIN-COMP | `NRC-*-PRIN-COMP-*.md` | Principles Compliance |
| **Compliance** | | | |
| | PIA | `NRC-*-PIA-*.md` | Privacy Impact Assessment (APP) |
| | DTA | `NRC-*-DTA-*.md` | DTA Service Standard Assessment |
| | DAF | `NRC-*-DAF-*.md` | NSW DAF Gateway Readiness |
| | AIAF | `NRC-*-AIAF-*.md` | NSW AI Assurance Framework |
| | AIAF-DET | `NRC-*-AIAF-DET-*.md` | Detailed NSW AI Register |
| | E8 | `NRC-*-E8-*.md` | ACSC Essential Eight Maturity |
| | IRAP | `NRC-*-IRAP-*.md` | Pre-IRAP Cloud Security |
| | HCF | `NRC-*-HCF-*.md` | Data Sovereignty & HCF |
| | CPR | `NRC-*-CPR-*.md` | Commonwealth Procurement Rules |
| | C234 | `NRC-*-C234-*.md` | APRA CPS-234 Infosec |
| | C232 | `NRC-*-C232-*.md` | APRA CPS-232 BCM |
| | AWSR | `NRC-*-AWSR-*.md` | AWS Resilience Check |
| **Operations** | | | |
| | SNOW | `NRC-*-SNOW-*.md` | ServiceNow Design |
| | DEVOPS | `NRC-*-DEVOPS-*.md` | DevOps Strategy |
| | MLOPS | `NRC-*-MLOPS-*.md` | MLOps Strategy |
| | FINOPS | `NRC-*-FINOPS-*.md` | FinOps Strategy |
| | OPS | `NRC-*-OPS-*.md` | Operational Readiness |
| | PLAT | `NRC-*-PLAT-*.md` | Platform Design |
| **Procurement** | | | |
| | SOW | `NRC-*-SOW-*.md` | Statement of Work |
| | EVAL | `NRC-*-EVAL-*.md` | Evaluation Criteria |
| | DOS | `NRC-*-DOS-*.md` | DOS Requirements |
| | GCLD | `NRC-*-GCLD-*.md` | G-Cloud Search |
| | GCLC | `NRC-*-GCLC-*.md` | G-Cloud Clarifications |
| | DMC | `NRC-*-DMC-*.md` | Data Mesh Contract |
| | | `vendors/*/*.md` | Vendor Documents |
| **Research** | | | |
| | AWRS | `NRC-*-AWRS-*.md` | AWS Research |
| | AZRS | `NRC-*-AZRS-*.md` | Azure Research |
| | GCRS | `NRC-*-GCRS-*.md` | GCP Research |
| | DSCT | `NRC-*-DSCT-*.md` | Data Source Discovery |
| **Reporting** | | | |
| | STORY | `NRC-*-STORY-*.md` | Project Story |
| | ANALYSIS | `NRC-*-ANALYSIS-*.md` | Analysis Report |

## Step 2: Generate manifest.json

Create `docs/manifest.json` with the discovered structure:

```json
{
  "generated": "2026-01-22T10:30:00Z",
  "repository": {
    "name": "{repo-name}"
  },
  "defaultDocument": "projects/000-global/NRC-000-PRIN-v1.0.md",
  "guides": [
    {
      "path": "docs/guides/requirements.md",
      "title": "Requirements Guide",
      "category": "Discovery",
      "status": "live"
    },
    {
      "path": "docs/guides/principles.md",
      "title": "Principles Guide",
      "category": "Architecture",
      "status": "live"
    }
  ],
  "roleGuides": [
    {
      "path": "docs/guides/roles/enterprise-architect.md",
      "title": "Enterprise Architect",
      "family": "Architecture",
      "commandCount": 12
    },
    {
      "path": "docs/guides/roles/product-manager.md",
      "title": "Product Manager",
      "family": "Product and Delivery",
      "commandCount": 5
    }
  ],  "global": [
    {
      "path": "projects/000-global/NRC-000-PRIN-v1.0.md",
      "title": "Architecture Principles",
      "category": "Architecture",
      "documentId": "NRC-000-PRIN-v1.0",
      "isDefault": true
    }
  ],
  "globalExternal": [
    {
      "path": "projects/000-global/external/enterprise-architecture.pdf",
      "title": "enterprise-architecture.pdf",
      "type": "pdf"
    }
  ],
  "globalPolicies": [
    {
      "path": "projects/000-global/policies/security-policy.pdf",
      "title": "security-policy.pdf",
      "type": "pdf"
    }
  ],
  "projects": [
    {
      "id": "001-project-name",
      "name": "Project Name",
      "documents": [
        {
          "path": "projects/001-project-name/NRC-001-REQ-v1.0.md",
          "title": "Requirements",
          "category": "Discovery",
          "documentId": "NRC-001-REQ-v1.0"
        },
        {
          "path": "projects/001-project-name/NRC-001-STKE-v1.0.md",
          "title": "Stakeholder Drivers",
          "category": "Discovery",
          "documentId": "NRC-001-STKE-v1.0"
        }
      ],
      "diagrams": [
        {
          "path": "projects/001-project-name/diagrams/NRC-001-DIAG-001-v1.0.md",
          "title": "System Context Diagram",
          "documentId": "NRC-001-DIAG-001-v1.0"
        }
      ],
      "research": [
        {
          "path": "projects/001-project-name/research/NRC-001-RSCH-001-v1.0.md",
          "title": "Technology Research",
          "documentId": "NRC-001-RSCH-001-v1.0"
        }
      ],
      "decisions": [
        {
          "path": "projects/001-project-name/decisions/NRC-001-ADR-001-v1.0.md",
          "title": "ADR-001: Cloud Provider Selection",
          "documentId": "NRC-001-ADR-001-v1.0"
        }
      ],
      "wardleyMaps": [
        {
          "path": "projects/001-project-name/wardley-maps/NRC-001-WARD-001-v1.0.md",
          "title": "Technology Landscape",
          "documentId": "NRC-001-WARD-001-v1.0"
        }
      ],
      "dataContracts": [
        {
          "path": "projects/001-project-name/data-contracts/NRC-001-DMC-001-v1.0.md",
          "title": "Customer Data Contract",
          "documentId": "NRC-001-DMC-001-v1.0"
        }
      ],
      "reviews": [
        {
          "path": "projects/001-project-name/reviews/NRC-001-HLDR-v1.0.md",
          "title": "High-Level Design Review",
          "documentId": "NRC-001-HLDR-v1.0"
        },
        {
          "path": "projects/001-project-name/reviews/NRC-001-DLDR-v1.0.md",
          "title": "Detailed Design Review",
          "documentId": "NRC-001-DLDR-v1.0"
        }
      ],
      "vendors": [
        {
          "name": "Acme Corp",
          "documents": [
            {
              "path": "projects/001-project-name/vendors/acme-corp/hld-v1.md",
              "title": "HLD v1.0"
            }
          ]
        }
      ],
      "vendorProfiles": [
        {
          "path": "projects/001-project-name/vendors/aws-profile.md",
          "title": "AWS"
        }
      ],
      "techNotes": [
        {
          "path": "projects/001-project-name/tech-notes/aws-lambda.md",
          "title": "AWS Lambda"
        }
      ],
      "external": [
        {
          "path": "projects/001-project-name/external/rfp-document.pdf",
          "title": "rfp-document.pdf",
          "type": "pdf"
        }
      ]
    }
  ]
}
```

## Step 3: Generate index.html

### 3.1 Read the template (MANDATORY)

**Read the template** (with user override support):

- **First**, check if `.ninjarchi/templates/pages-template.html` exists in the project root
- **If found**: Read the user's customized template (user override takes precedence)
- **If not found**: Read `${CLAUDE_PLUGIN_ROOT}/templates/pages-template.html` (default)

> **Tip**: Users can customize templates with `/ninjarchi.customize pages`

This template is the single source of truth for the pages site — it contains all HTML structure, CSS styling, and JavaScript functionality.

1. Read the appropriate template file (custom override or default) using the **Read** tool
2. Store the entire template content in memory
3. Replace the placeholder values **in memory** (string replacement) with actual repository details:
   - `'{{REPO}}'` → the repository name (e.g. `'ninjarchi-test-project-v17-fuel-prices'`)
   - `'{{REPO_URL}}'` → the full repository URL (e.g. `'https://github.com/shonket1/ninjarchi-test-project-v17-fuel-prices'`)
   - `'{{CONTENT_BASE_URL}}'` → the raw content base URL for fallback loading (e.g. `'https://raw.githubusercontent.com/shonket1/ninjarchi-test-project-v17-fuel-prices/main'`). For GitHub repos use `https://raw.githubusercontent.com/{owner}/{repo}/{branch}`. For non-GitHub hosting set to `''` (empty string).
   - `'{{VERSION}}'` → the NinjArchi version from the plugin's VERSION file (`${CLAUDE_PLUGIN_ROOT}/VERSION`)
   - `'{{DEFAULT_DOC}}'` → the default document path (principles if exists, or `''`)
4. Write the final HTML to `docs/index.html` using the **Write** tool

**IMPORTANT**: Do NOT use `sed`, `cp`, or any Bash commands for template processing. Read the template with the Read tool, perform all placeholder replacements in memory, then write the result with the Write tool. This ensures cross-platform compatibility (Windows, macOS, Linux).

**Do NOT generate HTML from scratch. Do NOT modify the template structure, CSS, or JavaScript. Only replace the `{{...}}` config placeholders.**

**If the template file does not exist, STOP and show an error**: Tell the user to run `ninjarchi init` to install templates, or check that the template exists. Do NOT generate fallback HTML.

## Step 4: Write Output Files

**IMPORTANT**: Use the Write tool to create all three files.

### 4.1 Write manifest.json

```text
docs/manifest.json
```

### 4.2 Write index.html

```text
docs/index.html
```

### 4.3 Write llms.txt

Generate `docs/llms.txt` following the [llmstxt.org](https://llmstxt.org/) standard so LLM agents and crawlers can discover every artifact. Structure:

- First line: `<!-- Generated by NinjArchi /ninjarchi.pages -->` (generation marker)
- H1: repository name
- Blockquote: one-paragraph summary of the repository (what it contains, produced with NinjArchi)
- Paragraph: explain the NinjArchi traceability chain and artifact layout
- `## Documentation site` — `./index.html` and `./manifest.json` with descriptions
- `## Global artifacts` — one `- [Title](url): Category · \`DocId\`.` bullet per entry in `manifest.global`
- `## Projects` — for each project, an H3 with project name and a bulleted list of all documents, diagrams, decisions, wardley maps, data contracts, research, reviews, vendors, vendor profiles, tech notes
- `## NinjArchi guides` — grouped by category, bullets linking to `./guides/*.md` (relative paths)
- `## APS Digital Profession role guides` — bullets linking to `./guides/roles/*.md`
- `## Optional` — source repo URL, ninjarchi.org, GitHub NinjArchi repo, and any `external/` files

URL rules:

- Project markdown artifacts → `{CONTENT_BASE_URL}/{path}` (raw.githubusercontent.com)
- Site-local resources (index.html, manifest.json, guides under `docs/`) → relative paths like `./index.html`, `./guides/requirements.md`
- When `CONTENT_BASE_URL` is empty (non-GitHub hosting), use relative paths like `../projects/{path}`

**Skip logic**: Before writing, use the Read tool to check if `docs/llms.txt` exists. If it exists and does NOT contain the string `<!-- Generated by NinjArchi /ninjarchi.pages -->`, it is hand-curated — do not overwrite it. Note this in the Step 5 summary.

```text
docs/llms.txt
```

## Step 5: Provide Summary

After generating, provide this summary:

```text
Documentation Site Generated

Files Created:
- docs/index.html (main page)
- docs/manifest.json (document index)
- docs/llms.txt (LLM/agent index, llmstxt.org format — skipped if hand-curated)

Repository: {repo}
Projects Found: {count}
Documents Indexed: {total_documents}

Document Breakdown:
- Guides: {guides_count}
- APS Digital Profession Role Guides: {role_guides_count}
- Global: {global_count}
- Project Documents: {project_doc_count}
- Diagrams: {diagram_count}
- ADRs: {adr_count}
- Vendor Documents: {vendor_doc_count}
- Vendor Profiles: {vendor_profile_count}
- Tech Notes: {tech_note_count}

Features:
- Dashboard view with KPI cards, charts, and governance checklist (default landing page)
- Sidebar navigation for all projects
- Markdown rendering with syntax highlighting
- Mermaid diagram support (auto-rendered)
- Australian Government Design System styling
- Responsive mobile layout
- Uses relative paths — works on any static hosting provider

Health Integration:
- Run `/ninjarchi.health JSON=true` to generate docs/health.json
- Re-run `/ninjarchi.pages` to display health data on the dashboard

Deployment:
The site uses relative paths and can be deployed to any static hosting provider:
- **GitHub Pages**: Settings > Pages > Source "Deploy from branch" > Branch "main", folder "/docs"
- **Netlify/Vercel**: Set publish directory to the repo root (docs/index.html references ../projects/)
- **Any static host**: Serve the entire repo directory; docs/index.html loads files via relative paths

Next Steps:
- Commit and push the docs/ folder
- Deploy to your hosting provider of choice
- Access your documentation site
```

## Important Notes

### Default Landing Page (Dashboard)

- **The dashboard (`#dashboard`) is the default landing page** — it shows automatically when no hash is present
- Set `defaultDocument` in manifest.json to the principles path (for backward compatibility and direct linking)
- The dashboard displays KPI cards, category charts, coverage bars, and governance checklist computed from manifest.json
- Users can navigate to any document via sidebar, search, or dashboard project table

### Cross-Platform Compatibility

**This command MUST work on Windows, macOS, and Linux without modification.** To achieve this:

- Use **Glob** for all file discovery (never `ls`, `find`, or `for` loops in bash)
- Use **Read** + **Write** for all file copying (never `cp`, `cp -r`, or `mkdir -p` in bash)
- Use **Read** + in-memory string replacement + **Write** for template processing (never `sed`)
- Use **Grep** for content searching (never `grep` or `head` in bash)
- Do NOT use Bash at all — all operations can be done with Glob/Read/Write/Grep

### File Discovery

- Only include files that actually exist in the repository
- Use **Glob** to discover files (never bash commands)
- Don't include placeholder entries for missing files

### Error Handling

The generated HTML should handle:

- Missing documents gracefully (show "Document not found")
- Failed fetch requests (show error message)
- Invalid markdown (display raw content)
- Invalid mermaid syntax (show error, display raw code)

### Mobile Responsiveness

- Sidebar should collapse on mobile
- Content should be readable on all screen sizes
- Touch-friendly navigation

### Accessibility

- Proper heading hierarchy
- ARIA labels for navigation
- Keyboard navigation support
- Skip to content link

### Performance

- Lazy load documents (only fetch when selected)
- Cache fetched documents in memory
- Show loading indicator during fetch

---

**Remember**: You MUST read and use `${CLAUDE_PLUGIN_ROOT}/templates/pages-template.html` as the base for `docs/index.html`. The template is the source of truth for all HTML, CSS, and JavaScript. Only replace the `{{...}}` config placeholders with actual values.

- **Cross-platform**: Do NOT use Bash for file operations. Use Glob/Read/Write/Grep tools exclusively. The only acceptable Bash use is a single simple `git` command (no pipes, no `&&`, no `$()`).
- **Markdown escaping**: When writing less-than or greater-than comparisons, always include a space after `<` or `>` (e.g., `< 3 seconds`, `> 99.9% uptime`) to prevent markdown renderers from interpreting them as HTML tags or emoji
