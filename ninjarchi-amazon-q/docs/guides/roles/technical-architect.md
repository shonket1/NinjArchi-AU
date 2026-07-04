# Technical Architect — NinjArchi Command Guide

The Technical Architect maps directly to the [APS Digital Profession Capability Framework](https://www.apsc.gov.au/working-aps/aps-career-pathways/digital-and-data-career-pathways/digital-roles/technical-architect) and provides deep technical leadership for engineering teams, defining software patterns and coding standards.

## APS Digital Profession Alignment
**Family:** Architecture
**Level Focus:** APS 6 - EL 2
**Key Focus:** Software architecture, technical debt management, engineering standards, code reuse.

## Primary Commands
| Command | Purpose | Output |
|---------|---------|--------|
| `/ninjarchi.dld-review` | Produce code-level detailed designs | `NRC-{PID}-DLDR-*.md` |
| `/ninjarchi.devops` | Design CI/CD and deployment strategies | `NRC-{PID}-DEVOPS-*.md` |
| `/ninjarchi.adr` | Document deeply technical decisions | `NRC-{PID}-ADR-*.md` |
| `/ninjarchi.diagram` | Generate sequence and class diagrams | `NRC-{PID}-DIAG-*.md` |
| `/ninjarchi.aus-gov-reuse` | Identify open-source government code reuse | N/A |

## Typical Workflow
1. Design microservice interactions using `/ninjarchi.diagram`.
2. Finalise the `/ninjarchi.dld-review`.
3. Set the release pipeline using `/ninjarchi.devops`.
