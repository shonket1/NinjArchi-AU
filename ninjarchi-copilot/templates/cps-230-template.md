> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.cps-230`

# [PROJECT_ID] - APRA CPS 230 Operational Risk & Resilience Assessment

## 1. Executive Summary & CPS 230 Maturity Rating

**Overall CPS 230 Maturity Rating**: **Initial** / **Developing** / **Mature** / **Optimised**  
**Board Attestation Readiness**: Ready / Ready with Conditions / Not Ready

**Key Findings Summary**:
[2–4 sentence summary of the entity’s operational resilience posture and primary gaps for Board attestation.]

**Critical Blocking Issues**: [Number and brief description]

## 2. Critical Operations Mapping

| Critical Operation                  | Underlying Systems / Components          | Maximum Tolerable Disruption (MTD) | Current RTO     | Current RPO     | Gap / Risk                              |
|-------------------------------------|------------------------------------------|------------------------------------|-----------------|-----------------|-----------------------------------------|
| [e.g., Real-time Payments]          | [Core Banking, Payment Switch]           | [e.g., 2 hours]                    | [e.g., 4 hours] | [e.g., 1 hour]  | [Gap description]                       |
| [e.g., Customer Account Access]     | [Digital Channels, Identity Platform]    | [e.g., 4 hours]                    | [e.g., 6 hours] | [e.g., 2 hours] | [Gap description]                       |
| [e.g., Claims Processing]           | [Core System, Document Management]       | [e.g., 24 hours]                   | [e.g., 36 hours]| [e.g., 12 hours]| [Gap description]                       |

**Summary of Critical Operations**:
[Overall assessment of how well critical operations and tolerance levels have been defined and tested.]

## 3. Severe But Plausible Scenario Testing

| Scenario                    | Description                                      | Impact on Critical Operations                  | Key Mitigating Controls                              | Residual Risk |
|-----------------------------|--------------------------------------------------|------------------------------------------------|------------------------------------------------------|---------------|
| **Cyber Attack**            | [e.g., Ransomware impacting primary data centre] | [Impact description]                           | [e.g., Immutable backups, air-gapped DR, segmentation] | High/Med/Low  |
| **Third-Party / Cloud Failure** | [e.g., Major cloud region outage]            | [Impact description]                           | [e.g., Multi-region active-active, failover capability] | High/Med/Low  |
| **Supply Chain / Vendor Failure** | [e.g., Core service provider outage]         | [Impact description]                           | [e.g., Contractual step-in rights, alternative providers] | High/Med/Low  |
| **Operational / People Failure** | [e.g., Loss of key operational capability]   | [Impact description]                           | [e.g., Documented runbooks, cross-training]          | High/Med/Low  |

**Overall Scenario Testing Maturity**: Strong / Moderate / Weak

## 4. Material Service Provider Management

| Vendor / Service Provider | Service Provided                  | Material Risk Rating | Contractual CPS 230 Alignment | Fourth-Party Risk Assessed | Step-in / Exit Strategy | Status |
|---------------------------|-----------------------------------|----------------------|-------------------------------|----------------------------|-------------------------|--------|
| [e.g., AWS / Major Cloud] | Infrastructure & Hosting          | High / Med / Low     | Yes / Partial / No            | Yes / Partial / No         | Yes / Partial / No      | ✅ / ⚠️ / ❌ |
| [e.g., Core Banking Vendor] | Core Processing                 | High / Med / Low     | Yes / Partial / No            | Yes / Partial / No         | Yes / Partial / No      | ✅ / ⚠️ / ❌ |
| [e.g., Payment Processor] | Payment Switching                 | High / Med / Low     | Yes / Partial / No            | Yes / Partial / No         | Yes / Partial / No      | ✅ / ⚠️ / ❌ |

**Key Observations on Material Providers**:
[Summary of concentration risk, fourth-party exposure, and contractual gaps.]

## 5. Control Assessment (CPS 230 / CPS 234 Alignment)

| Control Domain (NIST RMF aligned) | Key APRA CPS 230 / 234 Expectation              | Status     | Findings / Gaps                              | Mitigating Controls / Actions |
|-----------------------------------|--------------------------------------------------|------------|----------------------------------------------|-------------------------------|
| **Identify**                      | Identification of critical operations & risks    | ✅ / ⚠️ / ❌ | [Findings]                                   | [Actions]                     |
| **Protect**                       | Controls to protect critical operations          | ✅ / ⚠️ / ❌ | [Findings]                                   | [Actions]                     |
| **Detect**                        | Detection of disruptions and incidents           | ✅ / ⚠️ / ❌ | [Findings]                                   | [Actions]                     |
| **Respond**                       | Incident response and communication              | ✅ / ⚠️ / ❌ | [Findings]                                   | [Actions]                     |
| **Recover**                       | Recovery capabilities and testing                | ✅ / ⚠️ / ❌ | [Findings]                                   | [Actions]                     |

## 6. Board Attestation Readiness

**Readiness for Formal Board Attestation**:
[Clear statement on whether the entity is ready for Board attestation under CPS 230, and what remains outstanding.]

**CPS 230 vs CPS 234 Alignment Summary**:
[High-level view of how operational resilience (CPS 230) and information security (CPS 234) controls are integrated.]

**Key Recommendations for the Board**:
[Concise recommendations for Board consideration.]

## 7. Prioritised Remediation Roadmap (POA&M)

| ID   | Finding / Gap                              | Recommended Architectural / Operational Remediation | Priority | Target Phase |
|------|--------------------------------------------|-----------------------------------------------------|----------|--------------|
| R-01 | [Gap description]                          | [Specific remediation]                              | High     | [Phase]      |
| R-02 | [Gap description]                          | [Specific remediation]                              | Medium   | [Phase]      |

---

**Compliance Disclaimer**  
This document was generated by an AI architecture assistant as an internal assessment and preparation tool. It does not constitute certified legal, regulatory, or architectural advice. APRA CPS 230, CPS 234, and related prudential standards evolve over time. All outputs must be reviewed and validated by qualified risk, compliance, and operational resilience professionals before submission to the Board or APRA.

**AI-Generated Content Warning**  
AI systems can make mistakes or misinterpret prudential requirements. Always verify findings against the latest APRA guidance and consult appropriate subject matter experts before using this output to support Board attestation or regulatory engagement.

---

> **Generated by**: NinjArchi Documentation Pipeline  
> **Region / Framework**: Australia (APRA CPS 230 Operational Risk Management / CPS 234)  
> **Command**: `/ninjarchi.cps-230`  
> **Document Version**: [VERSION]  
> **Assessment Type**: Internal APRA CPS 230 Operational Risk & Resilience Assessment
