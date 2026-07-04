# Agile Delivery Backlog & Governance

> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.backlog`
> **Frameworks**: DTA Digital Service Standard v2.0 | Digital Experience Policy | NSW DAF

## 1. Executive Summary & Delivery Approach
**Project**: [Project Name]
[Executive summary of the agile delivery approach. Are we using Scrum or Kanban? What is the estimated velocity or number of sprints required to deliver MVP?]

---

## 2. NinjArchi Traceability & Ecosystem Linkage
| Artefact | ID / Link | Conformance Status | Notes |
|----------|-----------|--------------------|-------|
| **Business Case** | [Link to na.sbc] | [Aligned / Deviates] | [Validates if Epics map to funded business outcomes] |
| **Requirements** | [Link to na.req] | [Aligned / Deviates] | [Validates functional traceability] |
| **Architecture** | [Link to na.hld-review] | [Aligned / Deviates] | [Validates technical constraints in Definition of Done] |
| **Sovereignty** | [Link to na.au-data-sovereignty]| [Aligned / Deviates] | [Mandatory security NFRs and HCF regions] |
| **Cyber Risk** | [Link to na.cps-234] | [Aligned / Deviates] | [Validates Resilience NFRs] |
| **Procurement**| [Link to na.buyict] | [Aligned / Deviates] | [Validates COTS and vendor epics] |

---

## 3. Delivery Sequencing & DRF/Gateway Readiness
*Sequencing of work mapped against formal Gateway Review and funding milestones.*

- **Delivery Phasing**: [e.g., Alpha/Beta/Live phases aligned with DSS]
- **Gateway Readiness**: [e.g., Target Gate 3 by Q3 2026]
- **TCO Compliance Uplift**: [e.g., 15% effort premium applied to account for IRAP PROTECTED controls]
- **Major Dependencies**: [List critical path blockers]

---

## 4. Global Definition of Done (DoD)
*Criteria that MUST be met for every User Story before it can be closed.*

- [ ] Code is peer-reviewed and merged to `main`.
- [ ] Unit tests pass with >80% coverage.
- [ ] **Accessibility**: UI components meet **WCAG 2.2 AA/AAA** (DTA DSS requirement).
- [ ] **Security**: Passes SAST/DAST scanning with zero Critical/High vulnerabilities (IRAP PROTECTED).
- [ ] **FinOps**: Unit Economics tracking tags applied to all provisioned infrastructure.
- [ ] **Audit/Evidence**: Implementation evidence captured for Gateway/ATO review.

---

## 5. Epics Overview & Sequencing
*Grouping of major deliverables, ordered by implementation sequence.*

| Epic ID | Epic Name | Description | Priority | Parent Req ID |
|---------|-----------|-------------|----------|---------------|
| `E-01` | [e.g., Sovereign Identity] | [Implement Entra ID SSO & RBAC with APP 1 audit logs] | [P1 - High] | [REQ-SEC-01] |
| `E-02` | [Epic 2] | [Desc] | [P2 - Med] | [REQ-ID] |

---

## 6. Detailed User Stories & BDD Acceptance Criteria

### Epic `E-01`: [Epic Name]
*Context: [Brief context for this epic]*

#### `US-01.01`: [Story Title]
- **User Story**: As a `[Persona]`, I want to `[Action]`, so that `[Benefit/Value]`.
- **Traceability**: [Maps to REQ-XX, HLD-YY]
- **Architectural Constraints**: [e.g., Must use KMS for encryption at rest in ap-southeast-4]
- **Acceptance Criteria (BDD)**:
  - `Scenario 1`: [Scenario Name]
    - `Given` [Context or pre-condition]
    - `When` [Event or action]
    - `Then` [Measurable outcome or state change]
  - `Scenario 2`: [Negative test or edge case]
    - `Given` ... `When` ... `Then` ...

*(Repeat for all identified Epics and Stories)*

---

## 7. Non-Functional Requirement (NFR) Backlog
*Security, Performance, Resilience, and Sovereignty stories that cross-cut functional epics.*

| NFR ID | Category | Requirement (User Story format) | Acceptance Criteria | Target Standard |
|--------|----------|---------------------------------|---------------------|-----------------|
| `NFR-01` | [Resilience] | [As a System Admin, I want the DB to failover across AZs in < 60s, so that RTO is met.] | [Given DB primary fails, When checked, Then secondary is active in < 60s] | [APRA CPS 230] |
| `NFR-02` | [Security] | [As a Security Lead, I want all data encrypted, so that IRAP PROTECTED is met.] | [Given data at rest, Then encrypted via CMK] | [ISM PROTECTED] |
| `NFR-03` | [Sovereignty]| [As a Gov Sponsor, I want all data in HCF regions, so that CLOUD Act is avoided.] | [Given deployment, Then confined to ap-southeast-4] | [HCF Strategic] |
