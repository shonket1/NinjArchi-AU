# ACSC Essential Eight Maturity Assessment

> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.au-essential8`
> **Frameworks**: ACSC Essential Eight Maturity Model

## Document Control

| Field | Value |
|-------|-------|
| **Document ID** | NRC-[PROJECT_ID]-AU-E8-v[VERSION] |
| **Project** | [PROJECT_NAME] |
| **Target Maturity Level** | [Level 1 / Level 2 / Level 3] |
| **Date** | [DATE] |
| **Assessor** | NinjArchi AI (Cyber Security Auditor) |

---

## 1. Executive Summary
[Executive summary of the architecture's alignment to the target Essential Eight Maturity Level. Detail the primary strengths and the most critical vulnerabilities.]

**Overall Current Maturity Level**: [Level 0 / Level 1 / Level 2 / Level 3]
*The architecture achieves an overall Maturity Level X determined by the lowest-scoring mitigation strategy (standard ACSC approach).*

### 1.1 Maturity Radar Summary
```mermaid
radarChart
  title Essential Eight Maturity Profile
  "App Control" : 1
  "Patch Apps" : 2
  "Macro Settings" : 3
  "App Hardening" : 1
  "Restrict Admin" : 2
  "Patch OS" : 2
  "MFA" : 1
  "Backups" : 3
