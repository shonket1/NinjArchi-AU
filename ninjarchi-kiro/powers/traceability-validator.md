# Power: Traceability Validator

**Invoke when**: You want to check that requirements are traced to user stories, and that
no FR-* requirement is orphaned (untested or unimplemented).

---

## What This Power Does

Cross-references `NRC-*-REQ-*.md` against `NRC-*-TRAC-*.md` and `NRC-*-BKLG-*.md`
to surface orphaned requirements and untested stories.

---

## Validation Steps

### Step 1: Extract All Requirement IDs
From `NRC-{PID}-REQ-v*.md`, extract all IDs matching:
- `BR-xxx` (Business Requirements)
- `FR-xxx` (Functional Requirements)
- `NFR-xxx` / `NFR-SEC-xxx` / `NFR-P-xxx` (Non-Functional)
- `INT-xxx` (Integration)
- `DR-xxx` (Data)

### Step 2: Check Traceability Matrix
From `NRC-{PID}-TRAC-v*.md`, check which IDs are referenced.
Flag any requirement ID that does not appear in the traceability matrix.

### Step 3: Check Backlog
From `NRC-{PID}-BKLG-v*.md`, check which FR-* IDs are covered by user stories.
Flag any FR-* that has no corresponding story.

### Step 4: Check for Stale Requirements
Flag any requirement with status `DRAFT` if the REQ artifact itself is `APPROVED`.

---

## Output Format

```
Traceability Validator — Project {PID}
=======================================
Total requirements: {count}
  BR: {n}  |  FR: {n}  |  NFR: {n}  |  INT: {n}  |  DR: {n}

Traceability Matrix coverage: {n}/{total} ({percent}%)
Backlog coverage (FR only):   {n}/{fr-total} ({percent}%)

Orphaned requirements (not in traceability matrix):
  ❌ FR-012 — {requirement title}
  ❌ INT-003 — {requirement title}

FR requirements with no user story:
  ⚠️ FR-008 — {requirement title}
  ⚠️ FR-015 — {requirement title}

Stale requirements:
  ⚠️ NFR-SEC-002 — still DRAFT in APPROVED REQ document

Action: Run /ninjarchi.traceability to generate the full matrix.
```
