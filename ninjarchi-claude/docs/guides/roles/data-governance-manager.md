# Data Governance Manager — NinjArchi Command Guide

The Data Governance Manager maps directly to the [APS Digital Profession Capability Framework](https://www.apsc.gov.au/working-aps/aps-career-pathways/digital-and-data-career-pathways/digital-roles/data-governance) and ensures that agency data is managed as a strategic asset in compliance with legislation.

## APS Digital Profession Alignment
**Family:** Data
**Level Focus:** EL 1 - EL 2
**Key Focus:** Data quality, privacy (APP), data sharing agreements, metadata standards.

## Primary Commands
| Command | Purpose | Output |
|---------|---------|--------|
| `/ninjarchi.data-quality-framework` | Implement data quality controls | N/A |
| `/ninjarchi.au-privacy` | Conduct Privacy Impact Assessments | `NRC-{PID}-PIA-*.md` |
| `/ninjarchi.au-data-sovereignty`| Verify Hosting Certification Framework (HCF) | `NRC-{PID}-HCF-*.md` |
| `/ninjarchi.aus-national-data-strategy`| Ensure alignment with government data goals | N/A |

## Typical Workflow
1. Assess new datasets with `/ninjarchi.au-privacy`.
2. Check storage providers against `/ninjarchi.au-data-sovereignty`.
3. Apply the `/ninjarchi.data-quality-framework`.
