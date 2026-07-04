# Network Architect — NinjArchi Command Guide

The Network Architect maps directly to the [APS Digital Profession Capability Framework](https://www.apsc.gov.au/working-aps/aps-career-pathways/digital-and-data-career-pathways/digital-roles/network-architect) and designs the secure communication infrastructure connecting agency systems.

## APS Digital Profession Alignment
**Family:** Architecture
**Level Focus:** EL 1 - EL 2
**Key Focus:** Network topologies, cloud interconnects (e.g. ICON), zero trust networks, routing protocols.

## Primary Commands
| Command | Purpose | Output |
|---------|---------|--------|
| `/ninjarchi.diagram` | Generate infrastructure and network topologies | `NRC-{PID}-DIAG-*.md` |
| `/ninjarchi.hld-review` | Define network boundaries and firewalls | `NRC-{PID}-HLDR-*.md` |
| `/ninjarchi.au-irap` | Assess network segmentation against IRAP | `NRC-{PID}-IRAP-*.md` |

## Typical Workflow
1. Map out the VPC/Subnet structure using `/ninjarchi.diagram`.
2. Document routing and gateways in `/ninjarchi.hld-review`.
3. Ensure gateways meet `/ninjarchi.au-irap` standards.
