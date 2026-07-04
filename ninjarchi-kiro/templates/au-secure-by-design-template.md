# Australian Government Secure by Design Assessment

> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.au-essential8`

## Document Control

| Field | Value |
|-------|-------|
| **Document ID** | NRC-[PROJECT_ID]-SECD-v[VERSION] |
| **Document Type** | Secure by Design Assessment |
| **Project** | [PROJECT_NAME] (Project [PROJECT_ID]) |
| **Classification** | [PUBLIC / OFFICIAL / OFFICIAL-SENSITIVE / SECRET] |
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

This document assesses the architecture's compliance with the ACSC Essential Eight Maturity Model and the Information Security Manual (ISM) as mandated by the Australian Government's Secure-by-Design principles.

---

## Executive Summary

**Overall Security Posture**: [Strong / Adequate / Needs Improvement / Inadequate]

**Target Essential Eight Maturity Level**: [Level 1 / Level 2 / Level 3]
**Assessed Essential Eight Maturity Level**: [Level 0 / Level 1 / Level 2 / Level 3]

**Key Security Findings**:

- [Summary of critical security gaps]
- [Summary of security strengths]
- [Blocking security issues for next phase]

**Information Security Manual (ISM) Alignment**: [Not Started / In Progress / Compliant]

**Risk Summary**: [Overall security risk level: Low / Medium / High / Very High]

---

## 1. ACSC Essential Eight Assessment

### Mitigation Strategy 1: Application Control

**Status**: [✅ Achieved | ⚠️ Partially Achieved | ❌ Not Achieved | N/A]

**Evidence**:
[Describe application control implementation]

**Requirements (Maturity Level 2 Target)**:
- [ ] Application control is implemented on workstations to restrict execution
- [ ] Application control is implemented on servers to restrict execution
- [ ] Microsoft’s recommended block rules are implemented
- [ ] Application control ruleset is validated annually

**Gaps/Actions**:
- [Action 1]
- [Action 2]

### Mitigation Strategy 2: Patch Applications

**Status**: [✅ Achieved | ⚠️ Partially Achieved | ❌ Not Achieved | N/A]

**Evidence**:
[Describe application patching approach]

**Requirements (Maturity Level 2 Target)**:
- [ ] Patches, updates or vendor mitigations for security vulnerabilities in internet-facing services are applied within 2 weeks
- [ ] Patches, updates or vendor mitigations for security vulnerabilities in workstations and non-internet-facing servers are applied within 1 month
- [ ] Vulnerability scanners are used daily to identify missing patches
- [ ] Applications that are no longer supported by vendors are removed

**Gaps/Actions**:
- [Action 1]
- [Action 2]

### Mitigation Strategy 3: Configure Microsoft Office Macro Settings

**Status**: [✅ Achieved | ⚠️ Partially Achieved | ❌ Not Achieved | N/A]

**Evidence**:
[Describe macro security configurations]

**Requirements (Maturity Level 2 Target)**:
- [ ] Microsoft Office macros are disabled for users that do not have a demonstrated business requirement
- [ ] Microsoft Office macros in files originating from the internet are blocked
- [ ] Microsoft Office macro execution is restricted to authorized macros

**Gaps/Actions**:
- [Action 1]
- [Action 2]

### Mitigation Strategy 4: User Application Hardening

**Status**: [✅ Achieved | ⚠️ Partially Achieved | ❌ Not Achieved | N/A]

**Evidence**:
[Describe application hardening controls]

**Requirements (Maturity Level 2 Target)**:
- [ ] Web browsers do not process Java from the internet
- [ ] Web browsers do not process web advertisements from the internet
- [ ] Microsoft Office is prevented from creating child processes
- [ ] Microsoft Office is prevented from injecting code into other processes

**Gaps/Actions**:
- [Action 1]
- [Action 2]

### Mitigation Strategy 5: Restrict Administrative Privileges

**Status**: [✅ Achieved | ⚠️ Partially Achieved | ❌ Not Achieved | N/A]

**Evidence**:
[Describe administrative privilege management]

**Requirements (Maturity Level 2 Target)**:
- [ ] Requests for privileged access to systems are validated when first requested
- [ ] Privileged access to systems is limited to that required for duties
- [ ] Privileged accounts are prevented from accessing the internet, email and web services
- [ ] Privileged access to systems is reviewed quarterly

**Gaps/Actions**:
- [Action 1]
- [Action 2]

### Mitigation Strategy 6: Patch Operating Systems

**Status**: [✅ Achieved | ⚠️ Partially Achieved | ❌ Not Achieved | N/A]

**Evidence**:
[Describe OS patching processes]

**Requirements (Maturity Level 2 Target)**:
- [ ] Patches for security vulnerabilities in internet-facing operating systems are applied within 2 weeks
- [ ] Patches for security vulnerabilities in workstations and non-internet-facing servers are applied within 1 month
- [ ] Operating systems that are no longer supported by vendors are replaced

**Gaps/Actions**:
- [Action 1]
- [Action 2]

### Mitigation Strategy 7: Multi-factor Authentication (MFA)

**Status**: [✅ Achieved | ⚠️ Partially Achieved | ❌ Not Achieved | N/A]

**Evidence**:
[Describe MFA implementation]

**Requirements (Maturity Level 2 Target)**:
- [ ] MFA is used to authenticate users to internet-facing services
- [ ] MFA is used to authenticate users to third-party internet-facing services
- [ ] MFA is used to authenticate all privileged access
- [ ] MFA is phishing-resistant for privileged access (Maturity Level 3 target)

**Gaps/Actions**:
- [Action 1]
- [Action 2]

### Mitigation Strategy 8: Regular Backups

**Status**: [✅ Achieved | ⚠️ Partially Achieved | ❌ Not Achieved | N/A]

**Evidence**:
[Describe backup and recovery implementation]

**Requirements (Maturity Level 2 Target)**:
- [ ] Backups of important data, software and configuration settings are performed daily
- [ ] Backups are retained for 1 to 3 months
- [ ] Restoration of backups is tested quarterly
- [ ] Unprivileged accounts are restricted from accessing backups

**Gaps/Actions**:
- [Action 1]
- [Action 2]

---

## 2. SABSA Business Impact & TCO Analysis

### 2.1 SABSA Strategic Alignment

| Essential Eight Control | Affected SABSA Business Attribute | Business Impact if Compromised | Risk Level |
|-------------------------|-----------------------------------|--------------------------------|------------|
| [Control Name] | [e.g., Confidentiality, Availability] | [Business consequence] | [High/Med/Low] |

### 2.2 Total Cost of Ownership (TCO) & Technical Debt

| Mitigation Gap | Operational Friction (OpEx Impact) | Capital Expense (CapEx Impact) | Technical Debt Classification |
|----------------|------------------------------------|--------------------------------|-------------------------------|
| [Gap Description] | [e.g., +15% Helpdesk tickets] | [e.g., $45/user for FIDO keys] | [Critical/High/Medium] |

---

## 3. Information Security Manual (ISM) Alignment

### 2.1 Governance and Risk Management
- [ ] Security risk management plan developed
- [ ] System security plan (SSP) developed
- [ ] Incident response plan developed and tested

### 2.2 System Security and Architecture
- [ ] Network segmentation implemented
- [ ] Cryptography meets ISM standards (e.g., ASD Approved Cryptographic Algorithms)
- [ ] Data at rest and in transit is encrypted

### 2.3 Access Control
- [ ] Principle of least privilege enforced
- [ ] Access control lists (ACLs) regularly reviewed

---

## 4. Privacy Act 1988 (APPs) and Data Protection

### 3.1 Privacy Impact Assessment (PIA)
**PIA Required**: [Yes / No]
**PIA Status**: [Completed / In Progress / Not Started / N/A]
**Data Sovereignty**: Data resides within Australia (Yes / No)

### 3.2 Australian Privacy Principles (APPs) Checklist
- [ ] APP 1: Open and transparent management of personal information
- [ ] APP 8: Cross-border disclosure of personal information handled correctly
- [ ] APP 11: Security of personal information (data destruction/de-identification)
- [ ] APP 12: Access to personal information

---

## 5. Cloud Security (if applicable)

**Cloud Provider**: [AWS / Azure / GCP / AU GovCloud / N/A]
**IRAP Assessed Cloud Service**: [Yes / No]

**Controls**:
- [ ] Identity and Access Management (IAM) follows least privilege
- [ ] Cloud Security Posture Management (CSPM) enabled
- [ ] Network security groups restrict inbound/outbound traffic

---

## 6. Vulnerability Management

- **Scanning Frequency**: [Daily / Weekly / Monthly]
- **ACSC Vulnerability Monitoring Service (VMS) Status**: [Enrolled / Not Enrolled]
- **Patching SLAs met**: [Yes / No]

---

## 7. Exceptions Register

| Exception ID | Control | Justification | Mitigating Controls | Approving Authority | Expiry Date |
|--------------|---------|---------------|---------------------|---------------------|-------------|
| [ID] | [Control] | [Reason] | [Mitigations] | [Authority] | [Date] |

---

## External References

> This section provides traceability from generated content back to source documents.
> Follow citation instructions in the project's citation reference guide.

### Document Register

| Doc ID | Filename | Type | Source Location | Description |
|--------|----------|------|-----------------|-------------|
| *None provided* | — | — | — | — |

---

**Generated by**: NinjArchi `/ninjarchi.au-essential8` command
**Generated on**: [DATE]
**NinjArchi Version**: [VERSION]
**Project**: [PROJECT_NAME]
**Model**: [AI_MODEL]


---
> ⚠️ **Disclaimer:** This document was generated by an AI architecture assistant. AI can make mistakes or hallucinate regulatory nuances. Always double-check facts and consult a human compliance officer before proceeding.
