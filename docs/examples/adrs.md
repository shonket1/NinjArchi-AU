# Architecture Decision Records (ADR)

**Command:** `/ninjarchi.adr`

NinjArchi generates Big4-grade Architecture Decision Records that capture not just *what* was decided, but *why*, what alternatives were considered, and how the decision maps to Australian regulatory requirements (ISM controls, DTA Digital Service Standard, data sovereignty obligations).

---

## How It Works

You invoke `/ninjarchi.adr` inside Claude Code, Copilot, or Kiro. NinjArchi automatically reads your existing project artefacts (`NRC-{PID}-REQ-*`, `NRC-{PID}-STRAT-*`, previous `NRC-{PID}-ADR-*` files) to ensure the new ADR is consistent with prior decisions before writing the output file.

**Output file:** `NRC-{PID}-ADR-{SEQ}-v1.0.md`

---

## Example: Cloud Region Selection ADR

The following is representative of the kind of output `/ninjarchi.adr` produces when asked to document a cloud hosting decision for an Australian Government PROTECTED workload.

```markdown
# ADR-042: Cloud Region Selection for PROTECTED Workloads

**Status:** Accepted  
**Date:** 2026-04-15  
**Decision Makers:** Chief Architect, CISO, Authorising Officer  

---

## Context

The platform must meet IRAP PROTECTED baseline requirements and DTA Hosting Certification
Framework (HCF) Strategic tier obligations. All data at rest and in transit must remain
within Australian jurisdiction (ap-southeast-2 Sydney and ap-southeast-4 Melbourne).

## Decision

Host all PROTECTED workloads in AWS ap-southeast-2 (Sydney) with ap-southeast-4
(Melbourne) as the secondary DR region. Both regions hold current IRAP PROTECTED
assessment under the Australian Cyber Security Centre (ACSC) cloud assessment program.

## Alternatives Considered

| Option | Reason Rejected |
|--------|----------------|
| Azure Australia Central (Canberra) | IRAP PROTECTED assessment in progress at time of decision — not yet certified |
| On-premises DC | Capital cost prohibitive; does not meet Cloud-First mandate (DTA Secure Cloud Strategy) |
| GCP australia-southeast1 | Current IRAP assessment covers OFFICIAL: Sensitive; PROTECTED assessment pending |

## Consequences

- **Positive:** Meets HCF Strategic tier; satisfies PSPF Policy 11 and ISM sovereignty controls
- **Positive:** AWS GovCloud equivalents available if classification level escalates
- **Negative:** Higher OpEx vs commercial regions (~15–20% HCF uplift)
- **Watch:** Reassess quarterly — Azure Australia Central PROTECTED certification expected Q3 2026

## Regulatory Mapping

| Control | Requirement | How This Decision Addresses It |
|---------|------------|-------------------------------|
| ISM-0702 | Data must be stored in Australia | ap-southeast-2/4 physically onshore ✅ |
| HCF Strategic | Administrative control under AU jurisdiction | AWS Sovereign Cloud AU committed in roadmap ✅ |
| DTA Cloud-First | Prefer cloud over on-prem | AWS managed service ✅ |
```

---

## Ecosystem Linkage

NinjArchi links each ADR to the broader project context automatically:

- **`/ninjarchi.au-irap`** — ISM control references flow into the IRAP readiness report
- **`/ninjarchi.au-data-sovereignty`** — Cross-border risk assessment references this ADR
- **`/ninjarchi.hld-review`** — The HLD review ARB verdict cites relevant ADRs as evidence

All ADR files are stored in `projects/{PID}/decisions/` and use the `NRC-{PID}-ADR-{SEQ}` naming convention enforced by the NRC filename hook.
