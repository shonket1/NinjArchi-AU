# Build Your First Architecture End-to-End

**Scenario:** You are the Enterprise Architect for a new Department of Health AI triage portal. Classification: OFFICIAL: Sensitive. Hosted in AWS Sydney. Must meet ISM, Privacy Act 1988, DTA Digital Service Standard v2.0, and TGA SaMD requirements for its AI clinical decision support component.

This walkthrough takes you from a blank project to a full governance artefact pack.

---

## Phase 1 — Initiation (≈ 10 minutes)

### 1. Scaffold the project

```text
/ninjarchi.init
```

Creates `projects/001-health-portal/` with the standard NRC directory structure.

### 2. Define your context

Edit `projects/001-health-portal/context.md`:

```markdown
# Project: AI Health Triage Portal — DoHAC
- Agency: Department of Health and Aged Care
- Classification: OFFICIAL: Sensitive
- Cloud: AWS ap-southeast-2 + ap-southeast-4 (DR)
- Stack: React Native (mobile), Node.js API (Lambda), PostgreSQL on RDS, S3 audit logs
- AI: Clinical decision support for GP triage (Class IIa SaMD candidate)
- Key obligations: Privacy Act 1988 (APPs), ISM, Essential Eight ML2, DTA DSS v2.0,
  TGA SaMD Framework, APRA CPS 230 (parent entity is an APRA-regulated super fund)
```

### 3. Generate requirements

```text
/ninjarchi.requirements
```

**Output:** `NRC-001-REQ-v1.0.md` — structured requirements mapped to DTA DSS criteria, ISM, and privacy obligations.

---

## Phase 2 — Design (≈ 20 minutes)

### 4. Architecture diagrams

```text
/ninjarchi.diagram
```

**Output:** `NRC-001-DIAG-001-v1.0.md` — C4 Context and Container diagrams in Mermaid, with HCF and sovereignty annotations.

### 5. Data model

```text
/ninjarchi.data-model
```

**Output:** `NRC-001-DATA-v1.0.md` — logical data model with PII classification, retention periods, and APP 11 security controls.

### 6. High-Level Design Review

```text
/ninjarchi.hld-review
```

**Output:** `NRC-001-HLDR-v1.0.md` — ARB-ready design review with verdict, ISM alignment, and TOGAF ADM traceability.

---

## Phase 3 — Compliance (≈ 30 minutes)

### 7. Privacy Impact Assessment

```text
/ninjarchi.au-pia
```

Reads your `DATA` and `DIAG` artefacts. Audits all 13 APPs, assesses NDB risk, evaluates ADM transparency obligations.

**Output:** `NRC-001-PIA-001-v1.0.md`

### 8. IRAP Readiness

```text
/ninjarchi.au-irap
```

Reads your `DIAG`, `DATA`, and `PLAT` artefacts. Maps to the current ISM. Produces a gap register and POA&M.

**Output:** `NRC-001-IRAP-v1.0.md`

### 9. Essential Eight

```text
/ninjarchi.au-essential8
```

Assesses your platform against the ACSC Essential Eight Maturity Model.

**Output:** `NRC-001-E8-v1.0.md`

### 10. TGA SaMD Assessment (AI component)

```text
/ninjarchi.au-tga-samd
```

Classifies the AI clinical decision support component (Class I–III), identifies ARTG pathway, Essential Principles gaps.

**Output:** `NRC-001-TGA-SAMD-v1.0.md`

### 11. DTA Digital Service Standard

```text
/ninjarchi.au-dta
```

Assesses against the 10 DSS v2.0 criteria, including digital inclusion, accessibility (WCAG 2.2 AA), and agile delivery.

**Output:** `NRC-001-DSS-v1.0.md`

---

## Phase 4 — Risk & Procurement (≈ 15 minutes)

### 12. Risk Register

```text
/ninjarchi.risk
```

Reads all prior artefacts. ISO 31000:2018 register with 5×5 matrix and APRA CPS 230 SbP scenarios.

**Output:** `NRC-001-RISK-v1.0.md`

### 13. BuyICT Procurement

```text
/ninjarchi.buyict
```

Maps capability needs to BuyICT panels, recommends procurement pathway, generates RFQ evaluation criteria.

**Output:** `NRC-001-BICT-v1.0.md`

---

## Phase 5 — Delivery (≈ 10 minutes)

### 14. Agile backlog

```text
/ninjarchi.backlog
```

Converts requirements into Jira-ready Epics, User Stories, and Acceptance Criteria with security-by-design gates.

**Output:** `NRC-001-BKLG-v1.0.md`

---

## What you now have

| Artefact | Purpose |
|----------|---------|
| `NRC-001-REQ-v1.0.md` | Requirements baseline |
| `NRC-001-DIAG-001-v1.0.md` | C4 architecture diagrams |
| `NRC-001-DATA-v1.0.md` | Data model + PII classification |
| `NRC-001-HLDR-v1.0.md` | HLD review + ARB verdict |
| `NRC-001-PIA-001-v1.0.md` | Privacy Impact Assessment (APPs) |
| `NRC-001-IRAP-v1.0.md` | ISM readiness + gap register |
| `NRC-001-E8-v1.0.md` | Essential Eight maturity assessment |
| `NRC-001-TGA-SAMD-v1.0.md` | TGA SaMD classification + ARTG pathway |
| `NRC-001-DSS-v1.0.md` | DTA Digital Service Standard assessment |
| `NRC-001-RISK-v1.0.md` | ISO 31000 risk register |
| `NRC-001-BICT-v1.0.md` | BuyICT procurement strategy |
| `NRC-001-BKLG-v1.0.md` | Sprint-ready product backlog |

All artefacts are version-controlled Markdown, traceable to requirements, and formatted for assessor review — generated in approximately **85 minutes of AI-assisted work** vs weeks of manual effort.

---

→ **Deep dive:** [End-to-End Architect Workflow](../guides/end-to-end-architect-workflow.md)  
→ **All 67 commands:** [Command Reference](../guides/README.md)
