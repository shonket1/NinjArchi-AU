> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.soci`

# [PROJECT_ID] - Security of Critical Infrastructure (SOCI) Act Compliance Assessment

## 1. Executive Summary & Overall Compliance Rating
[Provide a concise summary of whether the asset qualifies as Critical Infrastructure, the current state of PSO and CIRMP readiness, and the most significant gaps. Include an overall compliance rating.]

**Critical Infrastructure Asset Determination**: [Yes / Likely / No / Requires Further Analysis]  
**Overall Compliance Rating**: **Red** / **Amber** / **Green**  
**Key Risk Areas**: [List the top 2–3 material gaps]

## 2. NinjArchi Ecosystem Traceability
This assessment has been developed with explicit reference to the following NinjArchi artifacts:

- **Cyber Security & Resilience**: [`na.au-irap`], [`na.au-essential8`]
- **Data Sovereignty & Cross-Border**: [`na.au-data-sovereignty`]
- **Operational Risk & Resilience**: [`na.cps-230`], [`na.risk`]

[Add any other relevant linkages or dependencies identified during the assessment.]

## 3. CIRMP Compliance Assessment & Gap Register

| CIRMP Pillar              | Key Architectural Controls                  | SOCI Compliance Status | Material Gaps Identified                          | Remediation Priority | Recommended Actions |
|---------------------------|---------------------------------------------|------------------------|---------------------------------------------------|----------------------|---------------------|
| **Cyber Security**        | [Summary of controls from `na.au-irap` / `na.au-essential8`] | ✅ / ⚠️ / ❌          | [Specific gaps]                                   | High / Medium / Low  | [Actionable steps]  |
| **Physical Security & Natural Hazards** | [Controls identified]              | ✅ / ⚠️ / ❌          | [Specific gaps]                                   | High / Medium / Low  | [Actionable steps]  |
| **Personnel Security**    | [Controls identified]                       | ✅ / ⚠️ / ❌          | [Specific gaps]                                   | High / Medium / Low  | [Actionable steps]  |
| **Supply Chain Security** | [Controls identified, including `na.au-data-sovereignty`] | ✅ / ⚠️ / ❌          | [Specific gaps, especially cross-border]          | High / Medium / Low  | [Actionable steps]  |

**Overall CIRMP Maturity**: [Initial / Developing / Mature / Optimised]  
**Critical Gaps Summary**: [Highlight the most significant gaps that prevent full CIRMP compliance]

## 4. ASD 12-Hour Cyber Incident Reporting Readiness

**Assessment of Current Capability**:
[Evaluate whether the architecture’s logging, SIEM, detection rules, SOC processes, and escalation pathways can realistically support the mandatory 12-hour reporting obligation to ASD for relevant cyber security incidents.]

**Key Requirements Evaluated**:
- Real-time or near-real-time detection capability
- Defined incident classification and escalation procedures
- Automated or rapid manual reporting pathways to ASD
- Evidence preservation and chain-of-custody readiness

**Current Readiness Level**: [Strong / Moderate / Weak / Not Assessed]  
**Critical Gaps**: [List specific gaps that would prevent meeting the 12-hour obligation]  
**Recommended Improvements**: [Specific technical and process recommendations]

## 5. Positive Security Obligations (PSO) & Governance

**Governance & Accountability**:
[Assessment of whether clear accountability exists at the Responsible Entity level for SOCI obligations.]

**Risk Management Program**:
[Evaluation of whether a formal CIRMP exists or is being developed, and its alignment with the four pillars.]

**Key Governance Gaps**: [List any material gaps in governance or accountability]

## 6. Board / Accountable Authority Summary

This section is designed to support the Responsible Entity’s annual CIRMP attestation and Board reporting obligations.

**Summary for Accountable Authority**:
[Provide a concise, evidence-based summary suitable for inclusion in Board papers or formal attestation. Clearly state the current compliance posture, material risks, and recommended priority actions.]

**Recommended Attestation Position** (suggested wording for the Responsible Entity):
[Example: “Based on the current assessment, the entity has [partial / limited / no] visibility of its CIRMP obligations. Priority remediation is required in [X, Y, Z] before a positive attestation can be supported.”]

## 7. Appendix: Evidence Traceability

| Claim / Control Assessed                  | Source Artifact / NinjArchi Command          | Status                  |
|-------------------------------------------|----------------------------------------------|-------------------------|
| [e.g., Cyber security controls maturity]  | [`na.au-irap` / `NRC-XXX-IRAP-v1.0.md`]      | Verified / Assumption   |
| [e.g., Supply chain security]             | [`na.au-data-sovereignty`]                   | Verified / Assumption   |

---

**Compliance Disclaimer**  
This document was generated by an AI architecture assistant as an internal acceleration and gap analysis tool. It does not constitute certified legal, security, or architectural advice. The *Security of Critical Infrastructure Act 2018* (as amended) and associated obligations evolve over time. All outputs must be reviewed and validated by a qualified human expert before being used to support any formal CIRMP, Board attestation, or regulatory submission.

**AI-Generated Content Warning**  
AI systems can make mistakes or misinterpret regulatory nuances. Always double-check facts, asset classification, and evidence references with appropriate subject matter experts and legal counsel.

---

> **Generated by**: NinjArchi Documentation Pipeline  
> **Region / Framework**: Australia (Security of Critical Infrastructure Act 2018 as amended 2026)  
> **Command**: `/ninjarchi.au-soci`  
> **Document Version**: [VERSION]  
> **Assessment Type**: Internal SOCI Act Compliance & CIRMP Gap Analysis
