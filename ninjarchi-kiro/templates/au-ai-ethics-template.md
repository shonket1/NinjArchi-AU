> **Template Origin**: Australia’s AI Ethics Principles | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.au-ai-ethics`

# [PROJECT_ID] - Australian AI Ethics & Assurance Assessment

## Document Control
| Field              | Value                                      |
|--------------------|--------------------------------------------|
| **Document ID**    | {document_id}                              |
| **Document Type**  | AI Ethics & Assurance Assessment           |
| **Project**        | [PROJECT_NAME] (Project [PROJECT_ID])      |
| **Classification** | [UNCLASSIFIED / PROTECTED]                 |
| **Status**         | [DRAFT / IN_REVIEW / APPROVED]             |
| **Version**        | [VERSION]                                  |
| **Created Date**   | [YYYY-MM-DD]                               |
| **Last Modified**  | [YYYY-MM-DD]                               |
| **Owner**          | [OWNER_NAME_AND_ROLE]                      |
| **Distribution**   | [DISTRIBUTION_LIST]                        |

## 1. Executive Summary
**System Description**: [Describe the AI system, its purpose, primary functions, and key data flows]  
**Overall Ethics Rating**: [LOW / MEDIUM / HIGH RISK]  
**Key Findings Summary**: [2–4 sentence high-level summary of the system’s ethical posture and main areas of concern]

## 2. Ethical Principle Assessment

### 2.1 Human, Social and Environmental Wellbeing
**Status**: ✅ / ⚠️ / ❌  
**Impact Analysis**: [Positive and negative impacts on individuals, society, and environment]  
**Mitigation Measures**: [Steps taken to minimise harm]  
**Evidence Location**: [Reference to `NRC-{PID}-REQ-*` or `NRC-{PID}-DATA-*` files]  
**Residual Risk**: Low / Medium / High

### 2.2 Human-Centred Values
**Status**: ✅ / ⚠️ / ❌  
**Human Rights Alignment**: [Assessment against Australian Human Rights standards]  
**Autonomy & Opt-out**: [Can users easily opt-out or override AI decisions?]  
**Evidence Location**: [File reference]  
**Residual Risk**: Low / Medium / High

### 2.3 Fairness
**Status**: ✅ / ⚠️ / ❌  
**Bias Testing**: [Methods used to test for algorithmic bias]  
**Accessibility & Inclusion**: [How the system supports people with disabilities and diverse groups]  
**Evidence Location**: [File reference]  
**Residual Risk**: Low / Medium / High

### 2.4 Privacy Protection and Security
**Status**: ✅ / ⚠️ / ❌  
**Privacy Assessment**: [Link to AU-PIA or relevant privacy artifact]  
**Security Controls**: [Link to Secure by Design / ISM assessment]  
**Evidence Location**: [File reference]  
**Residual Risk**: Low / Medium / High

### 2.5 Reliability and Safety
**Status**: ✅ / ⚠️ / ❌  
**Testing Regime**: [Summary of reliability and safety testing performed]  
**Failure Modes & Recovery**: [How the system behaves on failure and recovery mechanisms]  
**Evidence Location**: [File reference]  
**Residual Risk**: Low / Medium / High

### 2.6 Transparency and Explainability
**Status**: ✅ / ⚠️ / ❌  
**Disclosure to Users**: [How users are informed they are interacting with AI]  
**Explainability Mechanisms**: [Can the system provide human-understandable reasons for outputs?]  
**Evidence Location**: [File reference]  
**Residual Risk**: Low / Medium / High

### 2.7 Contestability
**Status**: ✅ / ⚠️ / ❌  
**Appeal / Challenge Process**: [Mechanism for users to contest AI decisions]  
**Human Review Process**: [Who reviews contested outputs and under what conditions?]  
**Evidence Location**: [File reference]  
**Residual Risk**: Low / Medium / High

### 2.8 Accountability
**Status**: ✅ / ⚠️ / ❌  
**Senior Accountable Officer**: [Name/role of the accountable officer]  
**Governance & Oversight**: [Oversight body or process in place]  
**Evidence Location**: [File reference]  
**Residual Risk**: Low / Medium / High

## 3. Ethical Risk Register

| Risk ID | Principle(s) Affected     | Risk Description                          | Treatment / Control                          | Residual Risk | Owner     |
|---------|---------------------------|-------------------------------------------|----------------------------------------------|---------------|-----------|
| ER-001  | [e.g., Fairness]          | [Description of risk]                     | [Existing or proposed treatment]             | Medium        | [Role]    |
| ER-002  | [e.g., Transparency]      | [Description of risk]                     | [Existing or proposed treatment]             | Low           | [Role]    |

## 4. OAIC ADM Transparency Architecture

| ADM Component              | Visibility / Logging                  | Human Oversight Mechanism             | Architectural Traceability          |
|----------------------------|---------------------------------------|---------------------------------------|-------------------------------------|
| [e.g., Automated Screening] | [Explainable AI logging / audit trail] | [Exception workflow + human review]   | [Link to relevant diagram or REQ file] |
| [e.g., Decision Scoring]   | [Decision audit log]                  | [Human-in-the-loop approval gate]     | [Link to architecture artifact]     |

## 5. GenAI & Agentic Specific Controls

| Control Area                    | Implementation                          | Effectiveness | Residual Risk | Evidence / Notes |
|--------------------------------|-----------------------------------------|---------------|---------------|------------------|
| **Hallucination Mitigation**   | [e.g., RAG grounding, citation requirements] | High/Med/Low  | Low/Med/High  | [Details]        |
| **Prompt Injection Defense**   | [e.g., Input sanitization, guardrails]       | High/Med/Low  | Low/Med/High  | [Details]        |
| **Agentic Action Boundaries**  | [e.g., Human-in-the-loop approval gates]     | High/Med/Low  | Low/Med/High  | [Details]        |
| **Output Validation & Monitoring** | [e.g., Post-generation checks, drift detection] | High/Med/Low  | Low/Med/High  | [Details]        |

## 6. Board Reporting & AIAF Escalation

**Escalation Path for High-Risk Findings**:  
[Describe the exact pathway for escalating severe AI ethics or risk issues to the Board, Executive, or relevant governance committee.]

**AIAF Registration Status**:  
[Is this AI system currently registered (or planned for registration) under the NSW AI Assurance Framework or equivalent DTA process?]

**High-Risk AI System Classification**:  
[State whether this system meets high-risk / high-impact criteria under DTA or NSW Treasury guidance, with justification.]

## 7. Conclusion and Recommendations

**Final Assessment Summary**:  
[Overall conclusion on the AI system’s ethical posture and readiness for AIAF / board review.]

**Mandatory Actions**:
1. [Specific, actionable recommendation]
2. [Specific, actionable recommendation]
3. [Specific, actionable recommendation]

**Recommended Next Steps**:
- [e.g., Engage independent ethics review for high-risk components]
- [e.g., Strengthen human oversight mechanisms before production deployment]

---

**Compliance Disclaimer**  
This document was generated by an AI architecture assistant as an internal acceleration and gap analysis tool. It does not constitute certified legal, ethical, security, or architectural advice. Regulatory frameworks and guidance (Australia’s AI Ethics Principles, AIAF, DTA AI policies, OAIC ADM guidance) evolve regularly. All outputs must be reviewed and validated by a qualified human expert before submission to boards, executives, or government assurance processes.

**AI-Generated Content Warning**  
AI systems can make mistakes or misinterpret ethical and regulatory nuances. Always double-check facts, risk assessments, and evidence references with appropriate subject matter experts.

---

> **Generated by**: NinjArchi `/ninjarchi.au-ai-ethics` command  
> **Generated on**: [DATE]  
> **NinjArchi Version**: [VERSION]  
> **Project**: [PROJECT_NAME]  
> **Assessment Type**: Internal AI Ethics & Assurance Assessment (supports AIAF registration and board reporting)
