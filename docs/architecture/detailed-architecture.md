# NinjArchi: End-to-End Architecture, Features & Implementation Guide

This document provides a comprehensive end-to-end breakdown of NinjArchi, covering all features, implementation details, open-source readiness, and dependency structures. This documentation will serve as a foundational blueprint to rebuild or streamline the toolkit for better usability and reduced market gaps.

## 1. Full List of Features

NinjArchi is a toolkit for enterprise architects that enforces structured governance, vendor procurement, and design review workflows across AI assistants.

### Feature Categories:
- **Phase 0: Project Planning (`/ninjarchi.plan`)**
  Creates DTA-aligned delivery plans, phase timelines, dependencies, gates, and Mermaid Gantt charts.
- **Phase 1: Establish Governance (`/ninjarchi.principles`)**
  Defines cloud strategy, security frameworks, technology standards, and FinOps governance.
- **Phase 2: Stakeholder Analysis (`/ninjarchi.stakeholders`)**
  Analyzes internal/external stakeholders, maps drivers to SMART goals and measurable outcomes.
- **Phase 3: Risk Assessment (`/ninjarchi.risk`)**
  Creates a comprehensive AS/NZS ISO 31000:2018 risk register.
- **Phase 4: Business Case Justification (`/ninjarchi.sbc`)**
  Builds a Strategic Business Case (Australian Government Commonwealth Business Case model).
- **Phase 5: Define Requirements (`/ninjarchi.requirements`, `/ninjarchi.data-model`, `/ninjarchi.au-privacy`, `/ninjarchi.datascout`)**
  Captures functional, non-functional, integration, and data requirements, creating data models, Entity-Relationship Diagrams (ERDs), and Privacy Impact Assessments (PIA).
- **Phase 6: Technology Research (`/ninjarchi.research`, MCP-driven cloud research, `/ninjarchi.evaluate`)**
  Dynamic category detection for build vs. buy analysis across SaaS, Open Source, and government tools. Includes MCP integrations for deep AWS/Azure/GCP documentation research (IRAP/ISM focused).
- **Phase 7: Strategic Planning (`/ninjarchi.wardley`, `/ninjarchi.roadmap`, `/ninjarchi.strategy`, `/ninjarchi.adr`)**
  Creates strategic Wardley Maps, multi-year architecture roadmaps, executive strategy documents, and Architecture Decision Records (ADRs).
- **Phase 8: Vendor Procurement (`/ninjarchi.sow`, `/ninjarchi.buyict`, `/ninjarchi.austender-search`, `/ninjarchi.evaluate`)**
  Generates RFPs, evaluates Australian Government Digital Marketplace (BuyICT) constraints, and establishes scoring matrices for vendor comparisons (CPR aligned).
- **Phase 9: Design Review (`/ninjarchi.hld-review`, `/ninjarchi.dld-review`)**
  Validates High-Level and Detailed Designs against principles, compliance, and non-functional requirements.
- **Phase 10: Operations & Agility (`/ninjarchi.backlog`)**
  Translates requirements into actionable user stories and sprints.
- **Phase 11: Service Management (`/ninjarchi.servicenow`)**
  Creates CMDB hierarchies, SLA parameters, and incident/change runbooks.
- **Phase 12 & 13: Quality Assurance & Traceability (`/ninjarchi.traceability`, `/ninjarchi.analyze`)**
  Produces traceability matrices to track requirements and identifies governance gaps.
- **Phase 14: Compliance Assessment**
  Deep integration with Australian Government constraints: DTA Digital Service Standard, Secure by Design, AI Assurance Framework, ATRS, and Defence security checks (DSPF).
- **Phase 15 & 16: Reporting & Publishing (`/ninjarchi.story`, `/ninjarchi.presentation`, `/ninjarchi.pages`)**
  Generates historical timelines, presentations, and auto-builds static HTML documentation via Mermaid integrations.

---

## 2. Implementation Architecture

![NinjArchi Architecture Diagram](docs/assets/architecture.png)

![NinjArchi Workflow Diagram](docs/assets/workflow.png)

### Tool Formats
NinjArchi distributes these features across multiple LLM environments:
1. **Claude Code Plugin (`ninjarchi-claude/`)** - Primary development platform. Native hooks, agents, tools, and MCP servers.
2. **Gemini CLI Extension (`ninjarchi-gemini/`)**
3. **GitHub Copilot (`ninjarchi-copilot/`)**
4. **Kiro (`ninjarchi-kiro/`)** - Spec-driven agentic environment natively supported.

### How Prompts and Skills are Managed
- **Source of Truth**: All prompts, skill definitions, and configuration logic live centrally in `ninjarchi-claude/commands/` and `ninjarchi-claude/agents/`.
- **Format**: Each prompt is a Markdown file (`.md`) containing YAML frontmatter that defines configuration properties.
- **Distribution via `scripts/converter.py`**:
  - The Python script `converter.py` parses `ninjarchi-claude/commands/*.md` and `ninjarchi-claude/agents/*.md`.
  - It generates target formats for each IDE/assistant:
    - **Gemini CLI**: Generates TOML configs (`.toml`) substituting arguments with `{{args}}`.
    - **Copilot**: Generates custom `.prompt.md` formats and `.agent.md` configs.

### Python CLI Implementation (`src/ninjarchi_cli/`)
- A Python CLI (built with `typer` and `rich`) provides standard commands (e.g., `ninjarchi init`).
- It scaffolds directory structures (e.g., `projects/001-project-name/`), `.ninjarchi/templates/`, and copies the necessary assistant prompts based on the user's setup.

---

## 3. External Repository Dependencies

![NinjArchi Dependencies Diagram](docs/assets/dependencies.png)

### Python Packages (`pyproject.toml`)
- `typer`, `rich`, `httpx[socks]`, `platformdirs`, `readchar`, `truststore>=0.10.4`
- **Build tool**: `hatchling`

### Node.js Packages (`package.json`)
- Dependencies: `@antv/infographic`
- DevDependencies: `@mermaid-js/mermaid-cli`

### Model Context Protocol (MCP) Servers (`.mcp.json`)
NinjArchi requires external APIs wrapped via MCP to perform autonomous research:
- **AWS Knowledge MCP**: `https://knowledge-mcp.global.api.aws`
- **Microsoft Learn MCP**: `https://learn.microsoft.com/api/mcp`
- **Google Developer Knowledge**: `https://developerknowledge.googleapis.com/mcp`
- **DataCommons MCP**: `https://api.datacommons.org/mcp`

---

## 4. Open-Source Readiness

NinjArchi is fully equipped for open-source development and maintenance:
1. **License**: MIT License (`ninjarchi-claude/LICENSE`), allowing broad and free use.
2. **Versioning**: Managed via a `VERSION` file.
3. **Contribution Guidelines**: Contains a highly detailed `CONTRIBUTING.md`.
4. **Docs**: Substantial markdown and interactive guides stored in `docs/guides/`.

---

## 5. Recommendations for Cleaner Re-implementation & Better Usability

1. **Centralize Configuration**: Move `.mcp.json` definitions directly into the Python CLI or a central `.env`-style template generator.
2. **Abstract the Converter**: Move `AGENT_CONFIG` from `scripts/converter.py` to an external `ninjarchi.yaml` file so the architecture is more modular.
3. **Simplify Initialization (`ninjarchi init`)**: Ensure that `ninjarchi init` automatically downloads required MCP servers.
4. **Decouple Prompts from Claude**: Move the "source of truth" to a generic folder like `ninjarchi-core/prompts/` and `ninjarchi-core/agents/`, then compile downstream to all platforms including Claude.
