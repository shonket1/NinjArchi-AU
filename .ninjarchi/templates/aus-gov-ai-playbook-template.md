# Australian Government AI Assurance Framework Assessment

> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.au-ai-ethics`

## Document Control

| Field | Value |
|-------|-------|
| **Document ID** | NRC-[PROJECT_ID]-AIPB-v[VERSION] |
| **Document Type** | Australian Government AI Assurance Framework Assessment |
| **Project** | [PROJECT_NAME] (Project [PROJECT_ID]) |
| **Classification** | [PUBLIC / OFFICIAL / OFFICIAL-SENSITIVE / PROTECTED] |
| **Status** | [DRAFT / IN_REVIEW / APPROVED / PUBLISHED / SUPERSEDED / ARCHIVED] |
| **Version** | [VERSION] |
| **Created Date** | [YYYY-MM-DD] |
| **Last Modified** | [YYYY-MM-DD] |
| **Review Cycle** | [Monthly / Quarterly / Annual / On-Demand] |
| **Next Review Date** | [YYYY-MM-DD] |
| **Owner** | [OWNER_NAME_AND_ROLE] |
| **Reviewed By** | [REVIEWER_NAME] ([YYYY-MM-DD]) or PENDING |
| **Approved By** | [APPROVER_NAME] ([YYYY-MM-DD]) or PENDING |
| **Distribution** | [DISTRIBUTION_LIST] |
| **Department/Agency** | [Department/Agency Name] |
| **AI System** | [Name/Description of AI System] |
| **Assessor** | [Name/Role] |
| **Risk Level** | [High-Risk / Medium-Risk / Low-Risk] |

## Revision History

| Version | Date | Author | Changes | Approved By | Approval Date |
|---------|------|--------|---------|-------------|---------------|
| [VERSION] | [DATE] | NinjArchi AI | Initial creation from `/ninjarchi.au-ai-ethics` command | [PENDING] | [PENDING] |

---

## Executive Summary

**Overall Compliance**: [Score/10] principles compliant

**Risk Assessment (aligned with Voluntary AI Safety Standard)**:

- [ ] HIGH-RISK (fully automated decisions affecting rights, safety, health, or wellbeing)
- [ ] MEDIUM-RISK (significant impact with human oversight)
- [ ] LOW-RISK (productivity tools, administrative tasks)

**Status**:

- ✅ COMPLIANT (9-10 principles met)
- ⚠️ PARTIALLY COMPLIANT (7-8 principles met)
- ❌ NON-COMPLIANT (< 7 principles met)

**Critical Issues**: [Number] blocking issues
**Go/No-Go Decision**: [ ] APPROVED / [ ] APPROVED WITH CONDITIONS / [ ] REJECTED

---

## AI System Overview

### What is the AI System?

**System Name**: [Name]

**Purpose**: [What problem does it solve for the Australian public or government?]

**Type of AI**:

- [ ] Generative AI (e.g., Large Language Models, RAG-based search)
- [ ] Predictive AI (e.g., risk scoring, eligibility forecasting)
- [ ] Computer Vision (e.g., image recognition, document scanning)
- [ ] Natural Language Processing (e.g., sentiment analysis, translation)
- [ ] Recommendation System
- [ ] Robotic Process Automation with AI
- [ ] Other: [Specify]

**Use Case**:
[Describe how the AI will be used in government operations]

**Users**:

- Internal users: [Who in the Agency uses it?]
- External users: [Australians, businesses affected?]
- Affected population: [Who is impacted by decisions?]

**Decision Authority**:

- [ ] AI makes recommendations, humans decide
- [ ] AI makes decisions with human review
- [ ] AI makes autonomous decisions (HIGH-RISK - requires explicit SRO justification)

---

## The 10 Core Principles Assessment (Australia's AI Ethics Framework)

### 1. Understanding AI

**Principle**: Organizations must comprehend what AI is, its capabilities, and limitations.

**Compliance Status**: [ ] COMPLIANT / [ ] PARTIAL / [ ] NON-COMPLIANT

**Evidence**:

- [ ] Team understands AI is not sentient or reasoning
- [ ] AI limitations documented (hallucinations, biases, edge cases)
- [ ] Use cases appropriate for AI capabilities
- [ ] Realistic expectations set with stakeholders
- [ ] Technical constraints understood (data quality, compute, latency)

**AI Limitations Documented**:
| Limitation | Impact | Mitigation |
|------------|--------|------------|
| [e.g., Hallucinations in LLM] | [May generate false information] | [Human review of all outputs] |
| [e.g., Bias in training data] | [May discriminate against groups] | [Fairness testing, bias mitigation] |

**Findings**:
[Describe team's understanding of AI capabilities and limitations]

**Gaps**:
[List misunderstandings or unrealistic expectations]

**Score**: ___/10

---

### 2. Lawful and Ethical Use

**Principle**: AI deployment must comply with Australian legal requirements and ethical standards.

**Compliance Status**: [ ] COMPLIANT / [ ] PARTIAL / [ ] NON-COMPLIANT

**Evidence**:

- [ ] Legal review completed (Privacy Act, Discrimination Acts, Administrative Law)
- [ ] Privacy Impact Assessment (PIA) completed
- [ ] Ethical Impact Assessment completed
- [ ] Human Rights assessment completed (Charter of Human Rights where applicable)
- [ ] Privacy Act 1988 (APPs) compliance verified
- [ ] Racial Discrimination Act 1975 compliance verified
- [ ] Sex Discrimination Act 1984 compliance verified
- [ ] Disability Discrimination Act 1992 compliance verified
- [ ] Age Discrimination Act 2004 compliance verified
- [ ] Australia's AI Ethics Principles applied

**Legal and Ethical Checks**:
| Check | Status | Issues Found | Resolution |
|-------|--------|--------------|------------|
| PIA (APP Compliance) | ✅ / 🔄 / ❌ | [Issues] | [Actions] |
| Ethical Assessment | ✅ / 🔄 / ❌ | [Issues] | [Actions] |
| Human Rights | ✅ / 🔄 / ❌ | [Issues] | [Actions] |
| Admin Law (Contestability)| ✅ / 🔄 / ❌ | [Issues] | [Actions] |
| Discrimination Acts | ✅ / 🔄 / ❌ | [Issues] | [Actions] |

**Data Protection**:

- Legal basis for processing: [Public Task / Consent / Legal Obligation / etc.]
- Sensitive data (as per Privacy Act): [ ] Yes / [ ] No (if yes, justify)
- Data retention period (Archives Act compliance): [X years]

**Findings**:
[Describe legal and ethical compliance]

**Gaps**:
[List legal or ethical risks]

**Score**: ___/10

---

### 3. Security

**Principle**: Systems must be secure and resilient, aligning with ACSC and ISM standards.

**Compliance Status**: [ ] COMPLIANT / [ ] PARTIAL / [ ] NON-COMPLIANT

**Evidence**:

- [ ] Cyber security assessment completed (ACSC Essential Eight)
- [ ] ISM (Information Security Manual) alignment verified
- [ ] AI-specific threats assessed (prompt injection, data poisoning, model theft)
- [ ] Security controls implemented (RBAC, encryption)
- [ ] IRAP assessment completed (if PROTECTED or higher)
- [ ] Red teaming conducted (for high-risk AI)
- [ ] Incident response plan includes AI-specific scenarios
- [ ] Supply chain security verified (Sovereign Cloud preference)

**AI-Specific Security Threats**:
| Threat | Risk Level | Mitigation |
|--------|------------|------------|
| Prompt Injection | [H/M/L] | [Input sanitization, content filtering] |
| Data Poisoning | [H/M/L] | [Data validation, anomaly detection] |
| Model Theft | [H/M/L] | [Access controls, API rate limiting] |
| Adversarial Attacks | [H/M/L] | [Robustness testing, input validation] |

**Security Controls**:

- [ ] ACSC Essential Eight compliance
- [ ] Input validation and sanitization
- [ ] Output content filtering
- [ ] Rate limiting on API endpoints
- [ ] Role-Based Access Controls (RBAC)
- [ ] Audit logging of all AI interactions
- [ ] Encryption at rest and in transit
- [ ] Secure model storage and versioning

**Findings**:
[Describe security implementation]

**Gaps**:
[List security vulnerabilities]

**Score**: ___/10

---

### 4. Human Control

**Principle**: Meaningful human oversight must exist at appropriate stages.

**Compliance Status**: [ ] COMPLIANT / [ ] PARTIAL / [ ] NON-COMPLIANT

**Evidence**:

- [ ] Human-in-the-loop design implemented
- [ ] Decision points require human approval
- [ ] Override capability exists for agency officers
- [ ] Escalation process documented
- [ ] Human review frequency defined
- [ ] Staff training on AI system limitations
- [ ] Clear accountability assigned to SRO

**Human Oversight Model**:

- [ ] **Human-in-the-loop**: Human reviews EVERY decision before implementation
- [ ] **Human-on-the-loop**: Human reviews decisions periodically/randomly
- [ ] **Human-in-command**: Human can override AI decisions at any time
- [ ] **Fully automated**: AI acts autonomously (HIGH-RISK - requires explicit legal justification)

**Human Review Requirements**:
| Decision Type | Review Requirement | Reviewer Role | Escalation Path |
|---------------|-------------------|---------------|-----------------|
| [High-impact decisions] | Every decision | [Senior officer] | [SRO] |
| [Medium-impact] | Random sample (10%) | [Team lead] | [Senior officer] |
| [Low-impact] | Audit trail only | [Automated monitoring] | [Team lead] |

**Findings**:
[Describe human oversight mechanisms]

**Gaps**:
[List areas lacking sufficient human control]

**Score**: ___/10

---

### 5. Lifecycle Management

**Principle**: Understand complete product lifecycle from selection to decommissioning.

**Compliance Status**: [ ] COMPLIANT / [ ] PARTIAL / [ ] NON-COMPLIANT

**Evidence**:

- [ ] Lifecycle plan documented
- [ ] Supplier selection criteria defined (ABN, AU presence)
- [ ] Contract includes performance metrics and SLAs
- [ ] Model versioning and change management
- [ ] Monitoring and performance tracking
- [ ] Retraining schedule defined
- [ ] Model drift detection implemented
- [ ] Decommissioning plan (Archives Act compliance)

**Lifecycle Stages**:

**1. Selection and Procurement**:

- [ ] Requirements defined (see NRC-{PROJECT_ID}-REQ-v*.md)
- [ ] Build vs buy decision documented
- [ ] Supplier evaluation completed (see NRC-*-EVAL-*.md)
- [ ] Contract includes AU-specific terms (Privacy, Sovereignty)

**2. Development and Testing**:

- [ ] Training data provenance documented
- [ ] Bias testing completed
- [ ] Performance benchmarks established
- [ ] User acceptance testing (UAT) with Australian citizens/staff
- [ ] Accessibility testing (WCAG 2.1) completed

**3. Deployment**:

- [ ] Phased rollout plan (Pilot, Beta, Live)
- [ ] Monitoring dashboards configured
- [ ] Alert thresholds defined

**4. Operation and Maintenance**:

- [ ] Ongoing performance monitoring
- [ ] Model drift detection
- [ ] Regular fairness and bias audits

**5. Decommissioning**:

- [ ] Data deletion or archiving (Archives Act 1983)
- [ ] Model archive or deletion
- [ ] User notification plan

**Findings**:
[Describe lifecycle management approach]

**Score**: ___/10

---

### 6. Right Tool Selection

**Principle**: AI should only be deployed when it genuinely solves problems better than alternatives.

**Compliance Status**: [ ] COMPLIANT / [ ] PARTIAL / [ ] NON-COMPLIANT

**Evidence**:

- [ ] Problem clearly defined
- [ ] Alternative solutions considered (non-AI, simpler ML)
- [ ] Cost-benefit analysis completed
- [ ] Success metrics defined
- [ ] Pilot/proof-of-concept completed

**Success Metrics**:
| Metric | Baseline | Target | Current | Status |
|--------|----------|--------|---------|--------|
| [Accuracy] | [%] | [%] | [%] | ✅ / ⚠️ / ❌ |
| [Processing time] | [X hours] | [X minutes] | [X minutes] | ✅ / ⚠️ / ❌ |
| [User satisfaction] | [X/10] | [Y/10] | [Z/10] | ✅ / ⚠️ / ❌ |

**Findings**:
[Describe rationale for AI selection]

**Score**: ___/10

---

### 7. Collaboration

**Principle**: Engage across government and with Australian stakeholders.

**Compliance Status**: [ ] COMPLIANT / [ ] PARTIAL / [ ] NON-COMPLIANT

**Evidence**:

- [ ] Cross-government collaboration (DTA, DISR, ACSC)
- [ ] Academia and Industry engagement
- [ ] Civil society consultation
- [ ] User community involvement
- [ ] Sharing lessons learned via AU AI Government communities

**Collaboration Activities**:
| Stakeholder | Engagement Type | Purpose | Outcome |
|-------------|-----------------|---------|---------|
| [DTA] | [Consultation] | [Standard alignment] | [Approved architecture] |
| [ACSC] | [Review] | [Security alignment] | [Secured configuration] |

**Findings**:
[Describe collaboration efforts]

**Score**: ___/10

---

### 8. Commercial Partnership

**Principle**: Early engagement with commercial colleagues on responsible AI expectations.

**Compliance Status**: [ ] COMPLIANT / [ ] PARTIAL / [ ] NON-COMPLIANT

**Evidence**:

- [ ] Procurement team engaged early (BuyICT / AusTender)
- [ ] AI requirements in contract (Privacy Act, Data Sovereignty)
- [ ] Supplier responsible AI commitments documented
- [ ] Audit rights included in contract
- [ ] Exit strategy defined

**Findings**:
[Describe commercial partnership approach]

**Score**: ___/10

---

### 9. Skills and Expertise

**Principle**: Teams need appropriate technical, ethical, and domain expertise.

**Compliance Status**: [ ] COMPLIANT / [ ] PARTIAL / [ ] NON-COMPLIANT

**Evidence**:

- [ ] AI/ML technical expertise on team
- [ ] Data science capability
- [ ] Ethical AI expertise
- [ ] Legal/compliance expertise (AU law)
- [ ] Training provided to all team members

**Team Composition**:
| Role | Filled? | Name/Team | Expertise Level |
|------|---------|-----------|-----------------|
| AI/ML Specialist | ✅ / ❌ | [Name] | [Junior/Mid/Senior] |
| Data Scientist | ✅ / ❌ | [Name] | [Junior/Mid/Senior] |
| Legal/Compliance | ✅ / ❌ | [Name] | [Junior/Mid/Senior] |
| Security Specialist | ✅ / ❌ | [Name] | [Junior/Mid/Senior] |

**Findings**:
[Describe team capabilities]

**Score**: ___/10

---

### 10. Organizational Alignment

**Principle**: AI use must align with Agency policies and Government strategy.

**Compliance Status**: [ ] COMPLIANT / [ ] PARTIAL / [ ] NON-COMPLIANT

**Evidence**:

- [ ] AI governance board approval obtained
- [ ] Policy on the responsible use of AI in government followed
- [ ] SRO assigned
- [ ] Regular governance reviews scheduled

**Findings**:
[Describe organizational alignment]

**Score**: ___/10

---

## Six Ethical Themes Assessment (Australia's AI Ethics Principles)

### 1. Reliability, Safety, and Security

**Evidence**: Safety testing, Robustness testing, Fail-safe mechanisms.
**Score**: ___/10

### 2. Transparency and Explainability

**Evidence**: AI Transparency Statement completed, Decision explanations available, Agency website updated.
**Score**: ___/10

### 3. Fairness

**Evidence**: Bias assessment completed, Fairness metrics calculated, Discrimination Act compliance.
**Score**: ___/10

### 4. Privacy Protection and Security

**Evidence**: PIA completed, APP compliance, ACSC Essential Eight.
**Score**: ___/10

### 5. Contestability

**Evidence**: Right to contest enabled, Human-led review process, Redress options defined.
**Score**: ___/10

### 6. Accountability

**Evidence**: Clear ownership (SRO), Audit trails, Incident response process.
**Score**: ___/10

---

## Overall Assessment Summary

### Compliance Scorecard

| Assessment Area | Score /10 | Status |
|-----------------|-----------|--------|
| **10 Core Principles** | __ / 100 | ✅ / ⚠️ / ❌ |
| **6 Ethical Themes** | __ / 60 | ✅ / ⚠️ / ❌ |
| **TOTAL SCORE** | **__/160** | |

**Percentage Score**: ___%

### Compliance Levels

- **90-100%**: Excellent - Exemplary responsible AI
- **75-89%**: Good - Compliant with minor improvements needed
- **60-74%**: Adequate - Significant gaps to address
- **< 60%**: Poor - Major compliance issues

---

## Sign-Off

**Assessed By**: [Name, Role]
**Date**: [Date]

**Senior Responsible Owner (SRO)**:
Name: ________________
Date: ________________
Signature: ________________

---

**Template Version**: 2.0 (AU)
**Last Updated**: [DATE]
**Source**: Policy on the responsible use of AI in government (Australia)

## External References

> This section provides traceability from generated content back to source documents.

### Document Register

| Doc ID | Filename | Type | Source Location | Description |
|--------|----------|------|-----------------|-------------|
| *None provided* | — | — | — | — |

---

**Generated by**: NinjArchi `/ninjarchi.au-ai-ethics` command
**Generated on**: [DATE]
**NinjArchi Version**: [VERSION]
**Project**: [PROJECT_NAME]
**Model**: [AI_MODEL]


---
> **Compliance Disclaimer**: This document was generated by an AI assistant as an acceleration tool. It does not constitute certified legal, security, or architectural advice. Regulatory frameworks (IRAP, APRA, SOCI, TGA, Privacy Act) evolve rapidly. A certified human expert must review and validate this output against the latest official government policy before submission to any formal governance or audit board.
