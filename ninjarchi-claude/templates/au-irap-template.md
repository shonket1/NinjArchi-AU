> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.au-irap`

# [PROJECT_ID] - ASD ISM / IRAP Readiness Assessment (Pre-Assessment)

## 1. Executive Summary & Overall Risk Posture

[Provide a concise executive summary of the architecture’s readiness for formal IRAP assessment. State the overall risk posture (e.g., Low / Medium / High) and clearly list the top 3–5 blocking issues or critical gaps. Mention the ISM version used for this assessment.]

**Overall Risk Posture**: [Low / Medium / High]  
**Primary Blocking Issues**:
- [Issue 1]
- [Issue 2]
- [Issue 3]

## 2. Assessment Scope & Target Level

**Target Classification**: [OFFICIAL: Sensitive / PROTECTED]  
**Data Sensitivity & Classification Drivers**: [Brief description of the data types and classification drivers]  
**Assessment Type**: Internal Pre-Assessment / Gap Analysis (supports formal IRAP engagement with a registered assessor)  
**ISM Version Used**: June 2026 (or state the specific version assessed against)

## 3. Architecture Boundary, Interfaces & Data Flows

[Define the exact boundary of the system being assessed. Describe the system components, data flows, and all internal/external interfaces that cross the boundary. Reference specific diagrams or sections from project artifacts (e.g., `NRC-{PID}-DIAG-02`). Clearly note data classification on key flows.]

**System Boundary Summary**:  
[One-paragraph description]

**Key Interfaces Crossing the Boundary**:
| Interface | Type | Data Classification | Direction | Notes |
| :--- | :--- | :--- | :--- | :--- |
| [e.g., Public API Gateway] | API | OFFICIAL / PROTECTED | Inbound | [Details] |
| [e.g., Internal Service Mesh] | Internal | PROTECTED | Both | [Details] |

## 4. Shared Responsibility Model (Critical for Cloud)

[For cloud-hosted environments, explicitly document the division of responsibilities between the Agency/Consumer and the Cloud Service Provider (CSP) for each major control area. This section is mandatory for any cloud-related assessment.]

| Control Area / ISM Principle | Primary Responsibility | Details & Evidence | CSP (e.g. AWS) Inheritance | 
| :--- | :--- | :--- | :--- |
| Cryptography (Data at Rest) | Agency | [Implementation details + file reference] | KMS / Encryption at rest service |
| Access Control & Identity | Agency | [Details] | IAM service + MFA capabilities |
| Network Security & Segmentation | Joint | [Details] | VPC / Security Groups + Agency configuration |
| Logging & Monitoring | Agency | [Details] | CloudTrail / CloudWatch + Agency SIEM |
| Incident Response | Agency | [Details] | CSP support services only |

## 5. ISM Control Assessment Matrix (Core IRAP Readiness)

**ISM Version Baseline**: June 2026  
**Focus**: High-priority control families and principles relevant to the target classification (PROTECTED where applicable). This is not an exhaustive assessment of every ISM control.

| ISM Control / Principle | Applicability | Status | Evidence Location | Shared Responsibility | Residual Risk | Key Findings / Gaps | Recommendations |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Cryptography (e.g., ISM-XXXX) | PROTECTED | ✅ / ⚠️ / ❌ | [e.g., NRC-2026-042-DIAG-03 Section 4.2] | Agency | Medium | [Specific gap or strength] | [Actionable remediation] |
| Access Control | PROTECTED | ✅ / ⚠️ / ❌ | [File reference] | Agency | [Low/Med/High] | [Findings] | [Recommendations] |
| Network Security & Segmentation | PROTECTED | ✅ / ⚠️ / ❌ | [File reference] | Joint | [Low/Med/High] | [Findings] | [Recommendations] |
| Logging, Monitoring & Auditing | PROTECTED | ✅ / ⚠️ / ❌ | [File reference] | Agency | [Low/Med/High] | [Findings] | [Recommendations] |
| Incident Response (RES-01 to RES-03) | PROTECTED | ✅ / ⚠️ / ❌ | [File reference] | Agency | [Low/Med/High] | [Findings] | [Recommendations] |
| System Architecture & Design | [Level] | ✅ / ⚠️ / ❌ | [File reference] | [Agency/Joint] | [Low/Med/High] | [Findings] | [Recommendations] |
| [Add additional high-priority rows as relevant to the project] | - | - | - | - | - | - | - |

**Status Legend**:  
✅ = Effectively implemented and evidenced  
⚠️ = Partially implemented or gaps identified  
❌ = Not implemented or significant gaps

## 6. Key Security Findings & Observations

[Highlight the most important security findings. Separate architectural strengths from critical vulnerabilities. Focus on issues that materially affect IRAP readiness or residual risk.]

**Architectural Strengths**:
- [Strength 1 with brief explanation]
- [Strength 2 with brief explanation]

**Critical Vulnerabilities / Gaps**:
- [Gap 1 – business and compliance impact]
- [Gap 2 – business and compliance impact]

## 7. NinjArchi Ecosystem Traceability

[Provide clear traceability links between this assessment and other NinjArchi artifacts or project files. Demonstrate how architectural decisions connect to ISM requirements.]

- **Data Classification & Flows**: Linked to `na.data-model` and `NRC-{PID}-DATA-*` files
- **Essential Eight Alignment**: Cross-referenced with `na.au-essential8` assessment
- **Architecture Decisions**: Key decisions traced from `NRC-{PID}-DIAG-*` and `NRC-{PID}-PLAT-*` files
- **Previous Assessments**: [List any relevant prior NinjArchi outputs]

## 8. PSPF Governance & Accountability Mapping

[Map key technical findings and controls to relevant Protective Security Policy Framework (PSPF) Core Requirements, particularly INFOSEC requirements. Keep this section concise and focused on governance/accountability implications.]

[1–2 paragraph summary or small table linking major findings to PSPF INFOSEC 4, 8, 9 or other relevant requirements.]

## 9. Prioritised Remediation Roadmap (POA&M)

| ID | Finding / Gap | Recommended Architectural Remediation | Priority | Target Phase | Estimated Effort | Residual Risk After Remediation |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| R-01 | [Gap description] | [Specific, actionable remediation step] | High | Sprint 3 / Release X | [Story points or weeks] | Low |
| R-02 | [Gap description] | [Specific remediation] | Medium | Sprint 4 | - | Medium |
| R-03 | [Gap description] | [Specific remediation] | Low | Backlog | - | Low |

## 10. Limitations, Assumptions & Recommendations for Formal IRAP

**Key Assumptions Made**:
- [List major assumptions, e.g., “CSP documentation reviewed was current as of [date]”, “Data classification confirmed via project files only”]

**Areas Requiring Additional Evidence or Human Verification**:
- [List items where evidence was limited or interpretation requires specialist review]

**Recommendations for Formal IRAP Engagement**:
- This document is an **internal pre-assessment and gap analysis tool** generated by NinjArchi. It is designed to accelerate readiness activities and reduce manual effort.
- It does **not** constitute a formal IRAP assessment or certification.
- A registered IRAP assessor must be engaged for any official Security Assessment Report (SAR) submitted to an Authorising Officer.

---

**Compliance Disclaimer**  
This document was generated by an AI architecture assistant as an acceleration and internal readiness tool. It does not constitute certified legal, security, architectural, or compliance advice. Regulatory frameworks (ISM, IRAP, PSPF, APRA CPS 230/234, SOCI Act, Privacy Act) evolve regularly. All outputs must be reviewed and validated by a qualified human expert (including a registered IRAP assessor where formal assessment is required) against the latest official government policy before any submission to governance boards, Authorising Officers, or regulatory bodies.

**AI-Generated Content Warning**  
AI systems can make mistakes or misinterpret regulatory nuances. Always double-check facts, control applicability, and evidence references. This output should be treated as advisory input to human decision-making, not as authoritative compliance documentation.

---

> **Generated by**: NinjArchi Documentation Pipeline  
> **Region / Framework**: Australia (DTA / ACSC / ISM)  
> **Command**: `/ninjarchi.au-irap`  
> **Document Version**: 1.0  
> **Assessment Type**: Internal Pre-Assessment / Gap Analysis (supports formal IRAP engagement)  
> **ISM Baseline**: June 2026 (or as stated in Section 2)
