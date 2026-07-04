# Security Architect — NinjArchi Command Guide

The Security Architect maps directly to the [APS Digital Profession Capability Framework](https://www.apsc.gov.au/working-aps/aps-career-pathways/digital-and-data-career-pathways/digital-roles/security-architect) and ensures systems are designed to resist, detect, and respond to cyber threats in line with Australian Signals Directorate (ASD) standards.

## APS Digital Profession Alignment
**Family:** Architecture
**Level Focus:** EL 1 - EL 2
**Key Focus:** Cyber security design, IRAP readiness, Essential Eight maturity, risk mitigation, zero trust architecture.

## Primary Commands
| Command | Purpose | Output |
|---------|---------|--------|
| `/ninjarchi.au-essential8` | Assess system against ASD Essential Eight | `NRC-{PID}-E8-*.md` |
| `/ninjarchi.au-irap` | Perform pre-IRAP readiness checks | `NRC-{PID}-IRAP-*.md` |
| `/ninjarchi.risk` | Document cyber and operational risks | `NRC-{PID}-RISK-*.md` |
| `/ninjarchi.risk-management` | Develop cyber risk management strategies | N/A |
| `/ninjarchi.aus-secure-by-design` | Implement secure-by-design principles | N/A |

## Typical Workflow
1. Profile the system against `/ninjarchi.au-essential8`.
2. Prepare for assessment using `/ninjarchi.au-irap`.
3. Track mitigations in `/ninjarchi.risk`.
