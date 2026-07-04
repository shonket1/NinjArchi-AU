# NinjArchi User Guide (Australia)

Welcome to NinjArchi, the enterprise architecture governance toolkit. NinjArchi provides specialized slash commands for generating architecture artifacts, conducting research, and ensuring compliance with Australian Government and Enterprise standards.

## Installation & Setup

Refer to the `README.md` for platform-specific installation instructions for Claude, Copilot, or Gemini.

## Getting Started

NinjArchi creates and manages files in a specific folder structure inside your project. To start:

```text
    /ninjarchi.init
```
This prepares the project structure. All global files go to `projects/000-global/`, while specific projects will be created in numbered project directories (e.g., `projects/001-project-name/`).

## Core Workflows (Australian context)

A typical architecture workflow goes through several phases. Simply type the command in your AI prompt to start.

### Phase 1: Foundation
Start by setting up the rules and identifying who is involved.

1. **Principles**: `    /ninjarchi.principles` creates the core architecture principles aligned with Australian Government standards.
2. **Stakeholders**: `    /ninjarchi.stakeholders` identifies APS roles, SROs, and policy owners.
3. **Requirements**: `    /ninjarchi.requirements [Project Description]` builds the BR/FR/NFR artifacts.

### Phase 2: Design & Data
Map out how the system works and handles data.

1. **Data Model**: `    /ninjarchi.data-model` generates the logical data model and assesses initial privacy risks (APP compliance).
2. **Architecture Diagram**: `    /ninjarchi.diagram` creates Mermaid diagrams (C4 model, DFD) of your system.
3. **Research**: `    /ninjarchi.research [Topic]` or `    /ninjarchi.gcloud-search [Topic]` to conduct automated technology evaluations via BuyICT.

### Phase 3: Compliance & Australian Governance
NinjArchi has built-in support for Australian standards. Run these commands to ensure compliance:

- **Privacy Assessment**: `    /ninjarchi.pia` generates a Privacy Impact Assessment (PIA) for the Privacy Act 1988 & APPs.
- **Cybersecurity Maturity**: `    /ninjarchi.au-essential8` maps your design against the ACSC Essential Eight Maturity Model.
- **Cloud Security**: `    /ninjarchi.au-irap` generates a gap analysis against the ASD Information Security Manual (ISM) and IRAP.
- **Service Standard**: `    /ninjarchi.au-dta` evaluates evidence for DTA Digital Service Standard assessments (10 criteria).
- **AI Ethics**: `    /ninjarchi.au-ai-ethics` assesses systems against the *Policy on the responsible use of AI in government*.
- **Procurement**: `    /ninjarchi.evaluate` ensures vendor evaluations adhere to Commonwealth Procurement Rules (CPRs).

### Phase 4: Delivery
- **Backlog**: `    /ninjarchi.backlog` converts requirements into user stories and epics.
- **ADR**: `    /ninjarchi.adr` creates an Architecture Decision Record.
- **Roadmap**: `    /ninjarchi.roadmap` plans out the delivery timeline aligned with FY cycles.

## Customizing Templates
You can customize the output of any command by overriding its template.
```text
    /ninjarchi.customize list
    /ninjarchi.customize au-pia
```
This copies the template to `.ninjarchi/templates/` where you can edit it to include your organization's specific headers, classification schemes, or fields.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

