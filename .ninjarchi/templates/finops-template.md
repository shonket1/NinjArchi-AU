# FinOps Cost Optimization Assessment

> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.finops`

## 1. Executive Summary & TCO Baseline
*Summary of the architecture's financial efficiency and estimated Total Cost of Ownership.*

[Executive Summary Statement]
**Estimated TCO Baseline**: [e.g., $5,000 / month before optimization]

---

## 2. NinjArchi Traceability & Ecosystem Linkage
| Artefact | ID / Link | Conformance Status | Notes |
|----------|-----------|--------------------|-------|
| **SBC / Budget** | [Link to na.sbc] | [Aligned / Deviates] | [Validates if architecture fits within approved budget] |
| **HLD / DLD** | [Link to na.hld-review] | [Aligned / Deviates] | [Validates alignment of proposed compute/storage with design] |
| **Procurement** | [Link to na.buyict] | [Aligned / Deviates] | [Validates if Savings Plans match 3-year CPR contract terms] |
| **Sovereignty**| [Link to na.au-data-sovereignty]| [Aligned / Deviates] | [Validates HCF Strategic cost uplifts] |
| **Cyber Risk** | [Link to na.cps-234] | [Aligned / Deviates] | [Validates resilience cost drivers] |

---

## 3. Financial Architecture Anti-Patterns & Inefficiencies
*Identification of architectural choices that cause financial leakage.*

| Component / Pattern | Anti-Pattern Identified | Financial Risk (Cost Leakage) | Recommended Architecture Change |
|---------------------|-------------------------|-------------------------------|---------------------------------|
| [e.g., Multi-AZ NAT] | [High egress / Processing fees] | [$$$ / month] | [Use VPC Endpoints / PrivateLink] |
| [e.g., Storage] | [No object lifecycle policies] | [$$ / month] | [Tier to Glacier / Infrequent Access] |

---

## 4. 2026 AU Cloud Cost Benchmarks & Net Zero Impact
*Analysis of AU-specific cost drivers including sovereign uplifts and sustainability tracking.*

- **HCF Strategic Premium**: [Estimated OpEx uplift for using HCF Strategic certified regions vs commercial]
- **Data Egress & Sovereign Traffic**: [Estimated cost for cross-region or multi-cloud data movement]
- **Net Zero / Scope 3 Emissions**: [Estimated Cloud Carbon Intensity. Does this align with Commonwealth Net Zero Procurement Roadmap?]

---

## 5. FinOps Lifecycle Recommendations

### 4.1 Inform (Visibility & Allocation)
*Strategies to track and allocate cloud spend accurately.*
- **Tagging Strategy**: [Required tags, e.g., CostCenter, Environment, AppID]
- **Showback/Chargeback**: [How will the business trace costs to specific teams?]

### 4.2 Optimize (Rates & Usage)
*Strategies to pay less for what is used, and use less of what is paid for.*
- **Rate Optimization**: [e.g., 3-Year Compute Savings Plans matching CPR limits]
- **Usage Optimization**: [e.g., Rightsizing instances, scheduling non-prod shutdowns]

### 4.3 Operate (Continuous Improvement)
*Strategies to embed cost control into daily operations.*
- **Anomaly Detection**: [Alerting mechanisms for cost spikes]
- **Budgets & Guardrails**: [Hard/Soft budget limits and IAM conditions]

---

## 6. Proposed Unit Economics & Net Zero Metrics
*Translating cloud costs into business value metrics and sustainability tracking.*

| Metric Category | Metric Definition | Current Est. Value | Target Benchmark |
|-----------------|-------------------|--------------------|------------------|
| **Financial** | [e.g., Cost per Citizen Transaction] | [$0.015 / txn] | [$0.008 / txn] |
| **Financial** | [e.g., Cost per GB Protected Data] | [$X / GB] | [$Y / GB] |
| **Sustainability** | [Cloud Carbon Intensity: kgCO₂e per txn] | [1.5g CO₂e / txn] | [< 1.0g CO₂e / txn] |

---

## 7. Procurement & Contract Alignment Risks
*Evaluation of cloud commitments against Commonwealth procurement rules.*

- **3-Year Digital Contract Cap**: [Do the proposed 3-year Savings Plans conflict with upcoming panel renewals or `na.buyict` constraints?]
- **Transition-Out / Portability Costs**: [Have data egress and transition-out fees been modelled in the TCO?]

---

## 8. Prioritised Optimization Roadmap
*Actionable steps balancing implementation effort against financial ROI.*

| Optimization Action | FinOps Phase | Implementation Effort | Financial ROI (Savings) | Priority |
|---------------------|--------------|-----------------------|-------------------------|----------|
| [Action] | [Inform/Opt/Operate] | [Low/Med/High] | [Low/Med/High] | [1] |
| [Action] | [Phase] | [Effort] | [ROI] | [2] |
