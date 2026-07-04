# AI/ML Projects — Kiro Steering File

> Copy this file to `.kiro/steering/` for any project involving AI or ML systems,
> including GenAI, LLMs, recommendation engines, predictive models, and automated
> decision-making systems deployed in Australian contexts.
> Use alongside `ninjarchi-core.md` and the relevant sector steering file.

---

## Regulatory Scope

- **Australian AI Ethics Principles** (DISR): 8 principles for responsible AI
- **Australian AI Assurance Framework (AIAF)**: Evidence-based AI governance
- **ATRS**: Algorithmic Transparency Recording Standard (APS agencies)
- **NSW AI Assessment Framework**: For NSW Government AI deployments
- **Privacy Act 1988**: APP 3 (collection), APP 11 (security), APP 12 (access)
- **ACMA**: Misinformation and Disinformation (for public-facing AI content)
- **Consumer Data Right**: If AI processes CDR data

---

## Australian AI Ethics Principles — 8 Points

| # | Principle | Key Evidence Required |
|---|-----------|----------------------|
| 1 | **Human, societal & environmental wellbeing** | Impact assessment, benefit analysis |
| 2 | **Human-centred values** | Human rights assessment, value alignment |
| 3 | **Fairness** | Bias testing results, protected attribute analysis |
| 4 | **Privacy protection & security** | PIA, data minimisation evidence |
| 5 | **Reliability & safety** | Failure mode analysis, testing results |
| 6 | **Transparency & explainability** | Model card, ATRS public record |
| 7 | **Contestability** | Appeals process, human review pathway |
| 8 | **Accountability** | Governance structure, responsible officer |

---

## Mandatory Rules for This Project

- All AI/ML decisions affecting individuals must be **contestable** and have a **human review pathway**.
- An **Algorithmic Transparency Record (ATRS)** must be published for any APS AI system.
- **Bias and fairness testing** must be documented before any production deployment.
- AI systems must not make **fully automated decisions** in high-stakes contexts (welfare, legal, clinical) without human oversight.
- All training data must comply with the **Privacy Act** — no personal data used without consent or legitimate purpose.
- **Model drift monitoring** must be designed in from day one.
- GenAI outputs must be **clearly labelled** as AI-generated in public-facing services.

---

## ATRS — Required Fields (Public Record)

| Field | Description |
|-------|-------------|
| System name | Plain-English name |
| Purpose | What the algorithm does |
| Data used | Sources, categories, retention |
| Decision made | What decision or recommendation it produces |
| Human oversight | What human review exists |
| Accuracy & errors | Known error rates, bias testing results |
| Review date | When the record was last updated |

---

## Key AI Risk Triggers

| Risk | Threshold | Action Required |
|------|-----------|----------------|
| High-stakes automated decisions | Any | Mandatory human review pathway |
| Training data contains personal info | Any | Privacy Act PIA required |
| Bias testing shows disparity >5% | Protected attributes | Remediation before deployment |
| Model accuracy drops >10% | From baseline | Mandatory retraining trigger |
| GenAI hallucination rate | >1% in high-stakes context | Retrieval-augmented grounding required |

---

## NinjArchi Commands — AI/ML Context

| Priority | Command | Purpose |
|----------|---------|---------|
| **1** | `/ninjarchi.au-ai-ethics` | 8-point Australian AI Ethics Principles assessment |
| **2** | `/ninjarchi.atrs` | Algorithmic Transparency Recording Standard |
| **3** | `/ninjarchi.au-privacy` | Privacy PIA for training data and outputs |
| **4** | `/ninjarchi.mlops` | AI/ML lifecycle — training, deployment, monitoring |
| **5** | `/ninjarchi.risk` | AI risk register (bias, drift, hallucination, misuse) |
| **6** | `/ninjarchi.data-model` | Training data schema and lineage |
| **7** | `/ninjarchi.secure` | Sovereignty — no training data offshore without consent |
