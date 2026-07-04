# Requirements Definition

> **Command**: `/ninjarchi.requirements`

Generates a comprehensive requirements specification covering Business Requirements (BR), Functional Requirements (FR), Non-Functional Requirements (NFR), Integration Requirements (INT), and Data Requirements (DR). This is the **central artifact** — 38 downstream commands depend on it.

---

## When to Use

Run early — immediately after establishing stakeholders, risk, and principles. The requirements artifact is the prerequisite for almost every subsequent NinjArchi command.

---

## Prerequisites

| Artifact | Required? | Purpose |
|----------|-----------|---------|
| `NRC-{PID}-STKE-*` | **Mandatory** | Stakeholder goals drive requirements |
| `NRC-000-PRIN-*` | Recommended | Principles constrain requirement choices |
| `NRC-{PID}-RISK-*` | Recommended | Risks surface as NFR-SEC and NFR-A requirements |
| `NRC-{PID}-SBC-*` | Optional | Business case provides benefit framing |

---

## What It Produces

Output artifact: `NRC-{PID}-REQ-v1.0.md`

| Requirement Type | Prefix | Examples |
|-----------------|--------|---------|
| Business Requirements | `BR-xxx` | Strategic objectives, regulatory obligations |
| Functional Requirements | `FR-xxx` | System behaviours and capabilities |
| Non-Functional Requirements | `NFR-xxx` | Performance, availability, scalability |
| Security NFRs | `NFR-SEC-xxx` | ISM controls, encryption, access control |
| Performance NFRs | `NFR-P-xxx` | Response times, throughput, capacity |
| Integration Requirements | `INT-xxx` | APIs, data feeds, external systems |
| Data Requirements | `DR-xxx` | Data models, classifications, retention |

Each requirement includes: unique ID, statement, MoSCoW priority, acceptance criteria, and rationale.

---

## Requirement Quality Rules

- No requirement without a stakeholder owner
- Every FR must be testable (has acceptance criteria)
- NFR-SEC requirements must reference the ISM control family
- DR requirements must reference a data classification level
- All conflicting requirements must be explicitly resolved

---

## Command Sequence

```
/ninjarchi.principles → /ninjarchi.stakeholders → /ninjarchi.risk → /ninjarchi.requirements
```

After requirements exist, all of these become available:

```
/ninjarchi.data-model   /ninjarchi.sbc        /ninjarchi.diagram
/ninjarchi.backlog      /ninjarchi.secure      /ninjarchi.ism
/ninjarchi.devops       /ninjarchi.traceability  /ninjarchi.evaluate
```

---

## Related Commands

- `/ninjarchi.stakeholders` — must run first
- `/ninjarchi.traceability` — traces requirements forward to design and stories
- `/ninjarchi.analyze` — validates requirements completeness and consistency
- `/ninjarchi.principles-compliance` — checks requirements against architecture principles