```

---

## 2. NinjArchi Traceability & Ecosystem Linkage
| Artefact | ID / Link | Conformance Status | Notes |
|----------|-----------|--------------------|-------|
| **HLD / DLD** | [Link to na.hld-review] | [Aligned / Deviates] | [Verify architectural controls match E8 claims] |
| **Cyber Risk** | [Link to na.cps-234] | [Aligned / Deviates] | [Verify E8 gaps are reflected in the resilience posture] |
| **Sovereignty**| [Link to na.au-data-sovereignty]| [Aligned / Deviates] | [Verify impact of offshore support on E8 Admin Privileges] |
| **DevSecOps** | [Link to na.devops] | [Aligned / Deviates] | [Verify CI/CD pipeline patching and application control] |
| **IRAP / ISM** | [Link to na.au-irap] | [Aligned / Deviates] | [Validates formal ISM alignment] |
| **AI Ethics** | [Link to na.au-ai-ethics]| [Aligned / Deviates] | [Verifies GenAI component controls] |

---

## 3. Prevent Malware Delivery and Execution

### 1. Application Control
*Control the execution of unauthorized software.*

- **Target Maturity**: Level [X]
- **Current Maturity**: Level [X]
- **IRAP Finding Type**: [Non-Conformance / Observation / Compensating Control / Residual Risk]
- **Implemented Controls**: 
  - [Detail how application control (e.g., AppLocker, WDAC) is implemented on servers and endpoints.]
- **Gaps & Remediation**: 
  - [Identify any bypass risks or lack of comprehensive blocklisting/allowlisting.]

### 2. Patch Applications
*Patch vulnerable applications within specified timeframes.*

- **Target Maturity**: Level [X]
- **Current Maturity**: Level [X]
- **IRAP Finding Type**: [Non-Conformance / Observation / Compensating Control / Residual Risk]
- **Implemented Controls**: 
  - [Detail automated patching pipelines, vulnerability scanning, and SLA enforcement (e.g., 48 hours for extreme risk).]
- **Gaps & Remediation**: 
  - [Identify unsupported software or manual patching bottlenecks.]

### 3. Configure Microsoft Office Macro Settings
*Block untrusted macros.*

- **Target Maturity**: Level [X]
- **Current Maturity**: Level [X]
- **IRAP Finding Type**: [Non-Conformance / Observation / Compensating Control / Residual Risk]
- **Implemented Controls**: 
  - [Detail GPO or Intune configurations blocking macros from the internet and unverified publishers.]
- **Gaps & Remediation**: 
  - [Identify unmanaged BYOD endpoints or lack of macro execution logging.]

### 4. User Application Hardening
*Configure web browsers, block flash/ads, and disable unnecessary features.*

- **Target Maturity**: Level [X]
- **Current Maturity**: Level [X]
- **IRAP Finding Type**: [Non-Conformance / Observation / Compensating Control / Residual Risk]
- **Implemented Controls**: 
  - [Detail browser security policies, disabling of OLE packages, and attack surface reduction.]
- **Gaps & Remediation**: 
  - [Identify legacy browser requirements or insecure default configurations.]

---

## 4. Limit the Extent of Cyber Security Incidents

### 5. Restrict Administrative Privileges
*Limit access to systems and applications based on user duties.*

- **Target Maturity**: Level [X]
- **Current Maturity**: Level [X]
- **IRAP Finding Type**: [Non-Conformance / Observation / Compensating Control / Residual Risk]
- **Implemented Controls**: 
  - [Detail Privileged Access Management (PAM), Just-In-Time (JIT) access, and separation of duties.]
- **Gaps & Remediation**: 
  - [Identify standing admin access, shared accounts, or over-permissioned service accounts.]

### 6. Patch Operating Systems
*Update operating systems and replace unsupported versions.*

- **Target Maturity**: Level [X]
- **Current Maturity**: Level [X]
- **IRAP Finding Type**: [Non-Conformance / Observation / Compensating Control / Residual Risk]
- **Implemented Controls**: 
  - [Detail OS lifecycle management, automated deployment of patches, and vulnerability scanning.]
- **Gaps & Remediation**: 
  - [Identify legacy OS versions or systems excluded from automated patching.]

### 7. Multi-Factor Authentication (MFA)
*Require MFA for all users, especially remote access and privileged actions.*

- **Target Maturity**: Level [X]
- **Current Maturity**: Level [X]
- **IRAP Finding Type**: [Non-Conformance / Observation / Compensating Control / Residual Risk]
- **Phishing-resistant MFA**: [Required for ML2+. State whether FIDO2/WebAuthn is implemented.]
- **Implemented Controls**: 
  - [Detail MFA type and conditional access policies.]
- **Gaps & Remediation**: 
  - [Identify weak MFA (e.g., SMS/Voice), legacy auth protocols, or excluded service accounts.]

---

## 5. Recover Data and System Availability

### 8. Regular Backups
*Backup data, applications, and settings regularly and store them securely.*

- **Target Maturity**: Level [X]
- **Current Maturity**: Level [X]
- **IRAP Finding Type**: [Non-Conformance / Observation / Compensating Control / Residual Risk]
- **Implemented Controls**: 
  - [Detail immutable backups, offsite/cloud replication, and automated restoration testing.]
- **Gaps & Remediation**: 
  - [Identify lack of backup isolation from the primary network or untested recovery procedures.]

---

## 6. SABSA Business Impact Mapping
*Mapping technical gaps back to business drivers.*

| Strategy | Identified Gap | SABSA Layer | Business Attribute Exposed | Resulting Business Risk |
|----------|----------------|-------------|----------------------------|-------------------------|
| [Strategy] | [Description] | [Layer] | [e.g., Confidentiality] | [e.g., Loss of agency contract] |

---

## 7. Technical Debt Register & TCO Estimates
*Financial and operational impact of identified gaps and required mitigations. Values should reflect 2026 AU heuristics and All-of-Government panel pricing.*

| Strategy | IRAP Finding Type | Required Mitigation | Estimated CapEx (One-off) | Estimated OpEx (Recurring) | Operational Friction / TCO Note |
|----------|-------------------|---------------------|---------------------------|----------------------------|---------------------------------|
| [Strategy] | [Category] | [Mitigation] | [$X] | [$Y/yr] | [e.g., Helpdesk overhead for App Control exceptions] |

---

## 8. Prioritised Remediation Roadmap (POA&M)

| Strategy | Identified Gap | Required Technical Action | Priority | NinjArchi Owner | Target Date |
|----------|----------------|---------------------------|----------|-----------------|-------------|
| [Strategy Name] | [Description of Gap] | [Action] | [Critical/High/Med] | [e.g., na.hld-review] | [Date] |

---

## 9. Appendix: Evidence Traceability Matrix
*Traceability of claims to source artifacts. If not documented, it is Not Demonstrated.*

| E8 Control | Claimed Status | Evidence Source (Doc/Diagram/Code) | Assessor Note |
|------------|----------------|------------------------------------|---------------|
| [Control] | [Status] | [Exact quote or artifact reference]| [Note] |
| Assumptions & Not Demonstrated | [Status] | [N/A] | [List any missing evidence or conservative assumptions] |

---
**Approval**
| Role | Name | Signature | Date |
|------|------|-----------|------|
| Agency CISO | | | |
| Lead Security Architect | | | |
