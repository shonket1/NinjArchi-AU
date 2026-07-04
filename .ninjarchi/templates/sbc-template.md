# Strategic Business Case (SBC)

> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.sbc`
> **Framework**: NSW Treasury Business Case Guidelines (TPG24-29) | Benefits Management Guide (TPG24-31) | Evaluation Guidelines (TPG22-22)

## Document Control

| Field | Value |
|-------|-------|
| **Document ID** | NRC-[PROJECT_ID]-SBC-v[VERSION] |
| **Document Type** | Strategic Business Case |
| **Project** | [PROJECT_NAME] (Project [PROJECT_ID]) |
| **Classification** | [PUBLIC / OFFICIAL / SENSITIVE / PROTECTED] |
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
| [VERSION] | [DATE] | NinjArchi AI | Initial creation from `/ninjarchi.sbc` command | [PENDING] | [PENDING] |

---

## 1. Executive Summary & Strategic Fit

**Project Name**: [PROJECT_NAME]

**Estimated Risk Tier**: [Tier 1 / 2 / 3 / 4] (per NSW Treasury TPG24-29)

**Proposal Type**: [Capital / Recurrent / Digital]

**Total Investment Required**: $[X]M AUD over [Y] years

- Capital: $[X]M
- Operational (3 years): $[X]M

**Expected Benefits**: $[X]M over [Y] years

**Return on Investment**:

- NPV: $[X]M (discounted at 7%)
- Benefit-Cost Ratio (BCR): [X]
- Payback Period: [X] months

**Strategic Alignment**: [How this aligns with NSW Government outcomes, Premier's Priorities, and wellbeing themes]

**Recommended Option**: Option [X]: [Name]

**Go/No-Go Recommendation**: **PROCEED** | **DO NOT PROCEED** | **DEFER**

**Next Steps if Approved**:

1. Secure funding approval: [Date]
2. Define detailed requirements: `/ninjarchi.requirements`
3. Develop Full Business Case if Tier 1-2: [Date]

---

## 2. Case for Change

### 2.1 Problem Statement

**Current Situation**: [Describe what's happening now — outcome-focused, not tied to a specific solution]

**Specific Pain Points** (from Stakeholder Analysis):

| Stakeholder | Driver ID | Pain Point | Impact | Intensity |
|-------------|-----------|------------|--------|-----------|
| [Sponsor] | D-001 | [Pain point] | [Quantified impact] | CRITICAL |
| [Users] | D-002 | [Pain point] | [Quantified impact] | HIGH |

**Consequences of Inaction**:

- [Consequence 1 with quantified impact]
- [Consequence 2 with timeline/urgency]

### 2.2 Strategic Context

**Alignment to NSW Outcomes**:

- [NSW State Outcome 1]: [How this project supports it]
- [Agency Strategic Plan]: [How this delivers it]
- [Premier's Priority]: [Which priority this addresses]

**Link to Stakeholder Analysis**: `NRC-{PROJECT_ID}-STKE-v*.md`

### 2.3 Objectives (SMART)

1. [Specific, Measurable, Achievable, Relevant, Timely objective 1]
2. [SMART objective 2]
3. [SMART objective 3]

### 2.4 Scope

**In Scope**: [Components included]

**Out of Scope**: [Components deferred]

**Dependencies**: [Internal, external, technical]

### 2.5 Why Now?

**Urgency Factors**: [Compliance deadlines, contract expiry, opportunity cost]

---

## 3. Options Analysis

### Option 1: Base Case (Do Nothing / Business-as-Usual)

**Description**: Continue with current systems and processes.

**Costs** (3-year): $[X]M AUD (continued high running costs)

**Benefits**: $0 (no improvement)

| Assessment | Rating |
|---|---|
| Stakeholder Goals Met | 0% |
| Risk Level | Escalating |
| Recommendation | **Reject** — costs and risks escalate |

### Option 2: Minimum Viable / Non-Build

**Description**: [Minimal approach — process change, configuration, or low-cost intervention]

**Costs** (3-year): $[X]M AUD | **Benefits** (3-year): $[X]M AUD

| Benefit ID | Description | Stakeholder Goal | Year 1 | Year 2 | Year 3 | Total |
|---|---|---|---|---|---|---|
| B-001 | [Benefit] | [Goal] | $[X] | $[X] | $[X] | $[X]M |

**Stakeholder Goals Met**: [X]% | **Recommendation**: [Accept/Reject with rationale]

### Option 3: Preferred / Comprehensive Option (RECOMMENDED)

**Description**: [Balanced solution delivering maximum public value]

**Costs** (3-year):

| Item | Year 1 | Year 2 | Year 3 | Total |
|------|--------|--------|--------|-------|
| Capital | $[X]M | $[X]M | $0 | $[X]M |
| Operational | $[X]M | $[X]M | $[X]M | $[X]M |
| **Total TCO** | **$[X]M** | **$[X]M** | **$[X]M** | **$[X]M** |

**Benefits** (3-year):

| Benefit ID | Description | Stakeholder Goal | Type | Year 1 | Year 2 | Year 3 | Total |
|---|---|---|---|---|---|---|---|
| B-001 | [Benefit 1] | [Goal] | FINANCIAL | $[X] | $[X] | $[X] | $[X]M |
| B-002 | [Benefit 2] | [Goal] | OPERATIONAL | $[X] | $[X] | $[X] | $[X]M |
| B-003 | [Benefit 3] | [Goal] | SOCIAL | $[X] | $[X] | $[X] | $[X]M |

**Cost-Benefit Analysis** (NSW Treasury 7% discount rate):

| Year | Costs | Benefits | Net Cashflow | Discount Factor (7%) | Present Value |
|------|-------|----------|--------------|---------------------|---------------|
| 0 | $[X]M | $0 | -$[X]M | 1.000 | -$[X]M |
| 1 | $[X]M | $[X]M | $[X]M | 0.935 | $[X]M |
| 2 | $[X]M | $[X]M | $[X]M | 0.873 | $[X]M |
| 3 | $[X]M | $[X]M | $[X]M | 0.816 | $[X]M |
| **Total** | **$[X]M** | **$[X]M** | **$[X]M** | | **$[X]M (NPV)** |

**BCR**: [X] | **ROI**: [X]% | **Payback**: [X] months

**Stakeholder Goals Met**: [X]% | **Recommendation**: **Accept**

### Option 4: Alternative Viable Option

**Description**: [Alternative technical approach or commercial model]

**Costs** (3-year): $[X]M AUD | **Benefits** (3-year): $[X]M AUD

| Benefit ID | Description | Stakeholder Goal | Year 1 | Year 2 | Year 3 | Total |
|---|---|---|---|---|---|---|
| B-001 | [Benefit] | [Goal] | $[X] | $[X] | $[X] | $[X]M |

**Stakeholder Goals Met**: [X]% | **Recommendation**: [Accept/Reject with rationale]

---

## 4. Logic Models (Theory of Change per Shortlisted Option)

*Mandatory per TPG24-29 (May 2025): A separate Logic Model must be provided for each shortlisted option.*

### 4.1 Logic Model: Option 2 (Non-Build)
| Inputs | Activities | Outputs | Short-term Outcomes | Medium-term | Long-term & Benefits |
|--------|------------|---------|---------------------|-------------|----------------------|
| [Inputs]| [Actions] | [Deliverables]| [0-12m] | [1-3y] | [3-5y+ / Welfare] |

### 4.2 Logic Model: Option 3 (Preferred)
| Inputs | Activities | Outputs | Short-term Outcomes | Medium-term | Long-term & Benefits |
|--------|------------|---------|---------------------|-------------|----------------------|
| [Inputs]| [Actions] | [Deliverables]| [0-12m] | [1-3y] | [3-5y+ / Welfare] |

### 4.3 Logic Model: Option 4 (Alternative)
| Inputs | Activities | Outputs | Short-term Outcomes | Medium-term | Long-term & Benefits |
|--------|------------|---------|---------------------|-------------|----------------------|
| [Inputs]| [Actions] | [Deliverables]| [0-12m] | [1-3y] | [3-5y+ / Welfare] |

---

## 5. Strategic Policy Alignments & Impact Assessments

### 5.1 Carbon Emissions Alignment
*Quantify Scope 1–3 where material and apply NSW Carbon Emissions guidance.*
- **Assessment**: [e.g., Cloud migration reduces Scope 2 emissions by X tonnes CO2-e/yr]

### 5.2 First Nations Investment Framework
- **Assessment**: [How the proposal supports First Nations economic empowerment or service equity]

### 5.3 Gender Impact Assessment
- **Assessment**: [Equitable access and gender-neutral outcome mapping]

### 5.4 Digital & AI Assurance
- **DTA Digital Service Standard / AIAF**: [Alignment to Gateways and AI ethical principles]
- **Commonwealth National Framework**: [Cross-jurisdictional AI portability]

---

## 6. Benefits Management Plan (TPG24-31)

### Phase 1: Understand (Steps 1-2)

**Benefits Table**:

| Benefit ID | Description | Category | Type | Quantifiable? | Dis-benefit? |
|---|---|---|---|---|---|
| B-001 | [Benefit 1] | Economic | Quantitative | Yes | No |
| B-002 | [Benefit 2] | Social | Qualitative | No | No |
| B-003 | [Benefit 3] | Environmental | Quantitative | Yes | No |
| DB-001 | [Dis-benefit 1] | Economic | Quantitative | Yes | Yes |

### Phase 2: Plan (Steps 3-6)

**KPIs & Measures (Benefits Register)**:

| Benefit ID | KPI/Measure | Baseline | Target | Data Source | Frequency |
|---|---|---|---|---|---|
| B-001 | [Measure] | [Current value] | [Target value] | [System/Report] | [Monthly/Quarterly] |
| B-002 | [Measure] | [Current value] | [Target value] | [Survey/Report] | [Quarterly] |

**Governance & Ownership**:

| Role | Person | Responsibility | Reporting |
|---|---|---|---|
| Benefits Owner | [Name, Role] | Overall benefits realisation accountability | Quarterly to Steering Committee |
| Benefit Lead (B-001) | [Name] | Track and report on specific benefit | Monthly |

**Procurement Integration**: [How benefits requirements are embedded in tender evaluation criteria]

### Phase 3: Manage & Report (Steps 7-9)

**Monitoring**: [Monthly benefits tracker, dashboard, reporting cadence]

**Review Schedule**: [6-month and 12-month formal reviews post-implementation]

**Handover/Close**: [Criteria for transitioning benefits tracking to BAU operations]

---

## 7. Monitoring & Evaluation Framework (TPG22-22)

### 7.1 Process Evaluation

**Purpose**: Assess implementation efficiency and delivery quality.

| Question | Method | Data Source | Timing |
|---|---|---|---|
| Was the initiative delivered on time and budget? | Document review | PMO reports | Post-delivery |
| Were outputs delivered as planned? | Stakeholder interviews | Project team | Post-delivery |

### 7.2 Outcome Evaluation

**Purpose**: Assess if outcomes are being achieved and attributable to the initiative.

| Question | Method | Counterfactual | Timing |
|---|---|---|---|
| Are intended outcomes being achieved? | Pre-post comparison | [Control group / baseline] | 6-12 months post |
| Are there unintended outcomes? | Stakeholder survey | N/A | 12 months post |

### 7.3 Economic Evaluation (Ex-post CBA)

**Purpose**: Assess actual net social benefit and value for money after implementation.

- **Planned timing**: [12-18 months post-implementation]
- **Approach**: Compare actual costs and benefits against SBC projections
- **Resourcing**: [Internal team / independent evaluator]
- **Reporting**: Results presented to [Steering Committee / NSW Treasury]

---

## 8. Delivery Feasibility & Risk

### 8.1 Governance

**Senior Responsible Owner (SRO)**: [Name, Role]

**Steering Committee**: [Members, frequency]

**Approval Gates** (NSW Government):

| Gate | Criteria | Approving Body | Timing |
|------|----------|----------------|--------|
| Gate 0: SBC Approval | Business case approved, funding secured | Steering Committee | [Date] |
| Gate 1: Requirements Complete | Stakeholders signed off | SRO | [Date] |
| Gate 2: Go-Live Approval | UAT passed, cutover approved | Steering Committee | [Date] |
| Gate 3: Benefits Review | 6-month post-live assessment | Steering Committee | [Date] |

### 8.2 Key Risks

| Risk ID | Description | Likelihood | Impact | Score | Mitigation | Owner |
|---------|-------------|------------|--------|-------|------------|-------|
| R-001 | [Risk 1] | [H/M/L] | [H/M/L] | [Score] | [Mitigation strategy] | [Owner] |
| R-002 | [Risk 2] | [H/M/L] | [H/M/L] | [Score] | [Mitigation strategy] | [Owner] |
| R-003 | [Risk 3] | [H/M/L] | [H/M/L] | [Score] | [Mitigation strategy] | [Owner] |

### 8.3 Market Capacity & Procurement

**Market Assessment**: [Assessment of supplier availability and competition]

**Procurement Route**: [NSW Government BuyICT / AusTender / Digital Marketplace / Direct engagement]

**Contract Approach**: [Fixed-price milestones / Time & materials / Managed service]

### 8.4 Resource Requirements

| Role | FTE | Duration | Source |
|------|-----|----------|--------|
| Project Manager | 1.0 | [X] months | Internal |
| Business Analyst | 1.0 | [X] months | Internal |
| Solution Architect | 0.5 | [X] months | Internal/Vendor |

### 8.5 Delivery Approach

**Methodology**: [Agile / Waterfall / Hybrid] with stage gates

**Key Milestones**:

| Milestone | Date | Owner |
|-----------|------|-------|
| SBC Approval | [Date] | SRO |
| Requirements Complete | [Date] | BA |
| Procurement Award | [Date] | Commercial |
| Go-Live | [Date] | SRO |
| Benefits Review (6 months) | [Date] | SRO |

---

## 9. Financial Impact Statement (FIS)

### 9.1 Affordability

| Item | Value |
|------|-------|
| Total agency budget | $[X]M/year |
| This project (% of budget) | [X]% |
| Assessment | **Affordable** / **Marginal** / **Not Affordable** |

### 9.2 Funding Source

- **Source**: [NSW Treasury allocation / Agency capital budget / Digital Restart Fund]
- **Amount Available**: $[X]M
- **Approval Path**: [Agency CFO / Secretary / NSW Treasury / ERC]

---

## 10. Recommendation & Next Steps

**Recommended Option**: Option [X]: [Name]

**Investment**: $[X]M over [Y] years | **NPV**: $[X]M | **BCR**: [X]

**Go/No-Go**: **PROCEED to requirements phase**

**Immediate Actions**:

1. Funding approval: [Date]
2. Team mobilisation: [Date]
3. `/ninjarchi.requirements` — Detailed requirements: [Date]

**If Not Approved**:

1. Understand objections from approving body
2. Revise SBC to address concerns
3. Re-submit within [X] weeks

---

## Appendices

### Appendix A: Stakeholder Analysis
**Source**: `projects/[NNN-project-name]/NRC-{PROJECT_ID}-STKE-v*.md`

### Appendix B: Architecture Principles
**Source**: `projects/000-global/NRC-000-PRIN-v*.md`

### Appendix C: Risk Register
**Source**: `projects/[NNN-project-name]/NRC-{PROJECT_ID}-RISK-v*.md`

### Appendix D: Glossary

| Term | Definition |
|------|------------|
| SBC | Strategic Business Case — Initial business case with high-level estimates |
| PBC | Preliminary Business Case — Refined case after requirements (Tier 1-2) |
| FBC | Full Business Case — Final case with accurate costs before implementation |
| NPV | Net Present Value — Sum of discounted benefits minus costs |
| BCR | Benefit-Cost Ratio — Total discounted benefits / Total discounted costs |
| FIS | Financial Impact Statement — Budget and cashflow impact assessment |
| SRO | Senior Responsible Owner — Accountable for project delivery |
| TCO | Total Cost of Ownership — Capital + Operational costs over lifecycle |
| CBA | Cost-Benefit Analysis — Economic appraisal of costs vs benefits |
| TPG | Treasury Policy and Guidelines — NSW Treasury policy documents |

---

## Document Approval

| Name | Role | Signature | Date |
|------|------|-----------|------|
| [Name] | Senior Responsible Owner | | |
| [Name] | Chief Financial Officer | | |
| [Name] | Chief Information Officer | | |
| [Name] | Agency Secretary (if Tier 1-2) | | |

**Approval Decision**: **APPROVED** | **APPROVED WITH CONDITIONS** | **REJECTED** | **DEFERRED**

---

## External References

> This section provides traceability from generated content back to source documents.

### Document Register

| Doc ID | Filename | Type | Source Location | Description |
|--------|----------|------|-----------------|-------------|
| *None provided* | — | — | — | — |

### Citations

| Citation ID | Doc ID | Page/Section | Category | Quoted Passage |
|-------------|--------|--------------|----------|----------------|
| — | — | — | — | — |

---

**Generated by**: NinjArchi `/ninjarchi.sbc` command
**Generated on**: [DATE]
**NinjArchi Version**: [VERSION]
**Project**: [PROJECT_NAME]
**Model**: [AI_MODEL]
**Framework**: NSW Treasury TPG24-29, TPG24-31, TPG22-22
