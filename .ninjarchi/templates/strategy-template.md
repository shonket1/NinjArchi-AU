# Enterprise Architecture Strategy

> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.strategy`
> **Frameworks**: TOGAF ADM (Phase A) | NSW Treasury TPG24-29 | DTA DSS v2.0 | NSW DAF

## 1. Board / Accountable Authority Summary
**Project**: [Project Name]
> "As the Chief Enterprise Architect, I endorse this Enterprise Architecture Strategy. It bridges the business intent from the Strategic Business Case to technical reality, fully aligning with the DTA Digital Service Standard v2.0, Commonwealth Net Zero mandates, and APRA CPS 230 resilience requirements. [Insert specific sign-off recommendation for the Gateway Review / DRF funding gate.]"

---

## 2. Executive Summary & Strategic Intent
[Executive summary of the architectural strategy. State the core business driver and the high-level technical transformation required. This must read like a brief to the Secretary or Accountable Authority.]

---

## 3. NinjArchi Traceability & Ecosystem Linkage
| Artefact | ID / Link | Conformance Status | Notes |
|----------|-----------|--------------------|-------|
| **Business Case** | [Link to na.sbc] | [Aligned / Deviates] | [Strategy is financially and strategically anchored] |
| **Sovereignty** | [Link to na.au-data-sovereignty]| [Aligned / Deviates] | [HCF constraints acknowledged] |
| **Risk** | [Link to na.risk] | [Aligned / Deviates] | [Strategic risks actively mitigated] |
| **Procurement** | [Link to na.buyict] | [Aligned / Deviates] | [Procurement strategy aligns with DTA panels] |

---

## 4. Architecture Vision (TOGAF Phase A)
### 4.1 Current State (As-Is)
[Description of the legacy state. Explicitly call out technical debt, end-of-life risks, and lack of compliance (e.g., non-sovereign data hosting, poor resilience).]

### 4.2 Target State (To-Be)
[Description of the target state. Explicitly map this state to the business drivers from the SBC. Emphasize scalability, security-by-design, and sovereign compliance.]

---

## 5. Strategic Pillars
*The non-negotiable foundations guiding all downstream design decisions.*

1. **Sovereign-First Cloud & Data Residency**: [All data must reside in HCF Strategic Certified regions (ap-southeast-2/4) with IRAP PROTECTED cryptographic controls.]
2. **Digital Inclusion & Accessibility by Default**: [All public-facing interfaces must meet WCAG 2.2 AA accessibility standards per the Digital Experience Policy.]
3. **Resilience-by-Design (CPS 230)**: [Architecture must withstand severe but plausible disruption scenarios with RTO/RPOs mapped to business criticality.]
4. **Net Zero & Sustainable Architecture**: [Mandatory tracking of Scope 1-3 Cloud Carbon Footprint (kgCO₂e) aligned with the Commonwealth Net Zero Procurement Roadmap.]
5. **Ethical & Explainable AI Governance**: [Any ADM must comply with AIAF transparency rules and APP 1 explainability requirements.]

---

## 6. Capability Gap Analysis (EBDAT Mapping)
*The specific Enterprise, Business, Data, Application, and Technology capabilities required.*

| Architecture Domain | Required Capability | Current State | Target State | Success Metric |
|---------------------|---------------------|---------------|--------------|----------------|
| **Enterprise/Business**| [e.g., Automated Citizen Onboarding] | [Manual/Paper] | [100% Digital via ServiceNSW] | [80% reduction in processing time] |
| **Data** | [e.g., Sovereign Data Lake] | [On-prem NAS] | [AWS S3 (Sydney) with KMS] | [Zero data residency breaches] |
| **Application** | [e.g., API Gateway] | [Point-to-point] | [Apigee / AWS API GW] | [>99.99% availability] |
| **Technology** | [e.g., Auto-scaling Compute] | [Fixed VMs] | [Serverless / Kubernetes] | [Dynamic scaling within 60s] |

---

## 7. Target Governance & Delivery Operating Model
*How this strategy will be executed and governed.*

- **Delivery Methodology**: [e.g., Agile Delivery mapped to DTA DSS Alpha/Beta/Live phases]
- **Governance Gates**: [e.g., NSW Digital Assurance Framework (DAF) Gates 1-3, Architecture Review Board (ARB) monthly cadence]
- **Funding & Procurement**: [e.g., Tranche-based DRF funding aligned to BuyICT Digital Marketplace panels]

---

## 8. Strategic Risk & Dependency Heatmap
*Visualizing the biggest strategic blockers to this vision.*

| Dependency / Risk | Impact if Failed | Likelihood | Mitigation Strategy | Target Artifact |
|-------------------|------------------|------------|---------------------|-----------------|
| **[e.g., IRAP Assessment Delay]** | **High** (Blocks Go-Live) | **Possible** | [Engage assessor in Alpha phase] | `na.au-irap` |
| **[e.g., DRF Funding Rejected]** | **Critical** (Project Cancelled)| **Unlikely** | [Strict mapping to NSW DAF Tier] | `na.sbc` |

---

## 9. High-Level 3-Year Roadmap (with TCO/ROI Bands)

| Year | Core Objective | DTA Phase | Estimated TCO Band | Target ROI / Benefit |
|------|----------------|-----------|--------------------|----------------------|
| **Y1** | Validate Architecture & Deliver MVP | Discovery / Alpha / Beta | [$Xm - $Ym] | [Risk reduction, initial user adoption] |
| **Y2** | Scale to Live & Migrate Legacy | Live | [$Xm - $Ym] | [Retirement of legacy technical debt] |
| **Y3** | Optimization & FinOps Maturation | Continuous Improvement | [$Xm - $Ym] | [15% reduction in OpEx via auto-scaling] |

---
**Approval**
*This strategy has been developed in alignment with the TOGAF Architecture Development Method (Phase A: Architecture Vision).*
