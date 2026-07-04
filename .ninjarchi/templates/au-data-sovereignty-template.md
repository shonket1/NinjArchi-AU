# Data Sovereignty & Hosting Certification Framework (HCF) Audit

> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.au-data-sovereignty`
> **Frameworks**: DTA Hosting Certification Framework | PSPF | ISM

## Document Control

| Field | Value |
|-------|-------|
| **Document ID** | NRC-[PROJECT_ID]-AU-SOV-v[VERSION] |
| **Project** | [PROJECT_NAME] |
| **Highest Data Classification** | [OFFICIAL / OFFICIAL: SENSITIVE / PROTECTED / SECRET] |
| **Required HCF Certification** | [Uncertified / Assured / Strategic] |
| **Date** | [DATE] |

---

## 1. Executive Summary
[Provide an executive summary of the architecture's data sovereignty posture. Conclude whether the design meets Australian Government requirements to ensure data cannot be accessed by unauthorised foreign entities.]

**Overall Compliance Status**: [COMPLIANT / CONDITIONALLY COMPLIANT / NON-COMPLIANT]

## 2. NinjArchi Traceability & Ecosystem Linkage
| Artefact | ID / Link | Conformance Status | Notes |
|----------|-----------|--------------------|-------|
| **HLD / DLD** | [Link to na.hld-review] | [Aligned / Deviates] | [Verify architecture uses only Certified Strategic / Assured facilities] |
| **Data Model**| [Link to na.data-model] | [Aligned / Deviates] | [Verify data classifications match the HCF tier used] |
| **DevSecOps** | [Link to na.devops] | [Aligned / Deviates] | [Verify CI runners and SBOMs are hosted onshore] |
| **Cyber / Resilience**| [Link to na.cps-234] | [Aligned / Deviates] | [Verify cloud provider risk fits within CPS 230/234 profile] |

## 3. Infrastructure & Hosting Assessment (February 2026 HCF Reforms)
*All cloud infrastructure hosting OFFICIAL:SENSITIVE or above must use DTA-certified Assured or Strategic providers.*

| Component / Layer | Cloud Provider | Data Center Region | HCF Certification Status | Risk Level |
|-------------------|----------------|--------------------|--------------------------|------------|
| Core Database | [e.g., AWS] | [e.g., ap-southeast-2] | [Strategic/Assured/None] | Low/Med/High |
| Compute/API | | | | |
| Object Storage | | | | |
| CDN / WAF | | | | |

---

## 4. Data Flow & Cross-Border Analysis
*Analyze the architecture for intentional and hidden cross-border data flows.*

### 4.1 Primary Data Flows
- **Data at Rest**: Is 100% of the primary data stored onshore? [Yes/No - Provide evidence]
- **Data in Transit**: Are encryption keys held in Australia? Are transit pathways routed onshore where possible? [Yes/No - Provide evidence]

### 4.2 Secondary Data Flows (Hidden Offshore Risks)
| Flow Type | Vendor | Hosted Location | Extraterritorial Risk | Mitigation |
|-----------|--------|-----------------|-----------------------|------------|
| Telemetry & Logging | [e.g., Datadog] | [e.g., US East] | Exposure of PII in logs | Masking applied onshore |
| Identity & Auth | [e.g., Auth0] | [e.g., Global] | Exposure of user metadata | Local AU tenant enforced |
| Support Access | [e.g., Tier 3 Support] | [e.g., India/US] | Follow-the-sun access | "No Standing Access" / VDI only |

---

## 5. Supply Chain & Extraterritorial Control
*Evaluate foreign ownership and control risks (e.g., US CLOUD Act, Chinese National Intelligence Law).*

### 5.1 Vendor Ownership Risk
- **Prime Vendor**: [Vendor Name] - [Headquarters Location]
- **Sub-processors**: List material sub-processors and their jurisdictions.
- **Risk Assessment**: Does the vendor's corporate structure subject them to foreign laws that compel data handover without Australian judicial oversight?

### 5.2 Mitigation of Extraterritorial Reach
- **Encryption Strategies**: [e.g., Bring Your Own Key (BYOK), External Key Management (EKM) ensuring the cloud provider cannot access plain text data.]
- **Contractual Controls**: [e.g., Notification obligations if issued a foreign subpoena. Supremacy of Australian law.]

## 6. Support & Operational Access Sovereignty
- **Offshore Support Risk**: [Are offshore personnel utilized for Tier 2/3 support? Does this follow-the-sun model expose data?]
- **Access Controls**: [e.g., Mandated 'No Standing Access'. Just-in-Time (JIT) access granted only to AU-cleared personnel via PAM session recording.]

## 7. TCO & Operational Friction Estimates
- **HCF Strategic Infrastructure Uplift**: [e.g., +20% OpEx vs commercial regions]
- **Sovereign Encryption (BYOK/EKM)**: [e.g., +$120k one-time implementation + ongoing HSM licensing]
- **Operational Support Limits**: [e.g., Delay in 24/7 support resolution due to AU-only cleared personnel requirement]

---

## 8. Mitigation & Action Plan
*For any NON-COMPLIANT or at-risk findings above, detail the required architectural or commercial changes.*

| Finding | Required Architecture Change | Owner | Status |
|---------|------------------------------|-------|--------|
| Telemetry flowing to US | Shift logging pipeline to AU-hosted SIEM | Lead Architect | Open |
| [Finding] | [Action] | [Owner] | Open |

---
## 9. Board / Agency Attestation & Residual Risk
**Recommended Attestation Statement**:
> "Management asserts that the architecture for [System Name] operates within an HCF [Strategic/Assured] environment, with sufficient controls in place to mitigate the risk of unauthorized foreign extraterritorial access to Australian Government data."

**Residual Risk Summary**:
- [List any material sovereignty risks, e.g., "Reliance on US-based identity provider entails residual extraterritorial risk that cannot be eliminated."]

**Sign-off**
| Role | Name | Signature | Date |
|------|------|-----------|------|
| Principal Sovereign Architect| | | |
| Agency CISO / Security Advisor | | | |
