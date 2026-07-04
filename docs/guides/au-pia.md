# Privacy Impact Assessment — APPs (`/ninjarchi.au-pia`)

> **Command**: `/ninjarchi.au-pia`  
> **Note**: This command is an alias for `/ninjarchi.au-privacy`. Both produce the same Privacy Impact Assessment artifact.

Audits data models and architectures against the **13 Australian Privacy Principles (APPs)**, the OAIC Guidelines, and anticipated Automated Decision-Making (ADM) transparency rules. Produces an OAIC-ready PIA report.

---

## When to Use

- Any project handling personal information under the **Privacy Act 1988 (Cth)**
- Systems using AI or automated decision-making that affect individuals
- Before Beta gate for Australian Government digital services (DTA DSS criterion 7)
- Mandatory for "high privacy risk" projects as defined by the OAIC

---

## Prerequisites

| Artifact | Purpose |
|----------|---------|
| `NRC-{PID}-DATA-*` | Data classification, PII handling, retention policies |
| `NRC-{PID}-REQ-*` | Data collection, use, and disclosure requirements |
| `NRC-{PID}-DIAG-*` | Data flows, storage locations, cross-border transfers |

---

## What It Produces

Output artifact: `NRC-{PID}-APP-v1.0.md`

The assessment audits all 13 APPs, with emphasis on:

| APP | Focus |
|-----|-------|
| APP 3 | Collection — only collect what is necessary |
| APP 6 | Use or disclosure — purpose limitation |
| APP 8 | Cross-border disclosure — HCF/sovereignty constraints |
| APP 11 | Security — ISM-aligned protection of personal information |
| APP 12 | Access — individuals' right to access their data |

For AI/ML systems, also evaluates: automated decision-making notice, explainability, human review pathways, and right-to-appeal mechanisms.

---

## Command Sequence

```
/ninjarchi.data-model → /ninjarchi.au-pia
```

For AI projects:

```
/ninjarchi.data-model → /ninjarchi.au-pia → /ninjarchi.au-ai-ethics → /ninjarchi.atrs
```

---

## Related Commands

- `/ninjarchi.au-privacy` — identical output (preferred name)
- `/ninjarchi.au-ai-ethics` — AI Ethics Principles assessment
- `/ninjarchi.secure` — HCF sovereignty and data residency audit (APP 8 companion)
- `/ninjarchi.data-model` — must exist before running this command
