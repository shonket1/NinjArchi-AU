# Solution Architect — NinjArchi Command Guide

The Solution Architect maps directly to the [APS Digital Profession Capability Framework](https://www.apsc.gov.au/working-aps/aps-career-pathways/digital-and-data-career-pathways/digital-roles/solution-architect) and is responsible for designing specific technical solutions that solve business problems while adhering to enterprise standards.

## APS Digital Profession Alignment
**Family:** Architecture
**Level Focus:** APS 6 - EL 2
**Key Focus:** System design, technical problem solving, integrating COTS/SaaS, alignment with Australian Government architecture patterns.

## Primary Commands
| Command | Purpose | Output |
|---------|---------|--------|
| `/ninjarchi.hld-review` | Produce High-Level Design (HLD) documentation | `NRC-{PID}-HLDR-*.md` |
| `/ninjarchi.dld-review` | Produce Detailed-Level Design (DLD) documentation | `NRC-{PID}-DLDR-*.md` |
| `/ninjarchi.diagram` | Generate C4 Component and Context diagrams | `NRC-{PID}-DIAG-*.md` |
| `/ninjarchi.adr` | Record solution-level architecture decisions | `NRC-{PID}-ADR-*.md` |
| `/ninjarchi.requirements` | Review and decompose technical requirements | `NRC-{PID}-REQ-*.md` |
| `/ninjarchi.traceability` | Map requirements to technical components | `NRC-{PID}-TRAC-*.md` |
| `/ninjarchi.design-review` | Conduct technical design reviews | N/A |
| `/ninjarchi.aus-secure-by-design` | Ensure solution meets ASD secure-by-design | N/A |
| `/ninjarchi.evaluate` | Evaluate specific software patterns/tools | `NRC-{PID}-EVAL-*.md` |
| `/ninjarchi.data-model` | Define solution data entities | `NRC-{PID}-DATA-*.md` |

## Typical Workflow
1. Run `/ninjarchi.requirements` to decompose business needs.
2. Draft `/ninjarchi.hld-review` and `/ninjarchi.diagram`.
3. Capture decisions using `/ninjarchi.adr`.
