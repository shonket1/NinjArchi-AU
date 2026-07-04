# High-Level Design (HLD) ARB Review

> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.hld-review`
> **Frameworks**: TOGAF | SABSA | AGA 2025/2026 | ISM March 2026

## Document Control

| Field | Value |
|-------|-------|
| **Review ID** | NRC-[PROJECT_ID]-HLD-REVIEW-v[VERSION] |
| **Review Date** | [DATE] |
| **Lead Reviewer** | NinjArchi AI (Principal Enterprise Architect) |
| **Overall Status** | [🟢 APPROVED / 🟡 APPROVED WITH CONDITIONS / 🔴 REJECTED] |

---

## 1. Executive Summary & ARB Verdict
**Verdict**: **[🟢 APPROVED / 🟡 APPROVED WITH CONDITIONS / 🔴 REJECTED]**
[Provide a concise, 3-4 sentence ARB summary highlighting the core strengths, critical vulnerabilities, and the primary reason for the given status.]

## 2. NinjArchi Traceability Matrix
| Artefact | ID / Link | Alignment Status | Notes & Deviations |
|----------|-----------|------------------|--------------------|
| **SBC** | [Link to na.sbc] | [Aligned / Deviates] | [Does it fulfil business intent without gold-plating?] |
| **ADRs** | [Link to na.adr] | [Aligned / Deviates] | [Does it respect approved tech choices?] |
| **IRAP/Essential8** | [Link to na.au-irap]| [Aligned / Deviates] | [Does it meet cyber mandates?] |

## 3. AGA, ISM & Regulatory Compliance
- **AGA / Digital Marketplace**: [Reuse mandates and common platform alignment]
- **ISM (March 2026) / PSPF**: [Cryptography, access control implications]
- **Sovereignty & HCF**: [HCF certified provider status, data egress risks]

## 4. Well-Architected Pillar Assessment

| Pillar (AU Context) | Status | Key Observations & Evidence | Mitigation Requirement |
|---------------------|--------|-----------------------------|------------------------|
| **Scalability & Performance** | [🟢/🟡/🔴] | [Assess throughput, bottlenecks] | [Required fix] |
| **Resilience & Reliability** | [🟢/🟡/🔴] | [Identify SPOFs, BCP gaps] | [Required fix] |
| **Security (Zero Trust/ISM)** | [🟢/🟡/🔴] | [Assess FIDO2, Crypto, Sovereignty] | [Required fix] |
| **Integration & Interoperability** | [🟢/🟡/🔴] | [Assess API decoupling] | [Required fix] |
| **Sustainability (Carbon)** | [🟢/🟡/🔴] | [Assess Scope 1-3 alignment] | [Required fix] |

## 5. SABSA Business Risk Register
| Security Gap | SABSA Attribute Exposed | Monetised Business Impact | Proposed Fix |
|--------------|-------------------------|---------------------------|--------------|
| [Gap] | [e.g., Confidentiality] | [e.g., $1.2M NDB risk] | [Vendor-aware fix] |

## 6. TCO Impact Summary
| Cost Category | Identified Risk / Trap | Estimated Impact | Mitigation |
|---------------|------------------------|------------------|------------|
| **CapEx** | [e.g., Avoidable custom build] | [e.g., +30% premium] | [Use Digital Marketplace] |
| **OpEx** | [e.g., SIEM data ingestion] | [e.g., $4/GB extra] | [Filter logs at edge] |
| **Exit Cost** | [e.g., Vendor lock-in] | [e.g., $100k egress] | [Use open standards] |

## 7. Prioritised Remediation Roadmap (POA&M)
| ID | Mandatory Fix Description | Target Phase | Status |
|----|---------------------------|--------------|--------|
| 1 | [Specific, measurable action required] | [Design/Build] | OPEN |
| 2 | [Specific, measurable action required] | [Design/Build] | OPEN |

---

## 8. Formal ARB Decision Block

**Conditions of Approval (Must be resolved before Detailed Design / Build)**:
- [ ] Condition 1: [Action required]

**Recommended Re-submission Date**: [Date]

**Reviewer Sign-off**:
| Role | Name | Signature | Date |
|------|------|-----------|------|
| ARB Chair | | | |
| CISO / Security | | | |
