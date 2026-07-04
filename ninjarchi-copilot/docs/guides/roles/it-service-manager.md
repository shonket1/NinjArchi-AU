# IT Service Manager — NinjArchi Command Guide

The IT Service Manager maps directly to the [APS Digital Profession Capability Framework](https://www.apsc.gov.au/working-aps/aps-career-pathways/digital-and-data-career-pathways/digital-roles/it-service-manager) and manages the lifecycle of IT services, focusing on ITSM processes (ITIL), incidents, and service levels.

## APS Digital Profession Alignment
**Family:** IT Operations
**Level Focus:** APS 6 - EL 2
**Key Focus:** ITIL/ITSM, incident management, SLAs, ServiceNow integration, operational readiness.

## Primary Commands
| Command | Purpose | Output |
|---------|---------|--------|
| `/ninjarchi.servicenow` | Map architectural components to CMDB/ITSM | `NRC-{PID}-SNOW-*.md` |
| `/ninjarchi.operationalize` | Assess operational readiness for go-live | `NRC-{PID}-OPS-*.md` |
| `/ninjarchi.health` | Monitor technical health of the environment | N/A |

## Typical Workflow
1. Prepare for release using `/ninjarchi.operationalize`.
2. Sync assets with ITSM via `/ninjarchi.servicenow`.
3. Monitor ongoing stability with `/ninjarchi.health`.
