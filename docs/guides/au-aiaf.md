# National AI Assurance Framework (AIAF) Assessment

> **Command**: `/ninjarchi.au-aiaf`

Evaluates AI systems against the **Commonwealth National AI Assurance Framework (AIAF)** for Federal Government architectures, producing an audit-ready risk assessment suitable for Agency Head and Digital Investment Board (DIB) review.

---

## When to Use

- Any Australian Government project that includes AI, generative AI, or agentic AI components
- Before seeking approval from the Digital Investment Board (DIB)
- When the system makes or influences automated decisions affecting individuals
- As a companion to `/ninjarchi.au-ai-ethics` (which covers the 8 AI Ethics Principles)

---

## Prerequisites

| Artifact | Purpose |
|----------|---------|
| `NRC-{PID}-DIAG-*` | Architecture diagrams and data flows |
| `NRC-{PID}-DATA-*` | Data classification, sensitivity, PII handling |
| `NRC-{PID}-REQ-*` | Platform choices, model hosting, requirements |

---

## What It Produces

Output artifact: `NRC-{PID}-AIPB-v1.0.md`

The assessment covers the **4 Commonwealth AI Assurance Cornerstones**:

| Cornerstone | Key Questions |
|------------|--------------|
| **Safety & Security** | Protected against adversarial attacks? Safe for public use? |
| **Transparency & Explainability** | Is AI use clearly labelled? Are decisions explainable? |
| **Accountability** | Named responsible officer? Board-level governance? |
| **Fairness & Non-discrimination** | Bias tested across protected attributes? |

Each area is rated: `🟢 ASSURED | 🟡 CONDITIONAL | 🔴 NOT DEMONSTRATED`

---

## Command Sequence

Run this command **after** these prerequisites exist:

```
/ninjarchi.requirements → /ninjarchi.data-model → /ninjarchi.au-ai-ethics → /ninjarchi.au-aiaf
```

---

## Related Commands

- `/ninjarchi.au-ai-ethics` — 8-point Australian AI Ethics Principles assessment
- `/ninjarchi.atrs` — Algorithmic Transparency Recording Standard (mandatory for APS public-facing systems)
- `/ninjarchi.au-privacy` — Privacy Impact Assessment (required if AI processes personal data)
- `/ninjarchi.ism` — ISM security controls (APP 11 / IRAP alignment)
