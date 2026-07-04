> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.au-cdr`

# [PROJECT_ID] - Consumer Data Right (CDR) Assessment

## 1. Executive Summary & Overall Compliance Rating

**Role Assessed**: [Data Holder / Accredited Data Recipient / Both]  
**Overall Compliance Rating**: **Red** / **Amber** / **Green**  
**Critical Blocking Issues**: [Number and brief description]

**Key Findings Summary**:
[2–4 sentence summary of the system’s readiness for CDR accreditation and major gaps.]

## 2. NinjArchi Ecosystem Traceability

This assessment has been developed with explicit reference to the following NinjArchi artifacts:

- **Privacy & Data Governance**: [`na.pia`], [`na.data-mesh-contract`]
- **Security & InfoSec**: [`na.au-irap`]

[Add any additional relevant linkages identified during the assessment.]

## 3. Consent & Data Flow Diagram

```mermaid
sequenceDiagram
    participant Consumer
    participant ADR as Accredited Data Recipient
    participant DH as Data Holder
    participant Auth as Authorisation Server

    Consumer->>ADR: 1. Initiate data request / action
    ADR->>Auth: 2. Pushed Authorisation Request (PAR)
    Auth->>Consumer: 3. Consent screen (scope, purpose, duration)
    Consumer->>Auth: 4. Approve consent
    Auth->>ADR: 5. Authorisation code + ID Token (JARM)
    ADR->>DH: 6. Token exchange (mTLS)
    DH->>ADR: 7. Access token issued
    ADR->>DH: 8. API request (with access token)
    DH->>ADR: 9. Return CDR data
```

**Diagram Notes**:
[Explain any assumptions or simplifications made in the diagram.]

## 4. FAPI & Action Initiation Assessment

| Requirement                        | Current Implementation                  | Status     | Gap / Risk                              | Remediation Action                          | Priority |
|------------------------------------|-----------------------------------------|------------|-----------------------------------------|---------------------------------------------|----------|
| mTLS (Mutual TLS)                  | [Description]                           | ✅ / ⚠️ / ❌ | [Gap]                                   | [Recommended action]                        | High     |
| Pushed Authorisation Requests (PAR)| [Description]                           | ✅ / ⚠️ / ❌ | [Gap]                                   | [Recommended action]                        | High     |
| JARM (JWT Secured Authorisation Response Mode) | [Description]                  | ✅ / ⚠️ / ❌ | [Gap]                                   | [Recommended action]                        | High     |
| Action Initiation (Write Access) 2026 Readiness | [Description]                  | ✅ / ⚠️ / ❌ | [Gap]                                   | [Recommended action]                        | Medium   |
| CDS Data Portability               | [Description]                           | ✅ / ⚠️ / ❌ | [Gap]                                   | [Recommended action]                        | Medium   |

**Overall FAPI Maturity**: [Initial / Developing / Mature]

## 5. Privacy Safeguards Traceability (13 Privacy Safeguards)

| Privacy Safeguard | Requirement Summary                     | Current Controls                        | Status     | Gap / Risk                              | Evidence Location          |
|-------------------|-----------------------------------------|-----------------------------------------|------------|-----------------------------------------|----------------------------|
| PS 1              | Open and transparent management         | [Controls]                              | ✅ / ⚠️ / ❌ | [Gap]                                   | [File reference]           |
| PS 2              | Anonymity and pseudonymity              | [Controls]                              | ✅ / ⚠️ / ❌ | [Gap]                                   | [File reference]           |
| PS 3              | Collection of solicited personal information | [Controls]                         | ✅ / ⚠️ / ❌ | [Gap]                                   | [File reference]           |
| PS 4–13           | [Continue mapping for all 13]           | [Controls]                              | ✅ / ⚠️ / ❌ | [Gap]                                   | [File reference]           |

**ADM Transparency (Proposed Dec 2026 Rules)**:
[Assessment of readiness for automated decision-making transparency requirements under CDR.]

## 6. Accreditation Readiness Checklist

| Area                              | Status     | Comments / Evidence                              |
|-----------------------------------|------------|--------------------------------------------------|
| Information Security (aligned with ISM) | ✅ / ⚠️ / ❌ | [Details]                                        |
| FAPI 1.0 Advanced Implementation  | ✅ / ⚠️ / ❌ | [Details]                                        |
| Consent Management & Withdrawal   | ✅ / ⚠️ / ❌ | [Details]                                        |
| Data Quality & Integrity          | ✅ / ⚠️ / ❌ | [Details]                                        |
| Privacy Safeguards Implementation | ✅ / ⚠️ / ❌ | [Details]                                        |
| Incident Response & Notification  | ✅ / ⚠️ / ❌ | [Details]                                        |
| Consumer Redress & Complaints     | ✅ / ⚠️ / ❌ | [Details]                                        |
| Record Keeping & Auditability     | ✅ / ⚠️ / ❌ | [Details]                                        |
| Action Initiation (2026) Readiness| ✅ / ⚠️ / ❌ | [Details]                                        |

**Overall Accreditation Readiness**: [Ready / Ready with Conditions / Not Ready]

## 7. Board / Accountable Authority Summary

**Summary for Executive Sign-off**:
[Provide a concise, evidence-based summary suitable for Board or Accountable Authority review, highlighting key risks, required investments, and recommended next steps toward CDR accreditation.]

**Recommended Next Steps**:
1. [Action]
2. [Action]
3. [Action]

---

**Compliance Disclaimer**  
This document was generated by an AI architecture assistant as an internal assessment and gap analysis tool. It does not constitute certified legal, security, or architectural advice. The Consumer Data Right regime, FAPI requirements, and Privacy Safeguards evolve over time. All outputs must be reviewed and validated by a qualified human expert before being used to support any accreditation application or regulatory submission.

**AI-Generated Content Warning**  
AI systems can make mistakes or misinterpret regulatory requirements. Always verify current CDR rules, FAPI implementation details, and Privacy Safeguard obligations against official sources before proceeding.

---

> **Generated by**: NinjArchi Documentation Pipeline  
> **Region / Framework**: Australia (Consumer Data Right – CDR / Open Banking)  
> **Command**: `/ninjarchi.au-cdr`  
> **Document Version**: [VERSION]  
> **Assessment Type**: Internal CDR & Open Banking Compliance Assessment
