# Data Architect — NinjArchi Command Guide

The Data Architect maps directly to the [APS Digital Profession Capability Framework](https://www.apsc.gov.au/working-aps/aps-career-pathways/digital-and-data-career-pathways/digital-roles/data-architect) and is responsible for designing data structures, flows, storage, and integration patterns across the agency.

## APS Digital Profession Alignment
**Family:** Architecture
**Level Focus:** APS 6 - EL 2
**Key Focus:** Data modeling, data mesh, national data strategy compliance, information lifecycle management.

## Primary Commands
| Command | Purpose | Output |
|---------|---------|--------|
| `/ninjarchi.data-model` | Define logical and physical data models | `NRC-{PID}-DATA-*.md` |
| `/ninjarchi.data-mesh-contract` | Establish data sharing contracts | `NRC-{PID}-DMC-*.md` |
| `/ninjarchi.data-quality-framework` | Design data quality controls | N/A |
| `/ninjarchi.aus-national-data-strategy`| Ensure alignment with AU Data Strategy | N/A |

## Typical Workflow
1. Use `/ninjarchi.data-model` to design the schema and ER diagrams.
2. Setup `/ninjarchi.data-mesh-contract` for inter-agency data sharing.
3. Validate against `/ninjarchi.aus-national-data-strategy`.
