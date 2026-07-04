# Kiro Powers

Composable capability modules that extend Kiro's agentic behaviour for specific NinjArchi workflows.
Invoke on demand by asking Kiro to use a power, or reference the file directly.

---

## Available Powers

### Governance & Quality

| File | Purpose |
|------|---------|
| [`artifact-quality-gate.md`](artifact-quality-gate.md) | Validate any NRC-* artifact — Document Control, content, traceability, AU markers |
| [`traceability-validator.md`](traceability-validator.md) | Check all requirements are traced to stories; surface orphaned IDs |
| [`dependency-chain-check.md`](dependency-chain-check.md) | Confirm all prerequisite artifacts exist before running a command |

### Security & Sovereignty

| File | Purpose |
|------|---------|
| [`sovereignty-auditor.md`](sovereignty-auditor.md) | Scan architecture for HCF/ISM sovereignty violations (BLOCKER/WARNING/INFO) |
| [`irap-readiness-check.md`](irap-readiness-check.md) | Pre-IRAP gap check across ISM control families |
| [`essential8-scorer.md`](essential8-scorer.md) | Quick ACSC Essential Eight ML0–ML3 maturity scorecard |

### Procurement

| File | Purpose |
|------|---------|
| [`buyict-panel-matcher.md`](buyict-panel-matcher.md) | Identify BuyICT panel, procurement pathway, and evaluation criteria |
| [`cpr-compliance-check.md`](cpr-compliance-check.md) | Quick Commonwealth Procurement Rules gate check |

### AI/ML

| File | Purpose |
|------|---------|
| [`aiaf-gate.md`](aiaf-gate.md) | 8-point Australian AI Assurance Framework RAG scorecard |

---

## How Powers Work in Kiro

Ask Kiro to use a power, e.g.:
- *"Run the sovereignty auditor on this design"*
- *"Check the dependency chain before I run /ninjarchi.ism"*
- *"Run the AIAF gate on this AI system description"*

Or reference the file: *"Use the power in `ninjarchi-kiro/powers/essential8-scorer.md`"*

---

> These files live in `ninjarchi-kiro/powers/` and are **never overwritten** by `scripts/converter.py`.
