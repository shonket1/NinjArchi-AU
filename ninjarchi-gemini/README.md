# NinjArchi - Gemini CLI Extension

**Enterprise Architecture Governance & Vendor Procurement Toolkit for Gemini CLI**

NinjArchi provides 68 slash commands for generating architecture artifacts, vendor procurement documents, and Australian Government compliance assessments — all from within Gemini CLI.

## Installation

```bash
gemini extensions install https://github.com/shonket1/ninjarchi-gemini
```

### Prerequisites

- **[Gemini CLI](https://github.com/google-gemini/gemini-cli)**: `npm install -g @google/gemini-cli@latest`
- **Node.js**: Required for MCP server bridges (AWS Knowledge, Microsoft Learn)

### Optional: Google Cloud Research

To use `/ninjarchi.gcp-research`, configure your Google API key:

```bash
# Set via Gemini CLI settings, or export directly:
export GOOGLE_API_KEY="your-api-key"
```

Get a key at https://makersuite.google.com/app/apikey

## Quick Start

```bash
# Start Gemini CLI in your project
cd /path/to/your/project
gemini

# Create a project plan
/ninjarchi.plan Create project plan for cloud migration with 6-month timeline

# Establish governance
/ninjarchi.principles Create cloud-first architecture principles

# Analyze stakeholders
/ninjarchi.stakeholders Analyze stakeholders for payment gateway where CFO wants cost savings

# Define requirements
/ninjarchi.requirements Create requirements for cloud migration project

# Research cloud platforms
/ninjarchi.aws-research Evaluate AWS services for serverless architecture
/ninjarchi.azure-research Evaluate Azure services for enterprise integration
/ninjarchi.gcp-research Evaluate GCP services for data analytics platform
```

## All 68 Commands

### Phase 0: Project Planning

| Command | Description |
|---------|-------------|
| `/ninjarchi.init` | Initialize NinjArchi project structure |
| `/ninjarchi.plan` | Project plan with DTA Agile Delivery phases and Mermaid Gantt charts |
| `/ninjarchi.onboard` | Guided project onboarding, workflow selection, and command recommendations |
| `/ninjarchi.strategy` | Enterprise architecture strategy document |

### Phase 1: Discovery

| Command | Description |
|---------|-------------|
| `/ninjarchi.principles` | Architecture principles (global, cross-project) |
| `/ninjarchi.stakeholders` | Stakeholder analysis with drivers, goals, RACI |
| `/ninjarchi.risk` | Risk register (AS/NZS ISO 31000:2018) |
| `/ninjarchi.sbc` | Strategic Business Case (NSW Treasury / Infrastructure Australia) |

### Phase 2: Alpha

| Command | Description |
|---------|-------------|
| `/ninjarchi.requirements` | Comprehensive requirements (BR/FR/NFR/INT/DR) |
| `/ninjarchi.data-model` | Data model with ERD, GDPR compliance |
| `/ninjarchi.au-privacy` | Privacy Impact Assessment (Privacy Act 1988/APPs) |
| `/ninjarchi.roadmap` | Multi-year strategic architecture roadmap |
| `/ninjarchi.adr` | Architecture Decision Record (MADR format) |
| `/ninjarchi.diagram` | Architecture diagrams (C4, Mermaid) |
| `/ninjarchi.data-mesh-contract` | Federated data product contract (ODCS v3.0.2) |
| `/ninjarchi.dpia` | Data Protection Impact Assessment (GDPR Privacy Act 1988) |
| `/ninjarchi.platform-design` | Platform strategy using Platform Design Toolkit |
| `/ninjarchi.wardley` | Wardley Map with strategic analysis |
| `/ninjarchi.dfd` | Yourdon-DeMarco Data Flow Diagrams (DFDs) with structured analysis notation |

### Phase 3: Research & Procurement

| Command | Description |
|---------|-------------|
| `/ninjarchi.research` | Technology research with build vs buy analysis |
| `/ninjarchi.au-cpr` | Commonwealth Procurement Rules Assessment |
| `/ninjarchi.au-data-sovereignty` | Data Sovereignty & Hosting Certification Framework (HCF) |
| `/ninjarchi.austender-search` | Search AusTender for contracts and Standing Offer Notices (SONs) |
| `/ninjarchi.buyict` | Evaluate vendors and software on the DTA BuyICT Digital Marketplace |
| `/ninjarchi.datascout` | Data source discovery and API catalogue search |
| `/ninjarchi.aws-research` | AWS service research (via AWS Knowledge MCP) |
| `/ninjarchi.azure-research` | Azure service research (via Microsoft Learn MCP) |
| `/ninjarchi.gcp-research` | GCP service research (via Google Developer Knowledge MCP) |
| `/ninjarchi.statement-of-work` | Statement of Work for RFP |
| `/ninjarchi.evaluate` | Vendor scoring and evaluation |
| `/ninjarchi.framework` | Transform artifacts into structured framework with principles and guidance |

### Phase 4: Beta & Live

| Command | Description |
|---------|-------------|
| `/ninjarchi.au-dta` | DTA Digital Service Standard assessment |
| `/ninjarchi.au-essential8` | Australian Government Secure by Design review |
| `/ninjarchi.cps-234` | APRA CPS 234 Information Security audit and capability assessment |
| `/ninjarchi.cps-232` | APRA CPS 232 Business Continuity Management & Resilience assessment |
| `/ninjarchi.au-irap` | Pre-IRAP (Information Security Manual) Assessment |
| `/ninjarchi.au-nsw-ai` | NSW AI Assurance Framework Assessment |
| `/ninjarchi.au-nsw-ai-detailed` | NSW AI Assurance Framework Detailed Assessment |
| `/ninjarchi.au-nsw-daf` | NSW Digital Assurance Framework Assessment |
| `/ninjarchi.au-aiaf` | AI Assurance Framework compliance check |
| `/ninjarchi.hld-review` | High-Level Design review |
| `/ninjarchi.dld-review` | Detailed-Level Design review |
| `/ninjarchi.principles-compliance` | Architecture principles compliance (RAG evidence) |
| `/ninjarchi.conformance` | Architecture conformance assessment (ADR implementation, drift, debt) |

### Phase 5: Operations & Delivery

| Command | Description |
|---------|-------------|
| `/ninjarchi.backlog` | Sprint-ready backlog generation |
| `/ninjarchi.devops` | DevOps maturity assessment and CI/CD pipeline design |
| `/ninjarchi.finops` | FinOps cloud cost optimization assessment |
| `/ninjarchi.mlops` | MLOps maturity assessment and ML pipeline design |
| `/ninjarchi.operationalize` | Service operationalization and runbook generation |
| `/ninjarchi.deck` | MARP presentation slides from project artifacts |
| `/ninjarchi.narrative` | Executive story for steering committee |

### Analysis & Reporting

| Command | Description |
|---------|-------------|
| `/ninjarchi.analyze` | Comprehensive gap analysis across all artifacts |
| `/ninjarchi.traceability` | Requirements traceability matrix |
| `/ninjarchi.cmdb-export` | ServiceNow CMDB export design |
| `/ninjarchi.board-export` | Trello board export |
| `/ninjarchi.glossary` | Consolidated project glossary of terms and acronyms |
| `/ninjarchi.health` | Project health scan (stale research, orphaned artifacts, drift) |
| `/ninjarchi.maturity-model` | Capability maturity model with assessment criteria |
| `/ninjarchi.docs-site` | GitHub Pages documentation site |

### Utilities

| Command | Description |
|---------|-------------|
| `/ninjarchi.theme-manager` | Template customization manager |
| `/ninjarchi.scaffold-template` | Create new document templates via interactive interview |

## Agents

NinjArchi includes 6 autonomous research agents that handle web-intensive tasks:

- **ninjarchi-research** — Market research, vendor evaluation, build vs buy
- **ninjarchi-datascout** — Data source discovery, API catalogue search
- **ninjarchi-aws-research** — AWS service research (via AWS Knowledge MCP)
- **ninjarchi-azure-research** — Azure service research (via Microsoft Learn MCP)
- **ninjarchi-gcp-research** — GCP service research (via Google Developer Knowledge MCP)
- **ninjarchi-framework** — Transform artifacts into structured framework

## Hooks

Automation hooks fire during your session to provide context and enforce standards:

- **Session Init** — Injects NinjArchi version and project status on startup
- **Context Inject** — Adds project artifact inventory before agent planning
- **Filename Validator** — Validates NRC-xxx naming convention on file writes
- **File Protection** — Blocks writes to sensitive/protected files
- **Manifest Updater** — Updates manifest.json after writing project files

## Policies

Policy rules enforce extension safety:

- Prevent modification of NinjArchi extension system files
- Warn when file content may contain potential secrets

## Theme

NinjArchi includes a DTA-branded terminal theme using official Australian Government Design System colors.

## Template Customization

Override default templates by placing customized versions in your project:

```bash
# Create override directory
mkdir -p .ninjarchi/templates

# Copy and edit a template
cp ~/.gemini/extensions/ninjarchi/templates/requirements-template.md .ninjarchi/templates/

# Edit to match your organization's needs
# Commands will automatically use your override
```

Common customizations:

- Remove Australian Government sections for non-AU Gov projects
- Add organization-specific Document Control fields
- Change requirement ID prefixes
- Add branding, headers, footers

## Workflow Example

```bash
# 1. Create project plan
/ninjarchi.plan Create project plan for payment modernization with 6-month timeline

# 2. Establish governance
/ninjarchi.principles Create cloud-first principles for financial services

# 3. Discovery phase
/ninjarchi.stakeholders Analyze stakeholders for payment gateway
/ninjarchi.risk Create risk register for payment modernization
/ninjarchi.sbc Create Strategic Business Case with $2M investment

# 4. Alpha phase
/ninjarchi.requirements Create requirements for payment gateway
/ninjarchi.data-model Create data model for payment transactions with PCI-DSS compliance
/ninjarchi.wardley Create Wardley map showing build vs buy for payment infrastructure

# 5. Research & procurement
/ninjarchi.research Research payment processing platforms
/ninjarchi.aws-research Evaluate AWS payment services
/ninjarchi.austender-search Search AusTender for payment processing services

# 6. Design reviews
/ninjarchi.hld-review Review high-level design for microservices architecture
/ninjarchi.au-essential8 Conduct Secure by Design review

# 7. Delivery
/ninjarchi.backlog Generate sprint backlog with velocity 20 and 8 sprints
```

## MCP Servers

The extension bundles three MCP servers for cloud research:

| Server | Purpose | Auth Required |
|--------|---------|---------------|
| AWS Knowledge | AWS service docs, best practices | None |
| Microsoft Learn | Azure and Microsoft docs | None |
| Google Developer Knowledge | GCP docs | `GOOGLE_API_KEY` |

MCP servers are bridged via `mcp-remote` (requires Node.js).

## Alternative Installation: NinjArchi CLI

The extension is recommended for all Gemini CLI users as it provides automatic updates and a clean zero-config experience.

## Links

- **Main NinjArchi repo**: [github.com/shonket1/ninjarchi](https://github.com/shonket1/ninjarchi)
- **Claude Code plugin**: Install via `/plugin marketplace add shonket1/ninjarchi`
- **Issues**: [github.com/shonket1/ninjarchi/issues](https://github.com/shonket1/ninjarchi/issues)
- **Gemini CLI**: [github.com/google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli)

## License

MIT License - see [LICENSE](LICENSE) for details.
