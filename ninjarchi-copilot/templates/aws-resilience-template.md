> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.aws-resilience`

# [PROJECT_ID] - AWS Cloud Resilience Assessment

## 1. Executive Summary & SLA Assessment

**Architecture**: [System Name]  
**Overall Resilience Posture**: Strong / Moderate / Weak

**Key Findings**:
[2–4 sentence summary of whether the architecture can survive a full AWS Region failure and meet business RTO/RPO targets]

**Critical Gaps**:
- [Gap 1]
- [Gap 2]

## 2. NinjArchi Ecosystem Traceability

| Artefact              | Link                        | Alignment          | Notes |
|-----------------------|-----------------------------|--------------------|-------|
| Strategic Business Case | [Link]                    | Strong / Partial / Weak | |
| CPS 230/234 Assessment | [Link]                     | Strong / Partial / Weak | |
| Data Sovereignty      | [Link]                      | Strong / Partial / Weak | |
| HLD / DLD Review      | [Link]                      | Strong / Partial / Weak | |

## 3. Sovereignty & HCF Compliance Matrix

| Workload Component     | Primary Region     | DR Region          | HCF Strategic? | CLOUD Act Risk | Sovereignty Finding      |
|------------------------|--------------------|--------------------|----------------|----------------|--------------------------|
| Primary Data Plane     | ap-southeast-2     | ap-southeast-4     | Yes / No       | Low / Med / High | Compliant / Non-Compliant |
| Backup / DR Data       | ap-southeast-4     | ap-southeast-2     | Yes / No       | Low / Med / High | Compliant / Non-Compliant |

## 4. Failure Mode & Effects Analysis (FMEA)

| Component / Subsystem       | Potential Failure Mode          | Blast Radius                     | Likelihood | Recommended AWS Mitigation                  |
|-----------------------------|---------------------------------|----------------------------------|------------|---------------------------------------------|
| [e.g., RDS / Aurora]        | AZ or Instance failure          | Data plane unavailability        | Low        | Multi-AZ + Cross-Region Replica             |
| [e.g., Authentication]      | External IdP outage             | Login failure                    | Medium     | Local STS caching / fallback                |
| [e.g., VPC / Networking]    | Control plane or NAT failure    | Widespread connectivity issues   | Low        | Multi-AZ NAT, PrivateLink, redundant design |

## 5. DR Strategy & Sustainability Impact

**Recommended DR Strategy**: Pilot Light / Warm Standby / Multi-Site Active-Active

**Multi-Region Approach**:
[Description of failover between Sydney and Melbourne]

**Cell-Based Isolation**:
[Assessment of fault isolation boundaries]

**Sustainability / Carbon Impact**:
[Note on emissions impact of chosen strategy — e.g., Active-Active significantly increases idle resource footprint]

## 6. CPS 230/234 & Severe But Plausible Scenario Assessment

| Scenario                              | Can Architecture Sustain It? | Key Gaps / Risks                          | Recommended Improvement |
|---------------------------------------|------------------------------|-------------------------------------------|-------------------------|
| Full Sydney Region Outage             | Yes / Partial / No           | [Gaps]                                    | [Action]                |
| Ransomware on Primary Environment     | Yes / Partial / No           | [Gaps]                                    | [Action]                |
| Major CSP / Supply Chain Failure      | Yes / Partial / No           | [Gaps]                                    | [Action]                |

## 7. RTO / RPO Targeting

| Component              | Recovery Strategy                     | Target RTO     | Target RPO     | Currently Achievable? | Gap |
|------------------------|---------------------------------------|----------------|----------------|-----------------------|-----|
| Stateful Services      | [e.g., Aurora Global Database]        | [e.g., <15m]   | [e.g., <1m]    | Yes / Partial / No    | [Gap] |
| Stateless Services     | [e.g., Auto Scaling + Route 53]       | [e.g., <5m]    | N/A            | Yes / Partial / No    | [Gap] |

## 8. Chaos Engineering (AWS FIS) Validation Plan

**Recommended FIS Experiments**:

1. **AZ Failure Simulation**  
   Hypothesis: System fails over cleanly to remaining AZs without user impact.  
   FIS Action: Terminate all instances in one AZ.

2. **KMS / Secrets Unavailability**  
   Hypothesis: Application degrades gracefully or fails closed.  
   FIS Action: Deny `kms:Decrypt` permissions temporarily.

3. **Control Plane / SSM Disruption**  
   Hypothesis: Operational access remains available via alternative paths.  
   FIS Action: Block SSM traffic.

## 9. Prioritised Remediation Roadmap

| ID   | Remediation Action                          | Effort     | Resilience Impact | Priority | Target Phase |
|------|---------------------------------------------|------------|-------------------|----------|--------------|
| R-01 | [Action – e.g., Implement cross-region read replicas] | Medium     | High              | 1        | [Phase]      |
| R-02 | [Action – e.g., Enable AWS Backup Vault Lock]         | Low        | High              | 2        | [Phase]      |
| R-03 | [Action]                                              | Medium     | Medium            | 3        | [Phase]      |

---

**Compliance Disclaimer**  
This document was generated by an AI architecture assistant as an internal resilience assessment tool. All resilience designs and DR strategies should be validated through formal Business Continuity Planning and regulatory assurance processes.

**AI-Generated Content Warning**  
Always validate RTO/RPO targets, failure mode assumptions, and chaos engineering experiments with qualified SREs, architects, and risk owners.

---

> **Generated by**: NinjArchi Documentation Pipeline  
> **Region / Framework**: Australia (AWS + HCF / SOCI / CPS 230/234)  
> **Command**: `/ninjarchi.aws-resilience`  
> **Document Version**: [VERSION]  
> **Assessment Type**: Internal AWS Cloud Resilience & Disaster Recovery Assessment
