# Business Analyst — NinjArchi Command Guide

The Business Analyst maps directly to the [APS Digital Profession Capability Framework](https://www.apsc.gov.au/working-aps/aps-career-pathways/digital-and-data-career-pathways/digital-roles/business-analyst) and focuses on understanding business problems, defining requirements, and ensuring solutions meet user needs.

## APS Digital Profession Alignment
**Family:** Product and Delivery
**Level Focus:** APS 5 - EL 1
**Key Focus:** Requirements gathering, process mapping, user stories, acceptance criteria.

## Primary Commands
| Command | Purpose | Output |
|---------|---------|--------|
| `/ninjarchi.requirements` | Elicit and document business requirements | `NRC-{PID}-REQ-*.md` |
| `/ninjarchi.traceability` | Map requirements to test cases and design | `NRC-{PID}-TRAC-*.md` |
| `/ninjarchi.dfd` | Create data flow diagrams for current state | `NRC-{PID}-DIAG-*.md` |
| `/ninjarchi.analyze` | Perform gap analysis on processes | N/A |

## Typical Workflow
1. Map current processes with `/ninjarchi.dfd`.
2. Capture future state in `/ninjarchi.requirements`.
3. Ensure coverage using `/ninjarchi.traceability`.
