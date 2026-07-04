# NinjArchi User Guide (2026 Taxonomy / Tiers 0-12)

Welcome to NinjArchi. You are operating an enterprise architecture governance toolkit modernized to the **Tier 10 Big4 Principal** standard. NinjArchi provides 68 specialized slash commands designed to generate board-ready architecture artifacts, conduct autonomous technology research, and guarantee absolute compliance with Australian Government and APRA regulations.

## 1. Installation & Setup

NinjArchi is fully synchronized across multiple AI ecosystems. Whether you are using **Claude Code**, the **Gemini CLI**, **GitHub Copilot**, or the **Kiro Agentic Environment**, the output templates and APRA compliance logic remain identical.

Refer to the main `README.md` for specific installation commands for your platform of choice.

## 2. Getting Started

NinjArchi creates and manages files in a highly structured directory system. To initialize a new workspace:

```text
/ninjarchi.init
```
This prepares your repository. Global policies and principles are placed in `projects/000-global/`, while specific initiatives are assigned numbered directories (e.g., `projects/001-payment-modernization/`).

## 2. The 2026 Taxonomy (Tiers 0-12)

NinjArchi operates on a structured architecture taxonomy mapping from foundational code structures to enterprise compliance schemas. 
- **Tiers 0-7 (Core Architecture)**: Used for generic enterprise architecture tasks (e.g. data models, C4 diagrams, state diagrams).
- **Tiers 10-12 (Regulated Industry)**: Engaged when strict Australian Government or APRA (CPS 230/234) controls are required.

*For full details on the operational parameters of every tier, refer to `docs/2026-taxonomy-tiers.md`.*

## 3. Core Workflows (2026 AU Context)

A typical architecture workflow progresses through distinct phases aligned to DAF/DRF funding gates. Simply type the command in your AI prompt to begin.

### Phase 1: Strategy & Discovery (DAF Gate 1)
Establish the foundational rules and map the business drivers.
1. **Principles (`/ninjarchi.principles`)**: Creates core enterprise principles. Evaluates alignment with BuyICT, Open Source, and Net Zero carbon tracking.
2. **Stakeholders (`/ninjarchi.stakeholders`)**: Identifies APS roles, SROs, and defines SMART outcomes.
3. **Requirements (`/ninjarchi.requirements`)**: Generates comprehensive BR/FR/NFRs, embedding WCAG 2.2 AA inclusion standards natively.
4. **Business Case (`/ninjarchi.sbc`)**: Synthesizes the above into a Strategic Business Case to pass the initial DAF funding gate.

### Phase 2: Design & Technology Selection
Map out system behavior, data structures, and vendor options.
1. **Data Model (`/ninjarchi.data-model`)**: Generates logical data models via ERDs and assesses initial PII/Privacy risks.
2. **Architecture Diagrams (`/ninjarchi.diagram`)**: Creates C4 and DFD Mermaid diagrams. *Note: The AI will automatically demarcate HCF boundaries (e.g., `IRAP-PROTECTED` zones) and physical data residency (e.g., `AU-Sovereign-Jurisdiction`) within the diagrams.*
3. **Market Research (`/ninjarchi.research`)**: Deploys autonomous agents to evaluate COTS/SaaS vendors, comparing TCO against internal build options.

### Phase 3: Governance, APRA & Cybersecurity
This is where the Tier 10 (Regulated Industry) guardrails are applied to validate the design.
- **APRA Resilience (`/ninjarchi.operationalize`)**: Maps the design against CPS 230/234, explicitly identifying "Severe but Plausible" scenarios and setting operational tolerance levels.
- **Privacy Assessment (`/ninjarchi.dpia`)**: Generates a Data Protection Impact Assessment adhering to the Privacy Act 1988 (APPs).
- **Sovereignty & Cloud (`/ninjarchi.au-irap`)**: Gap analysis against the Information Security Manual (ISM) and Hosting Certification Framework (HCF).
- **Cybersecurity Maturity (`/ninjarchi.au-essential8`)**: Maps your design against the ACSC Essential Eight framework.
- **DTA Standard (`/ninjarchi.au-dta`)**: Evaluates the architecture against the 10 criteria of the Digital Service Standard v2.0.
- **AI Ethics (`/ninjarchi.au-ai-ethics`)**: If utilizing AI/ML, assesses the system against the *Australian Government AI Assurance Framework (AIAF)*.

### Phase 4: Execution & Traceability
- **Agile Backlog (`/ninjarchi.backlog`)**: Converts approved requirements directly into Jira-ready User Stories and Epics.
- **Architecture Decisions (`/ninjarchi.adr`)**: Formally records technology choices.
- **Traceability (`/ninjarchi.traceability`)**: Generates a matrix proving that every technical component fulfills a business goal and complies with the targeted regulations.

## 4. Customizing Templates

You can customize the output of any command by copying its template into your project's override directory:
```text
/ninjarchi.customize list
/ninjarchi.customize au-irap
```
This places the template in `.ninjarchi/templates/`, where you can modify the Document Control block to add your specific Department Headers, Cost Centre IDs, or unique clearance requirements. The AI will prioritize your custom template over the system default on all future runs.

