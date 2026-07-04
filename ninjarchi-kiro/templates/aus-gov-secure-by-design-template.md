# Australian Government Secure by Design Assessment

> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.au-essential8`

## Document Control

| Field | Value |
|-------|-------|
| **Document ID** | NRC-[PROJECT_ID]-SECD-v[VERSION] |
| **Document Type** | Australian Government Secure by Design Assessment |
| **Project** | [PROJECT_NAME] (Project [PROJECT_ID]) |
| **Classification** | [PUBLIC / OFFICIAL / OFFICIAL-SENSITIVE / PROTECTED / SECRET] |
| **Status** | [DRAFT / IN_REVIEW / APPROVED / PUBLISHED / SUPERSEDED / ARCHIVED] |
| **Version** | [VERSION] |
| **Created Date** | [YYYY-MM-DD] |
| **Last Modified** | [YYYY-MM-DD] |
| **Review Cycle** | [Monthly / Quarterly / Annual / On-Demand] |
| **Next Review Date** | [YYYY-MM-DD] |
| **Owner** | [OWNER_NAME_AND_ROLE] |
| **Reviewed By** | [REVIEWER_NAME] on [DATE] or [PENDING] |
| **Approved By** | [APPROVER_NAME] on [DATE] or [PENDING] |
| **Distribution** | [DISTRIBUTION_LIST] |

## Revision History

| Version | Date | Author | Changes | Approved By | Approval Date |
|---------|------|--------|---------|-------------|---------------|
| [VERSION] | [DATE] | NinjArchi AI | Initial creation from `/ninjarchi.au-essential8` command | [PENDING] | [PENDING] |

## Document Purpose

This document provides a comprehensive security assessment for Australian Government projects, aligning with the ACSC Essential Eight, the Information Security Manual (ISM), and the Protective Security Policy Framework (PSPF).

---

## Executive Summary

**Overall Security Posture**: [Strong / Adequate / Needs Improvement / Inadequate]

**Essential Eight Maturity Level**: [Level 0 / 1 / 2 / 3]

**Key Security Findings**:

- [Summary of critical security gaps]
- [Summary of security strengths]
- [Blocking security issues for next phase]

**ISM Alignment Status**: [Not Started / In Progress / Aligned]

**Cyber Security Standard Compliance**: [Compliant / Partially Compliant / Non-Compliant / Not Assessed]

**Risk Summary**: [Overall security risk level: Low / Medium / High / Very High]

---

## 1. ACSC Essential Eight Assessment

### 1.1 Application Control
**Status**: [✅ Achieved | ⚠️ Partially Achieved | ❌ Not Achieved | N/A]
**Maturity Level**: [0/1/2/3]
**Evidence**: [List application control policies, whitelisting tools, and audit logs]

### 1.2 Patch Applications
**Status**: [✅ Achieved | ⚠️ Partially Achieved | ❌ Not Achieved | N/A]
**Maturity Level**: [0/1/2/3]
**Evidence**: [Vulnerability scan results, patch management schedule, critical patch SLA compliance]

### 1.3 Configure Microsoft Office Macro Settings
**Status**: [✅ Achieved | ⚠️ Partially Achieved | ❌ Not Achieved | N/A]
**Maturity Level**: [0/1/2/3]
**Evidence**: [GPO settings, macro blocking policies]

### 1.4 User Application Hardening
**Status**: [✅ Achieved | ⚠️ Partially Achieved | ❌ Not Achieved | N/A]
**Maturity Level**: [0/1/2/3]
**Evidence**: [Web browser hardening, Flash/Java blocking, PDF reader security]

### 1.5 Restrict Administrative Privileges
**Status**: [✅ Achieved | ⚠️ Partially Achieved | ❌ Not Achieved | N/A]
**Maturity Level**: [0/1/2/3]
**Evidence**: [Privileged Access Management (PAM) tools, regular access reviews, least privilege enforcement]

### 1.6 Patch Operating Systems
**Status**: [✅ Achieved | ⚠️ Partially Achieved | ❌ Not Achieved | N/A]
**Maturity Level**: [0/1/2/3]
**Evidence**: [OS update logs, decommissioned legacy systems, vulnerability reports]

### 1.7 Multi-factor Authentication (MFA)
**Status**: [✅ Achieved | ⚠️ Partially Achieved | ❌ Not Achieved | N/A]
**Maturity Level**: [0/1/2/3]
**Evidence**: [MFA implementation for all users, phishing-resistant MFA for admins]

### 1.8 Regular Backups
**Status**: [✅ Achieved | ⚠️ Partially Achieved | ❌ Not Achieved | N/A]
**Maturity Level**: [0/1/2/3]
**Evidence**: [Backup schedule, restoration test results, offline/immutable backup storage]

---

## 2. Information Security Manual (ISM) Alignment

### 2.1 Governance
- [ ] Security Executive (Chief Information Security Officer) appointed
- [ ] Security documentation (SSP, SRMP) maintained
- [ ] Regular security reporting to board

### 2.2 Personnel Security
- [ ] Eligibility and suitability checks (AGSVA clearances)
- [ ] Security awareness training completed
- [ ] Termination/transfer procedures implemented

### 2.3 Physical Security
- [ ] Physical security zone compliance (Zone 1-5)
- [ ] Asset tracking and protection
- [ ] Secure disposal of hardware

### 2.4 Cyber Security
- [ ] Network segmentation and segregation
- [ ] Intrusion Detection and Prevention Systems (IDPS)
- [ ] Cryptographic controls (ASD Approved Cryptographic Algorithms)

---

## 3. Privacy and Data Protection (Privacy Act 1988)

### 3.1 Australian Privacy Principles (APPs)
- [ ] APP 1: Open and transparent management of personal information
- [ ] APP 5: Notification of the collection of personal information
- [ ] APP 11: Security of personal information

### 3.2 Privacy Impact Assessment (PIA)
**Status**: [Completed / In Progress / Not Started]
**Key Risks**: [Summary of privacy risks and mitigations]

---

## 4. Secure Development and DevSecOps

- [ ] Secure Software Development Lifecycle (SDLC) followed
- [ ] Automated security testing in CI/CD pipelines
- [ ] Software Bill of Materials (SBOM) maintained
- [ ] Threat modeling conducted for all major changes

---

## 5. Cloud Security (Sovereign Cloud)

- [ ] Cloud deployment aligns with Digital Transformation Agency (DTA) hosting strategy
- [ ] Data residency confirmed within Australia (unless explicitly exempt)
- [ ] IRAP Assessment completed for the cloud service provider and agency configuration
- [ ] Shared responsibility model clearly documented

---

## 6. Incident Response and Business Continuity

- [ ] Cyber incident response plan (CIRP) maintained and tested
- [ ] Data breach notification process aligned with OAIC requirements (NDB scheme)
- [ ] Business Continuity Plan (BCP) and Disaster Recovery Plan (DRP) in place
- [ ] RTO/RPO targets defined and validated

---

## Approval and Sign-Off

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Project Lead | [Name] | | |
| CISO / Security Lead | [Name] | | |
| Senior Responsible Officer (SRO) | [Name] | | |

---

**Generated by**: NinjArchi `/ninjarchi.au-essential8` command
**Generated on**: [DATE]
**NinjArchi Version**: [VERSION]
**Project**: [PROJECT_NAME]
**Model**: [AI_MODEL]


---
> **Compliance Disclaimer**: This document was generated by an AI assistant as an acceleration tool. It does not constitute certified legal, security, or architectural advice. Regulatory frameworks (IRAP, APRA, SOCI, TGA, Privacy Act) evolve rapidly. A certified human expert must review and validate this output against the latest official government policy before submission to any formal governance or audit board.


---
> ⚠️ **Disclaimer:** This document was generated by an AI architecture assistant. AI can make mistakes or hallucinate regulatory nuances. Always double-check facts and consult a human compliance officer before proceeding.
