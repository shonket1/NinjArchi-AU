---
name: apra-cps-reference
description: "This skill should be used when the user asks about APRA CPS 230, CPS 234, operational resilience, severe but plausible scenarios, critical operations, material service providers, fourth-party risk, or when they are working on a CPS, SOCI, or risk register artifact."
paths:
  - "**/NRC-*-CPS-*.md"
  - "**/NRC-*-SOCI-*.md"
  - "**/NRC-*-RISK-*.md"
---

# APRA CPS Reference

Quick-lookup reference for APRA prudential standards and SOCI Act obligations.
Auto-activates when working on CPS, SOCI, or risk register artifacts.

---

## CPS 230 — Operational Risk Management (Effective 1 July 2025)

### Critical Operations Identification

A **critical operation** is any operation whose disruption would significantly impact:
- Delivery of financial services to customers
- APRA-regulated entity's financial soundness
- Financial system stability

| Step | Task | Evidence Required |
|------|------|------------------|
| 1 | Identify all operations | Operations register |
| 2 | Assess criticality | Impact × likelihood matrix |
| 3 | Set tolerance thresholds | Maximum Tolerable Period of Disruption (MTPD) |
| 4 | Map dependencies | End-to-end process maps including third parties |
| 5 | Document scenarios | Severe but Plausible scenario register |

### Severe but Plausible (SbP) Scenarios — Required

APRA requires entities to test at least these scenario types:

| Scenario Type | Examples |
|--------------|---------|
| **Cyber attack** | Ransomware, DDoS, data exfiltration |
| **Technology failure** | Cloud provider outage, data centre failure |
| **Third-party failure** | Critical vendor insolvency or service failure |
| **Pandemic / workforce** | Loss of key personnel, office unavailability |
| **Natural disaster** | Flood, fire, extreme weather event |

### Tolerance Thresholds — Key Fields

| Field | Description |
|-------|-------------|
| **RTO** (Recovery Time Objective) | Maximum acceptable downtime |
| **RPO** (Recovery Point Objective) | Maximum acceptable data loss |
| **MTPD** | Maximum Tolerable Period of Disruption |
| **MLD** (Maximum Level of Disruption) | What degraded service level is acceptable |

---

## CPS 234 — Information Security (Effective 1 July 2019, updated 2023)

### Key Obligations

| Obligation | Requirement |
|------------|-------------|
| **Information Security Capability** | Must be commensurate with size, nature, and extent of threats |
| **Policy Framework** | Board-approved information security policy |
| **Information Asset Identification** | Classify all information assets |
| **Implementation of Controls** | Implement and test controls |
| **Incident Management** | Notify APRA within 72 hours of material cyber incident |
| **Testing Program** | Regular testing (vulnerability scans, penetration tests) |
| **Internal Audit** | Independent review of information security controls |
| **Third-Party Provider Management** | Ensure third parties maintain security standards |

### CPS 234 Notification Triggers (72-hour rule)

Notify APRA within **72 hours** if:
- Actual or potential material impact on the entity or its customers
- Actual or potential breach of regulatory requirements
- APRA or another regulator has been notified of the incident

---

## Material Service Provider (MSP) Risk

| Assessment Area | Questions to Answer |
|----------------|---------------------|
| **Criticality** | Does failure of this provider stop a critical operation? |
| **Concentration** | Do multiple critical operations depend on the same provider? |
| **Substitutability** | Can the provider be replaced within the MTPD? |
| **Geographic risk** | Is the provider subject to the same risks as the entity? |
| **Fourth-party risk** | Does the provider rely on sub-providers we also depend on? |

---

## Fourth-Party Risk Register Template

| Provider | Tier | Critical Operations Supported | Sub-providers | Concentration Risk | MTPD |
|----------|------|------------------------------|---------------|-------------------|------|
| [Vendor A] | 1st | Payments processing | [Sub-vendor X] | High | 4 hrs |
| [Vendor B] | 1st | Core banking | None known | Medium | 24 hrs |
| [Sub-vendor X] | 4th | Cloud infrastructure | None known | High | 4 hrs |

---

## APRA Prudential Standard Cross-Reference

| Standard | Effective | Topic | Key Commands |
|----------|-----------|-------|-------------|
| CPS 220 | 2015 | Risk Management | `/ninjarchi.risk` |
| CPS 230 | July 2025 | Operational Risk | `/ninjarchi.risk`, `/ninjarchi.operationalize` |
| CPS 234 | 2019 | Information Security | `/ninjarchi.ism`, `/ninjarchi.secure` |
| CPS 231 | 2017 | Outsourcing | `/ninjarchi.evaluate` |
| CPG 235 | 2023 | Data Risk | `/ninjarchi.data-model`, `/ninjarchi.au-privacy` |

---

## SOCI Act — Critical Infrastructure Sectors

| Sector | Regulator | Key Obligation |
|--------|-----------|---------------|
| Banking & Finance | APRA | CIRMP, 12-hr incident notification |
| Energy | AER/AEMO | CIRMP, 12-hr incident notification |
| Communications | ACMA | CIRMP, 12-hr incident notification |
| Water | State agencies | CIRMP |
| Transport | DITRDCA | CIRMP |
| Health | State agencies | CIRMP |
| Space | DISR | CIRMP |
| Defence Industry | Defence | CIRMP |

**12-hour notification rule**: Notify the ASD within 12 hours of becoming aware of a serious cyber incident.

---

## NinjArchi Integration

- `/ninjarchi.risk` — Risk register with CPS 230 SbP scenario support
- `/ninjarchi.ism` — ISM/IRAP assessment (CPS 234 alignment)
- `/ninjarchi.secure` — Sovereignty and HCF audit
- `/ninjarchi.operationalize` — Runbooks and incident response (12-hour rule)
- `/ninjarchi.au-soci` — SOCI Act CIRMP gap register
- `/ninjarchi.cps-230` — CPS 230 operational resilience framework
