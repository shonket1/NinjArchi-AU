> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.dld-review`

# [PROJECT_ID] - Detailed-Level Design (DLD) Review

## 1. Review Overview

**HLD Review Date**: [DATE]  
**HLD Open Issues**: [List any that must be resolved in DLD]  
**DLD Documents Under Review**: [Links]  
**Review Date**: [DATE]

**Overall Verdict**: **APPROVED** / **APPROVED WITH CONDITIONS** / **REJECTED**

## 2. Executive Summary

**Status**: Green / Amber / Red

**Summary**:
[2–4 sentence overview of the review outcome]

**Key Strengths**:
- [Strength 1]
- [Strength 2]

**Critical / Blocking Issues**:
- [Issue 1 – must be resolved before development]
- [Issue 2 – must be resolved before development]

**Conditions for Approval**:
1. [Condition]
2. [Condition]

## 3. Traceability to High-Level Design

**Overall Traceability**: Strong / Partial / Weak

**Key Observations**:
- [Areas where DLD faithfully follows the HLD]
- [Areas where DLD deviates from the HLD or previous decisions]

**Unresolved HLD Issues**:
- [List any HLD issues still open in the DLD]

## 4. Component Design Review

### Component: [Component/Service Name]
**Purpose**: [Brief description]

| Aspect                        | Quality          | Comments |
|-------------------------------|------------------|----------|
| Responsibility & Boundaries   | ✅ / ⚠️ / ❌     |          |
| Internal Structure            | ✅ / ⚠️ / ❌     |          |
| Dependencies                  | ✅ / ⚠️ / ❌     |          |
| Error Handling                | ✅ / ⚠️ / ❌     |          |
| Logging & Observability       | ✅ / ⚠️ / ❌     |          |
| Configuration Management      | ✅ / ⚠️ / ❌     |          |

**Issues**:
- [Issue 1]
- [Issue 2]

[Repeat section for each major component]

## 5. API Design Review

### API: [API Name]
**OpenAPI Spec Provided**: Yes / No

| Aspect                        | Quality          | Comments |
|-------------------------------|------------------|----------|
| RESTful Design & Standards    | ✅ / ⚠️ / ❌     |          |
| Request/Response Schemas      | ✅ / ⚠️ / ❌     |          |
| Error Handling & Responses    | ✅ / ⚠️ / ❌     |          |
| Authentication & Authorization| ✅ / ⚠️ / ❌     |          |
| Rate Limiting & Idempotency   | ✅ / ⚠️ / ❌     |          |
| Documentation & Examples      | ✅ / ⚠️ / ❌     |          |

**Issues**:
- [Issue 1]
- [Issue 2]

[Repeat for each major API]

## 6. Data Model Review

### Database / Data Store: [Name]
**Technology**: [e.g. PostgreSQL, MongoDB, etc.]

| Aspect                        | Quality          | Comments |
|-------------------------------|------------------|----------|
| Schema Design & Normalization | ✅ / ⚠️ / ❌     |          |
| Primary/Foreign Keys & Constraints | ✅ / ⚠️ / ❌ |          |
| Indexing Strategy             | ✅ / ⚠️ / ❌     |          |
| Data Types & Constraints      | ✅ / ⚠️ / ❌     |          |
| Audit & Soft Delete           | ✅ / ⚠️ / ❌     |          |

**Data Migration Strategy** (if applicable):
[Assessment of migration approach, validation, and rollback]

**Issues**:
- [Issue 1]
- [Issue 2]

## 7. Security Implementation Review

| Area                              | Quality          | Comments |
|-----------------------------------|------------------|----------|
| Authentication & Session Management | ✅ / ⚠️ / ❌   |          |
| Authorization & Least Privilege   | ✅ / ⚠️ / ❌     |          |
| Encryption (Transit & Rest)       | ✅ / ⚠️ / ❌     |          |
| Secrets Management                | ✅ / ⚠️ / ❌     |          |
| Logging & Audit                   | ✅ / ⚠️ / ❌     |          |
| Input Validation & Output Encoding| ✅ / ⚠️ / ❌     |          |

**Key Security Issues**:
- [Issue 1]
- [Issue 2]

## 8. Operational Readiness Review

| Area                        | Quality          | Comments |
|-----------------------------|------------------|----------|
| Deployment & Rollback       | ✅ / ⚠️ / ❌     |          |
| Monitoring, Metrics & Alerts| ✅ / ⚠️ / ❌     |          |
| Runbooks & Incident Response| ✅ / ⚠️ / ❌     |          |
| Disaster Recovery           | ✅ / ⚠️ / ❌     |          |
| Observability & Tracing     | ✅ / ⚠️ / ❌     |          |

## 9. Issues and Recommendations

### Critical / Blocking Issues
| ID            | Issue                        | Recommendation                  | Owner     | Target Date |
|---------------|------------------------------|---------------------------------|-----------|-------------|
| BLOCKING-01   | [Description]                | [Action required]               | [Role]    | [Date]      |
| BLOCKING-02   | [Description]                | [Action required]               | [Role]    | [Date]      |

### Advisory Issues
| ID            | Issue                        | Recommendation                  | Owner     | Target Date |
|---------------|------------------------------|---------------------------------|-----------|-------------|
| ADVISORY-01   | [Description]                | [Action recommended]            | [Role]    | [Date]      |

## 10. Review Decision

**Final Decision**: **APPROVED** / **APPROVED WITH CONDITIONS** / **REJECTED**

**Conditions** (if applicable):
1. [Condition 1 – must be resolved before development starts]
2. [Condition 2 – must be resolved before development starts]

**Next Steps**:
- [ ] Address blocking issues
- [ ] Resubmit revised DLD sections (if required)
- [ ] Proceed to development phase
- [ ] Baseline approved DLD

**Reviewer Sign-Off**:

| Role                    | Name          | Decision                  | Date       |
|-------------------------|---------------|---------------------------|------------|
| Lead Reviewer           | [Name]        | Approve / Conditional / Reject | [DATE]     |
| Domain Architect        | [Name]        | Approve / Conditional / Reject | [DATE]     |
| Security Reviewer       | [Name]        | Approve / Conditional / Reject | [DATE]     |
| Data Architect          | [Name]        | Approve / Conditional / Reject | [DATE]     |
| SRE / Operations        | [Name]        | Approve / Conditional / Reject | [DATE]     |

---

**Compliance Disclaimer**  
This document was generated by an AI architecture assistant as an internal technical review tool. All Detailed-Level Designs should undergo formal review and approval through organisational governance processes before development begins.

**AI-Generated Content Warning**  
Always validate technical details, security controls, and implementation approaches with qualified architects and subject matter experts.

---

> **Generated by**: NinjArchi Documentation Pipeline  
> **Region / Framework**: Australia (ACSC ISM / Essential Eight)  
> **Command**: `/ninjarchi.dld-review`  
> **Document Version**: [VERSION]  
> **Assessment Type**: Internal Detailed-Level Design Review
