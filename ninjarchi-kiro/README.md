# NinjArchi – How to Use with **Kiro**  
**Step-by-Step Guide (April 2026)**

Kiro is Amazon’s new **agentic development environment** (IDE + CLI) designed for spec-driven development. It replaces the Amazon Q Developer IDE plugins (which reach end-of-support on 30 April 2027).

NinjArchi works excellently with Kiro. Because Kiro understands **Specs**, **Hooks**, and **Steering files**, it can maintain deep context across your entire NinjArchi workspace.

---

## 1. Install & Set Up Kiro

1. Go to [kiro.dev](https://kiro.dev) and download Kiro for your operating system (Windows, macOS, or Linux).
2. Install Kiro.
3. Open your project folder in Kiro (File → Open Folder).
4. In the Kiro chat / terminal, initialise NinjArchi:
   ```
   /ninjarchi.init
   ```

Kiro will create the `.ninjarchi/` folder and the Dependency Matrix.

---

## 2. Recommended Workflow in Kiro

Kiro’s strength is **spec-driven development**. Use the following sequence:

| Step | Command                              | What it does |
|------|--------------------------------------|--------------|
| 1    | `/ninjarchi.init`                    | Creates the NinjArchi workspace |
| 2    | `/ninjarchi.strategy`                | Generates the high-level strategy |
| 3    | `/ninjarchi.sbc`                     | Creates the Strategic Business Case |
| 4    | `/ninjarchi.secure`                  | Runs Sovereignty, HCF, and Essential Eight Audit |
| 5    | `/ninjarchi.ism`                     | Runs Australian IRAP / ISM Assessment |
| 6    | `/ninjarchi.risk`                    | Builds the full risk register |
| 7    | `/ninjarchi.backlog`                 | Generates the Agile backlog |
| 8    | `/ninjarchi.roadmap`                 | Creates the phased delivery roadmap |
| 9    | `/ninjarchi.plan`                    | Builds the detailed project plan + Gantt |
| 10   | `/ninjarchi.analyze`                 | Runs the final consistency & quality gate |

---

## 3. Best Practices When Using NinjArchi in Kiro

- **Use Specs for complex tasks**  
  Example Spec you can give Kiro:
  ```
  Create a full CPS 230 and CPS 234 aligned risk register for our PROTECTED cloud migration project, using outputs from /ninjarchi.ism and /ninjarchi.secure.
  ```

- **Create Steering Files**  
  In the root of your project, create a file called `steering.md` with persistent context:
  ```markdown
  # Project Steering File
  - All PROTECTED data must remain in HCF Certified Strategic regions (ap-southeast-2 or ap-southeast-4)
  - All AI components must comply with Australian AI Ethics Principles and AIAF
  - Use BuyICT panels wherever possible
  ```

- **Set up Hooks**  
  Recommended hooks:
  - On file save → run `/ninjarchi.analyze` (quality gate)
  - On commit → validate regulatory compliance

- **Custom Subagents**  
  You can create subagents such as:
  - “Sovereignty Auditor”
  - “IRAP Compliance Checker”
  - “CPS 230 Resilience Validator”

---

## 4. Migration from Amazon Q Developer to Kiro

- You have until **30 April 2027** to migrate.
- New Q Developer signups are blocked from **15 May 2026**.
- Your existing Q Developer Pro subscription will continue to work in the IDE plugins until the end-of-support date.
- Kiro already includes all the capabilities you had in Q Developer plus much more (Specs, Hooks, Steering files).

**Recommended migration timeline**:
- Now – Q2 2026: Start new projects in Kiro
- Q3–Q4 2026: Migrate existing projects
- Before April 2027: Complete full transition

---

- Initialise → `/ninjarchi.init`
- Strategy → `/ninjarchi.strategy`
- Business Case → `/ninjarchi.sbc`
- Sovereignty & Security Audit → `/ninjarchi.secure`
- IRAP Assessment → `/ninjarchi.ism`
- Risk Register → `/ninjarchi.risk`
- Backlog → `/ninjarchi.backlog`
- Roadmap → `/ninjarchi.roadmap`
- Full Project Plan → `/ninjarchi.plan`
- Quality Gate → `/ninjarchi.analyze`

---

## Kiro Layers — Architecture Reference

NinjArchi for Kiro is structured across four native Kiro layers. Each layer has a dedicated
directory that is **never overwritten** by `scripts/converter.py`.

### Layer 1: Steering (`steering/`)

Persistent context files. Copy to `.kiro/steering/` in your project root.
Kiro reads them automatically at session start — no need to re-state rules each session.

| File | Purpose |
|------|---------|
| `ninjarchi-core.md` | Artifact conventions, NRC-* IDs, Traceability Chain |
| `steering.md` | Starter template — customise for your project |
| `apra-regulated.md` | CPS 230, CPS 234, APRA-regulated industries |
| `critical-infrastructure.md` | SOCI Act, CIRMP, 12-hour notification |
| `healthtech-tga.md` | TGA SaMD, My Health Record, FHIR AU |
| `ai-ml-projects.md` | AIAF, ATRS, bias testing, GenAI obligations |
| `ninjarchi-contributor.md` | For contributors to NinjArchi itself |

→ See [`steering/README.md`](steering/README.md) for full details.

### Layer 2: Powers (`powers/`)

On-demand structured capability modules. Invoke by asking Kiro to use them.

| File | Purpose |
|------|---------|
| `artifact-quality-gate.md` | Validate any NRC-* artifact |
| `traceability-validator.md` | Check requirement traceability |
| `dependency-chain-check.md` | Confirm prerequisites before running a command |
| `sovereignty-auditor.md` | AU data sovereignty compliance check |
| `irap-readiness-check.md` | Pre-IRAP assessment gap check |
| `essential8-scorer.md` | ACSC Essential Eight ML0–ML3 scorecard |
| `buyict-panel-matcher.md` | BuyICT panel and procurement pathway |
| `cpr-compliance-check.md` | Commonwealth Procurement Rules gate |
| `aiaf-gate.md` | 8-point Australian AI Assurance RAG scorecard |

→ See [`powers/README.md`](powers/README.md) for full details.

### Layer 3: Skills (`skills/`)

Auto-invoked reference modules. Activate on keyword match or matching file paths.
Provide deep lookup tables without you needing to ask explicitly.

| Directory | Auto-activates on | Purpose |
|-----------|------------------|---------|
| `mermaid-syntax/` | `.mmd`, `NRC-*-DIAG-*` files | Mermaid syntax reference |
| `wardley-mapping/` | Wardley map discussions | Wardley mapping methodology |
| `plantuml-syntax/` | PlantUML files | PlantUML syntax reference |
| `architecture-workflow/` | Getting started questions | AU-adapted project onboarding triage |
| `aus-compliance-reference/` | `NRC-*-E8-*`, `NRC-*-SECD-*`, `NRC-*-IRAP-*` | Essential Eight, DTA DSS, ISM |
| `au-procurement-reference/` | `NRC-*-SOW-*`, `NRC-*-EVAL-*`, `NRC-*-BUYICT-*` | BuyICT, CPR, AusTender |
| `apra-cps-reference/` | `NRC-*-CPS-*`, `NRC-*-SOCI-*`, `NRC-*-RISK-*` | CPS 230/234, SOCI Act |

### Layer 4: Subagents (`subagents/`)

Autonomous agents for deep domain tasks — read project artifacts, produce full NRC-* deliverables.

| File | Trigger Phrase | Output |
|------|---------------|--------|
| `sovereignty-auditor-agent.md` | *"Run a full sovereignty audit"* | `NRC-{PID}-SECD-DoD-v1.0.md` |
| `cps230-resilience-agent.md` | *"Generate a CPS 230 resilience register"* | `NRC-{PID}-CPS-v1.0.md` |
| `procurement-advisor-agent.md` | *"Help me determine the procurement approach"* | `NRC-{PID}-BUYICT-v1.0.md` |

→ See [`subagents/README.md`](subagents/README.md) for full details.

---

## Platform-Specific Files (`docs/kiro/`)

Kiro-specific documentation that is not shared with other platforms:

| File | Purpose |
|------|---------|
| [`docs/kiro/kiro-cheat-sheet.md`](docs/kiro/kiro-cheat-sheet.md) | One-page quick reference for all NinjArchi commands in Kiro |
| [`docs/kiro/q-to-kiro-migration.md`](docs/kiro/q-to-kiro-migration.md) | Step-by-step migration checklist from Amazon Q Developer to Kiro |

