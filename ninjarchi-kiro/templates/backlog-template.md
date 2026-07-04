> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.backlog`

# [PROJECT_ID] - Product Backlog

## 1. Executive Summary

**Total Epics**: [N]  
**Total Stories**: [N]  
**Total Story Points (Initial Estimate)**: [N]  
**Estimated Duration**: [N] sprints

**Key Themes**:
- [Theme 1]
- [Theme 2]
- [Theme 3]

**Overall Delivery Risk**: Low / Medium / High  
**Primary Risks to Delivery**:
- [Risk 1]
- [Risk 2]

## 2. NinjArchi Ecosystem Traceability

| Artefact              | Link                        | How It Influences This Backlog |
|-----------------------|-----------------------------|--------------------------------|
| Requirements          | [Link]                      | Source of functional scope     |
| HLD Review            | [Link]                      | Architectural constraints      |
| DLD Review            | [Link]                      | Implementation detail          |
| ADRs                  | [Link]                      | Key technical decisions        |
| Risk Register         | [Link]                      | Risk-driven prioritisation     |

## 3. Global Definition of Done (DoD)

Every story must satisfy the following before being marked “Done”:

**Quality & Testing**
- Code reviewed by at least one other developer
- Unit tests written (minimum 80% coverage)
- Integration tests written for critical paths
- All acceptance criteria verified and signed off by Product Owner

**Security & Compliance**
- Security scan passed (no Critical or High vulnerabilities)
- Secrets are not hardcoded
- Authentication and authorisation implemented and tested
- Relevant ISM / Essential Eight controls addressed

**Accessibility & User Experience**
- WCAG 2.2 AA compliance verified (where user-facing)
- Accessibility tested with assistive technologies (where applicable)

**Observability & Operations**
- Logging and monitoring implemented
- Relevant runbooks or documentation updated

**Documentation**
- API documentation updated (if applicable)
- Architecture diagrams updated (if decision affects design)

## 4. Epics Overview

| Epic ID   | Epic Name                          | Priority     | Stories | Points | Target Sprints | Dependencies     |
|-----------|------------------------------------|--------------|---------|--------|----------------|------------------|
| EPIC-001  | [Epic Name]                        | Must Have    | [N]     | [N]    | Sprints 1–2    | None             |
| EPIC-002  | [Epic Name]                        | Must Have    | [N]     | [N]    | Sprints 2–4    | EPIC-001         |
| EPIC-003  | [Epic Name]                        | Should Have  | [N]     | [N]    | Sprints 4–6    | EPIC-002         |

## 5. Detailed Epics & Stories

### Epic 1: [Epic Name] ([Priority])

**Business Value**: [Description]  
**Risk if Delayed**: [High / Medium / Low]  
**Key Dependencies**: [Other Epics or external]

#### Story-001: [Story Title]
**As a** [Persona]  
**I want** [Capability]  
**So that** [Business or User Value]

**Acceptance Criteria** (BDD format):
- Given [context], When [action], Then [expected outcome]
- Given [context], When [action], Then [expected outcome]

**Technical / Non-Functional Requirements**:
- [Security / Sovereignty / Resilience requirement]
- [Performance / Scalability requirement]

**Story Points**: [N]  
**Priority**: Must Have / Should Have / Could Have  
**Target Sprint**: [N]  
**Dependencies**: [Story IDs]

**Traceability**:
- Requirement: [FR-XXX / NFR-XXX]
- HLD / ADR: [Reference]
- Risk: [RISK-XXX]

[Repeat for all stories in the Epic]

## 6. Non-Functional Requirements (NFR) Backlog

| NFR ID    | Category              | Description                                      | Related Stories | Priority | Target Sprint |
|-----------|-----------------------|--------------------------------------------------|-----------------|----------|---------------|
| NFR-001   | Security              | [e.g. All data must be encrypted at rest using AES-256] | Story-XXX       | Must Have| 1             |
| NFR-002   | Resilience            | [e.g. RTO of 4 hours and RPO of 15 minutes]      | Story-XXX       | Must Have| 2             |
| NFR-003   | Accessibility         | [WCAG 2.2 AA compliance for all user interfaces] | Story-XXX       | Must Have| 1             |
| NFR-004   | Sovereignty           | [All data must reside in HCF Strategic regions]  | Story-XXX       | Must Have| 1             |

## 7. High-Level Sprint Plan (First 4–6 Sprints)

| Sprint | Theme                        | Focus Areas                          | Estimated Points | Key Risks / Dependencies          |
|--------|------------------------------|--------------------------------------|------------------|-----------------------------------|
| 1      | Foundation                   | Core infrastructure & security       | [N]              | [Risks]                           |
| 2      | [Theme]                      | [Focus]                              | [N]              | [Risks]                           |
| 3      | [Theme]                      | [Focus]                              | [N]              | [Risks]                           |
| 4      | [Theme]                      | [Focus]                              | [N]              | [Risks]                           |

## 8. Backlog Maintenance & Next Steps

**Recommended Backlog Refinement Cadence**:
- Weekly: Refine next 2 sprints
- Bi-weekly: Groom backlog beyond 2 sprints
- Monthly: Reassess epic priorities with stakeholders

**Immediate Next Steps**:
1. Product Owner and team to review and refine stories
2. Conduct story pointing session with delivery team
3. Validate acceptance criteria with users / subject matter experts
4. Confirm Definition of Done with Architecture and Security teams

---

**Compliance Disclaimer**  
This document was generated by an AI architecture assistant as an internal backlog development tool. All User Stories and acceptance criteria should be reviewed and refined by the Product Owner and delivery team before being used for sprint planning.

**AI-Generated Content Warning**  
Story points, sprint allocations, and technical constraints are estimates. They must be validated and adjusted by the delivery team based on actual velocity and capacity.

---

> **Generated by**: NinjArchi Documentation Pipeline  
> **Region / Framework**: Australia (DTA Digital Service Standard / Agile Delivery)  
> **Command**: `/ninjarchi.backlog`  
> **Document Version**: [VERSION]  
> **Assessment Type**: Internal Agile Product Backlog Generation
