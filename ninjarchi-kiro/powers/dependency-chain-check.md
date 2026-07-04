# Power: Dependency Chain Check

**Invoke when**: Before running a NinjArchi command, to confirm all prerequisite artifacts exist.

---

## What This Power Does

Given a NinjArchi command you want to run, checks the Dependency Matrix to confirm
all prerequisite artifacts exist in `projects/`. If they don't, lists what must be
generated first — preventing out-of-order generation errors.

---

## Dependency Map (Quick Reference)

Check `docs/DEPENDENCY-MATRIX.md` for the full graph. Key dependencies:

| Command | Requires (M=Mandatory, R=Recommended) |
|---------|--------------------------------------|
| `/ninjarchi.requirements` | `principles` (M), `stakeholders` (M) |
| `/ninjarchi.risk` | `requirements` (M), `stakeholders` (R) |
| `/ninjarchi.sbc` | `requirements` (M), `stakeholders` (M), `risk` (R) |
| `/ninjarchi.data-model` | `requirements` (M) |
| `/ninjarchi.diagram` | `requirements` (M), `principles` (R) |
| `/ninjarchi.adr` | `requirements` (M), `principles` (R) |
| `/ninjarchi.secure` | `requirements` (M), `data-model` (R) |
| `/ninjarchi.ism` | `requirements` (M), `secure` (R) |
| `/ninjarchi.au-essential8` | `requirements` (M), `secure` (R) |
| `/ninjarchi.au-dta` | `requirements` (M), `stakeholders` (M) |
| `/ninjarchi.au-ai-ethics` | `requirements` (M), `data-model` (R) |
| `/ninjarchi.atrs` | `au-ai-ethics` (M), `data-model` (R) |
| `/ninjarchi.au-privacy` | `requirements` (M), `data-model` (R) |
| `/ninjarchi.backlog` | `requirements` (M) |
| `/ninjarchi.devops` | `requirements` (M), `diagram` (R) |
| `/ninjarchi.operationalize` | `requirements` (M), `devops` (R), `risk` (R) |
| `/ninjarchi.traceability` | `requirements` (M), `backlog` (R) |
| `/ninjarchi.evaluate` | `requirements` (M) |
| `/ninjarchi.buyict` | `requirements` (M) |
| `/ninjarchi.analyze` | (any existing artifacts) |

---

## Check Process

1. Identify the command the user wants to run
2. Look up its mandatory (M) prerequisites above
3. Check `projects/{PID}/` for the relevant `NRC-*` files
4. Report which prerequisites exist and which are missing

---

## Output Format

```
Dependency Check — /ninjarchi.{command}
========================================
Project: {PID} — {project-name}

Prerequisites:
  ✅ principles    → NRC-{PID}-PRIN-v1.0.md  (found)
  ✅ stakeholders  → NRC-{PID}-STKE-v1.0.md  (found)
  ❌ requirements  → NRC-{PID}-REQ-v1.0.md   (MISSING — MANDATORY)
  ⚠️ risk          → NRC-{PID}-RISK-v1.0.md  (missing — recommended)

Status: ❌ NOT READY — run these first:
  1. /ninjarchi.requirements  (mandatory)
  2. /ninjarchi.risk           (recommended)
```
