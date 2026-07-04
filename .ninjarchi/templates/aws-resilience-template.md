# AWS Cloud Resilience Assessment

> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.aws-resilience`

## 1. Executive Summary & SLA Assessment
**Architecture**: [System Name]
[Executive summary of the architecture's resilience posture. Can it survive a catastrophic AWS Region failure? Does it meet the business RTO/RPO SLAs?]

---

## 2. NinjArchi Traceability & Ecosystem Linkage
| Artefact | ID / Link | Conformance Status | Notes |
|----------|-----------|--------------------|-------|
| **SBC / Budget** | [Link to na.sbc] | [Aligned / Deviates] | [Validates if architecture meets business RTO/RPO targets] |
| **Cyber Resilience** | [Link to na.cps-234] | [Aligned / Deviates] | [Validates if architecture meets APRA operational resilience limits] |
| **Sovereignty**| [Link to na.au-data-sovereignty]| [Aligned / Deviates] | [Validates if DR failover region violates sovereignty] |
| **Procurement**| [Link to na.buyict] | [Aligned / Deviates] | [Validates if DR tools/services fit within procurement constraints] |
| **Supply Chain**| [Link to na.devops] | [Aligned / Deviates] | [Validates pipeline and supply-chain resilience] |

---

## 3. Sovereignty & HCF Compliance Matrix
*Assessment of AWS Regions used against Australian data sovereignty rules.*

| Workload Component | Target Region | HCF Certified Strategic? | CLOUD Act Exposure Risk | Sovereignty Finding |
|--------------------|---------------|--------------------------|-------------------------|---------------------|
| Primary Data Plane | [e.g., ap-southeast-2] | [Yes/No] | [High/Med/Low] | [Compliant / Non-Compliant] |
| DR / Backup Data | [e.g., ap-southeast-4] | [Yes/No] | [High/Med/Low] | [Compliant / Non-Compliant] |

---

## 4. Failure Mode & Effects Analysis (FMEA) Matrix
*Systematic identification of Single Points of Failure (SPOFs) and blast radius.*

| Component / Subsystem | Potential Failure Mode | Impact (Blast Radius) | Likelihood | Recommended Mitigation (AWS Native) |
|-----------------------|------------------------|-----------------------|------------|-------------------------------------|
| [e.g., RDS Primary] | [AZ Failure / Instance Crash] | [Complete data plane loss] | [Low] | [RDS Multi-AZ / Aurora Global Database] |
| [e.g., Auth Layer] | [Entra ID connection drop] | [Total login failure] | [Med] | [Implement local STS caching / Cell isolation] |

---

## 5. Fault Isolation & DR Strategy (with Net Zero / Sustainability Impact)
*Assessment of deployment strategy and blast radius containment.*

- **Multi-AZ Strategy**: [Active-Active vs Active-Passive within the region]
- **Multi-Region Strategy**: [Pilot Light, Warm Standby, or Multi-Site Active-Active]
- **Cell-Based Architecture**: [Is the architecture bounded into fault-isolated cells? Yes/No]
- **Cloud Carbon Impact**: [Estimate the Net Zero impact of the DR strategy. E.g., Active-Active doubles footprint; Pilot Light minimizes idle emissions.]

---

## 6. APRA CPS 230/234 Alignment Summary
*Evaluation of the architecture against "severe but plausible" disruption scenarios.*

- **Scenario 1 (Full Sydney Region Outage)**: [Can the architecture sustain this within the defined tolerance level?]
- **Scenario 2 (Ransomware on Control Plane)**: [Is the backup data immutable (e.g., AWS Backup Vault Lock)?]
- **Scenario 3 (Major CSP Supply-Chain Failure)**: [Is there a concentrated reliance on a single managed service without fallback?]

---

## 7. RTO / RPO SLA Targeting
| Component | Recovery Strategy | Projected RTO | Projected RPO | SLA Met? |
|-----------|-------------------|---------------|---------------|----------|
| [Stateful - Database] | [Aurora Cross-Region Replica] | [< 10 mins] | [< 1 min] | [Yes/No] |
| [Stateless - Compute] | [EKS / Auto-Scaling Groups] | [< 5 mins] | [N/A] | [Yes/No] |

---

## 8. Chaos Engineering (AWS FIS) Test Plan
*Recommended Fault Injection Simulator (FIS) scenarios to validate resilience.*

1. **[Scenario Name - e.g., AZ Power Loss]**: [Hypothesis: System will failover to AZ-B without downtime. Action: Terminate all EC2 in AZ-A.]
2. **[Scenario Name - e.g., KMS Key Unavailability]**: [Hypothesis: System degrades gracefully if primary CMK is disabled. Action: Deny `kms:Decrypt`.]
3. **[Scenario Name - e.g., SSM Disruption]**: [Hypothesis: Operational access is maintained via fallback. Action: Block SSM Agent traffic.]

---

## 9. Prioritised Remediation Roadmap
*Actionable design changes to improve the resilience posture.*

| Remediation Action | Effort | Impact on Resilience | Priority |
|--------------------|--------|----------------------|----------|
| [Action 1] | [Low/Med/High] | [Low/Med/High] | [1] |
| [Action 2] | [Effort] | [Impact] | [2] |
