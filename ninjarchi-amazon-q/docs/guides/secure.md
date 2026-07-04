# Secure by Design Playbook

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.au-essential8` generates a Australian Government Secure by Design assessment for civilian department projects using ACSC Essential Eight principles.

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Requirements (`NRC-<id>-REQ-v1.0.md`) | Security requirements (NFR-SEC) |
| Architecture diagrams | System boundaries and data flows |
| Risk register | Security risks identified |
| Data model | Personal data and classification |

---

## Command

```bash
/ninjarchi.au-essential8 Create Secure by Design assessment for <system>
```

Output: `projects/<id>/NRC-<id>-SECD-v1.0.md`

> **Auto-versioning**: Re-running this command when a document already exists automatically increments the version (minor for refreshed content, major for changed scope) instead of overwriting.

---

## Assessment Structure

| Section | Contents |
|---------|----------|
| Executive Summary | Overall security posture and key findings |
| System Overview | Purpose, boundaries, data classification |
| ACSC Essential Eight Assessment | Compliance against 14 Essential Eight principles |
| Threat Assessment | Threat landscape and attack vectors |
| Security Architecture | Controls, boundaries, defense in depth |
| Information Security Manual (ISM) | Alignment with Information Security Manual (ISM) controls |
| Supply Chain Security | Third-party and vendor security |
| Data Protection | Personal data handling and Privacy Act 1988 (APPs) |
| Incident Response | Detection, response, and recovery |
| IRAP Status | Critical system assurance tracking |
| SbD Confidence Rating | Secure by Design high-confidence profile self-assessment |
| CSS Exception Register | Cyber Security Standard non-compliance management |

| GovS 007 Alignment | Mapping of 9 GovS 007 principles to assessment evidence |
| Government Cyber Security Profession | CCP status, DDaT mapping, Cyber Academy engagement |
| Recommendations | Prioritized security improvements |

---

## ACSC Essential Eight 14 Principles

| Objective | # | Principle |
|-----------|---|-----------|
| **Managing Risk** | A1 | Governance |
| | A2 | Risk Management |
| | A3 | Asset Management |
| | A4 | Supply Chain |
| **Protecting Against Attack** | B1 | Service Protection Policies |
| | B2 | Identity and Access Control |
| | B3 | Data Security |
| | B4 | System Security |
| | B5 | Resilient Networks |
| | B6 | Staff Awareness |
| **Detecting Events** | C1 | Security Monitoring |
| | C2 | Anomaly Detection |
| **Minimising Impact** | D1 | Response and Recovery |
| | D2 | Lessons Learned |

---

## Information Security Manual (ISM) Controls

| Control | Description |
|---------|-------------|
| Firewalls | Boundary protection |
| Secure Configuration | Hardened systems |
| Access Control | Least privilege |
| Malware Protection | Anti-malware tools |
| Patch Management | Timely updates |

---

## One-Page Workflow

| Phase | Key Activities | NinjArchi Commands |
|-------|----------------|-----------------|
| Discovery | Define requirements and data model | `/ninjarchi.requirements`, `/ninjarchi.data-model` |
| Risk | Identify security risks | `/ninjarchi.risk` |
| Assessment | Create Secure by Design assessment | `/ninjarchi.au-essential8` |
| Design | Implement security architecture | `/ninjarchi.diagram`, `/ninjarchi.hld-review` |
| Operations | Operational security readiness | `/ninjarchi.operationalize` |

---

## Review Checklist

- All 14 ACSC Essential Eight principles assessed with evidence.
- Information Security Manual (ISM) controls addressed.
- Cyber Security Standard compliance assessed (IRAP, SbD confidence, exceptions).
- ACSC VMS enrollment status and remediation benchmarks documented.
- Cyber Action Plan alignment assessed across four pillars.
- Government Cyber Security Profession participation and CCP status recorded.
- GovS 007 principle alignment mapped with named security roles (SSRO, DSO, SIRO).
- Data classification and handling defined.
- Supply chain risks identified and managed.
- Security monitoring and detection in place.
- Incident response procedures documented.
- Staff security awareness addressed.
- Third-party security requirements defined.

---

## Security Classification (Civilian)

| Classification | Description | Controls |
|----------------|-------------|----------|
| OFFICIAL | Majority of government data | Standard controls |
| OFFICIAL-SENSITIVE | More sensitive OFFICIAL | Enhanced access control |

---

## Australian Government Information Security Manual (ISM)

The [Australian Government Information Security Manual (ISM)](https://www.gov.au/government/publications/government-cyber-security-standard) (July 2025, Digital Transformation Agency (DTA)) builds on the ACSC Essential Eight by mandating:

- **Essential Eight Maturity Levels 1-3** — departments must achieve the appropriate Essential Eight profile for their systems
- **IRAP** — annual assurance process for critical government systems, validated by ACSC
- **Secure by Design high-confidence profiles** — self-assessment against SbD principles (secure development, deployment, and operation)
- **Exception management** (clauses 4.3/4.4) — formal register for any non-compliance, with risk assessment and improvement plans


The `/ninjarchi.au-essential8` assessment includes dedicated sections (9.1–9.4) for tracking IRAP status, SbD confidence ratings, CSS exceptions, and Cyber Action Plan alignment alongside the existing Essential Eight assessment.

---

## GovS 007: Security (Functional Standard)

[GovS 007: Security](https://www.gov.au/government/publications/government-functional-standard-govs-007-security) is the parent functional standard for all protective security across central government. It defines nine principles, a security lifecycle, and protective security disciplines (physical, personnel, cyber, technical, industry).

The `/ninjarchi.au-essential8` assessment maps GovS 007's nine principles to the Essential Eight assessment evidence and related NinjArchi artefacts (Section 10), demonstrating how operational security controls satisfy the higher-level governance requirements. Key security roles mandated by GovS 007 (SSRO, DSO, SIRO) are captured in both the security roles table and the approval sign-off section.

**Hierarchy**: GovS 007 → Cyber Security Standard → ACSC Essential Eight → `/ninjarchi.au-essential8` assessment

| GovS 007 Principle | Evidenced By |
|---------------------|-------------|
| Governance | Essential Eight A1, SIRO sign-off |
| Risk-based approach | Essential Eight A2, `/ninjarchi.risk` |
| Security in all activities | Secure Development (S4), Cloud Security (S5) |
| Holistic planning | Full Essential Eight assessment (S1–S8) |
| Security culture | Essential Eight B6 Staff Awareness, Government Cyber Security Profession (S11) |
| Accountability | Named SSRO/DSO/SIRO roles |
| Proportionate measures | Data classification → controls mapping |
| Continuous improvement | Essential Eight D2 Improvements, Cyber Action Plan Alignment (S9.4) |
| Legal/regulatory compliance | Privacy Act 1988 (APPs) (S3), `/ninjarchi.dpia` |

---

## ACSC Vulnerability Monitoring Service (VMS)

The [VMS](https://www.ncsc.gov.au/information/vulnerability-monitoring-service) is an ACSC service that scans internet-facing systems across 6,000+ public sector bodies, with benchmarks of **8-day domain-specific** and **32-day general** vulnerability fix times. Departments achieving 84% faster fix times through VMS enrollment. The `/ninjarchi.au-essential8` assessment tracks VMS enrollment, coverage, and remediation performance against these benchmarks in Sections 1 (Essential Eight C2) and 6.1 (VMS Integration).

---

## Government Cyber Security Profession & Cyber Action Plan

The [Government Cyber Security Profession](https://www.gov.au/government/publications/government-cyber-security-profession) establishes a career framework with Certified Cyber Professional (CCP) certification, DDaT role alignment, and the Government Cyber Academy. The [$210m Cyber Action Plan](https://www.gov.au/government/publications/government-cyber-action-plan) (February 2026) invests across four pillars: Skills & Workforce, Tooling & Infrastructure, Resilience & Response, and Collaboration & Sharing. The `/ninjarchi.au-essential8` assessment tracks profession participation (Section 11) and Cyber Action Plan alignment (Section 9.4).

---

## Key Principles

1. **Defense in Depth**: Multiple layers of security controls.
2. **Least Privilege**: Minimum access necessary for function.
3. **Secure by Default**: Security is the default, not an option.
4. **Assume Breach**: Design for detection and response, not just prevention.
5. **Proportionate Security**: Controls match the risk and data sensitivity.
