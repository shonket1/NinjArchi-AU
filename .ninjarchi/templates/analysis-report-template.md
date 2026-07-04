# Architecture Governance Analysis Report: [PROJECT_NAME]

> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.analyze`

## Document Control

| Field | Value |
|-------|-------|
| **Document ID** | NRC-[PROJECT_ID]-ANALYSIS-v[VERSION] |
| **Document Type** | Governance Analysis Report |
| **Project** | [PROJECT_NAME] (Project [PROJECT_ID]) |
| **Classification** | [PUBLIC / OFFICIAL / OFFICIAL-SENSITIVE / SECRET] |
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

## Revision History

| Version | Date | Author | Changes | Approved By | Approval Date |
|---------|------|--------|---------|-------------|---------------|
| [VERSION] | [DATE] | NinjArchi AI | Initial creation from `/ninjarchi.analyze` command | PENDING | PENDING |

---

## Executive Summary

**Overall Status**: [✅ Ready / ⚠️ Issues Found / ❌ Critical Issues]

**Key Metrics**:

- Total Requirements: [count]
- Requirements Coverage: [percentage]%
- Critical Issues: [count]
- High Priority Issues: [count]
- Medium Priority Issues: [count]
- Low Priority Issues: [count]

**Recommendation**: [PROCEED / RESOLVE CRITICAL ISSUES FIRST / MAJOR REWORK NEEDED]

---

## Findings Summary

| ID | Category | Severity | Location(s) | Summary | Recommendation |
|----|----------|----------|-------------|---------|----------------|
| R1 | [Category] | [CRITICAL/HIGH/MEDIUM/LOW] | [file:line] | [Summary] | [Action] |
| P1 | [Category] | [CRITICAL/HIGH/MEDIUM/LOW] | [file:line] | [Summary] | [Action] |
| T1 | [Category] | [CRITICAL/HIGH/MEDIUM/LOW] | [file:line] | [Summary] | [Action] |

---

## Requirements Analysis

### Requirements Coverage Matrix

| Requirement ID | Type | Priority | Design Coverage | Tests Coverage | Status |
|----------------|------|----------|-----------------|----------------|--------|
| BR-001 | Business | MUST | [✅/❌] | [✅/❌] | [✅/⚠️/❌] |
| FR-001 | Functional | MUST | [✅/❌] | [✅/❌] | [✅/⚠️/❌] |
| NFR-S-001 | Security | MUST | [✅/❌] | [✅/❌] | [✅/⚠️/❌] |

**Statistics**:

- Total Requirements: [count]
- Fully Covered: [count] ([percentage]%)
- Partially Covered: [count] ([percentage]%)
- Not Covered: [count] ([percentage]%)

### Uncovered Requirements (CRITICAL)

| Requirement ID | Priority | Description | Why Critical |
|----------------|----------|-------------|--------------|
| [REQ-ID] | MUST | [Description] | [Impact] |

---

## Architecture Principles Compliance

| Principle | Status | Evidence | Issues |
|-----------|--------|----------|--------|
| [Principle Name] | [✅ COMPLIANT / ⚠️ PARTIAL / ❌ NON-COMPLIANT] | [Evidence] | [Issues] |

**Critical Principle Violations**: [count]

---

## Stakeholder Traceability Analysis

**Stakeholder Analysis Exists**: [✅ Yes / ❌ No]

**Stakeholder-Requirements Coverage**:

- Requirements traced to stakeholder goals: [percentage]%
- Orphan requirements (no stakeholder justification): [count]
- Requirement conflicts documented and resolved: [✅ Yes / ⚠️ Partial / ❌ No]

**RACI Governance Alignment**:
| Artifact | Role | Aligned with RACI? | Issues |
|----------|------|-------------------|--------|
| [Artifact] | [Role] | [✅ Yes / ❌ No] | [Issues] |

---

## Risk Management Analysis

**Risk Register Exists**: [✅ Yes / ❌ No]

**Risk Coverage**:
| Risk ID | Category | Inherent | Residual | Response | Mitigation in Req? | Mitigation in Design? |
|---------|----------|----------|----------|----------|-------------------|---------------------|
| R-001 | [Category] | [Very High/High/Medium/Low] | [Score] | [4Ts] | [✅/❌] | [✅/❌] |

**High/Very High Risks Requiring Attention**:
| Risk ID | Description | Current Status | Required Action |
|---------|-------------|----------------|-----------------|
| [R-ID] | [Description] | [Status] | [Action] |

---

## Business Case Analysis

**SBC Exists**: [✅ Yes / ❌ No]

**Benefits Traceability**:
| Benefit ID | Description | Stakeholder Goal | Requirements | Measurable? | Status |
|------------|-------------|------------------|--------------|-------------|--------|
| B-001 | [Description] | [Goal ID] | [REQ IDs] | [✅/❌] | [Status] |

**Benefits Coverage**:

- Total benefits: [count]
- Benefits traced to stakeholder goals: [percentage]%
- Benefits supported by requirements: [percentage]%
- Benefits measurable and verifiable: [percentage]%

---

## Australian Government & Regulatory Compliance (if applicable)

### Digital Service Standard (DSS v2.0)

| Digital Service Standard Point | Status | Evidence | Gaps |
|--------------------------------|--------|----------|------|
| 1. Have a clear intent         | [✅/⚠️/❌] | [Evidence] | [Gaps] |
| 2. Know your user              | [✅/⚠️/❌] | [Evidence] | [Gaps] |
| [Continue for all 10 points...] | | | |

**Digital Service Standard Score**: [X]/100 ([percentage]%)

### AI Assurance Framework & Ethics (if AI system)

**AI Assurance Framework Assessment Exists**: [✅ Yes / ❌ No]
**ATRS Record Exists**: [✅ Yes / ❌ No]

### Secure by Design (Essential Eight & ISM)

**SbD Assessment Exists**: [✅ Yes / ❌ No]
**Essential Eight Score**: [X]/8 ([percentage]%)
**ISM Alignment Score**: [X]/100 ([percentage]%)

### APRA CPS 230 (Operational Risk Management)

**CPS 230 Applicability**: [Yes / No]
**Severe but Plausible Scenarios Included**: [✅ Yes / ❌ No]
**Critical Operations Mapped**: [✅ Yes / ❌ No]

### NSW Digital Assurance Framework (DAF)

**DAF Tier Rating**: [Tier 1 / Tier 2 / Tier 3 / Tier 4 / N/A]
**Gateway Readiness**: [🟢 Ready / 🟡 At Risk / 🔴 Blocked]
**Funding/DRF Risk Impact**: [Description of funding risks]

### Procurement & Supply Chain (Net Zero / Modern Slavery)

**Net Zero Procurement Roadmap Aligned**: [✅ Yes / ❌ No]
**Modern Slavery Reporting Present**: [✅ Yes / ❌ No]

---

## Data Model Analysis (if NRC-*-DATA-v*.md exists)

**Data Model Exists**: [✅ Yes / ❌ No]

**Data Requirements Coverage**:
| DR-ID | Entity | Covered in Model? | Privacy Act 1988 (APPs) Basis | Issues |
|-------|--------|-------------------|------------|--------|
| DR-001 | [Entity] | [✅/❌] | [Basis] | [Issues] |

---

## Design Quality Analysis

### HLD Analysis (if exists)

**HLD Exists**: [✅ Yes / ❌ No]

| Aspect | Status | Issues |
|--------|--------|--------|
| Requirements Coverage | [percentage]% | [Issues] |
| Principles Alignment | [✅/⚠️/❌] | [Issues] |
| Security Architecture | [✅/⚠️/❌] | [Issues] |
| Integration Design | [✅/⚠️/❌] | [Issues] |

### DLD Analysis (if exists)

**DLD Exists**: [✅ Yes / ❌ No]

| Aspect | Status | Issues |
|--------|--------|--------|
| HLD Alignment | [✅/⚠️/❌] | [Issues] |
| Implementation Detail | [✅/⚠️/❌] | [Issues] |
| Test Coverage | [✅/⚠️/❌] | [Issues] |

---

## Detailed Findings

### Critical Issues

#### [FINDING-ID]: [Finding Title]

**Severity**: 🔴 CRITICAL
**Category**: [Requirements Quality / Principles Alignment / Traceability / AU Gov Compliance / etc.]
**Location**: [file:line or artifact reference]

**Description**:
[Detailed description of the issue]

**Impact**:
[What happens if this is not addressed]

**Recommendation**:
[Specific action to resolve]

**Evidence**:

- [Evidence 1]
- [Evidence 2]

---

### High Priority Issues

[Repeat structure for HIGH severity findings]

---

### Medium Priority Issues

[Repeat structure for MEDIUM severity findings]

---

### Low Priority Issues

[Repeat structure for LOW severity findings]

---

## Recommendations Summary

### Immediate Actions (Before Procurement/Implementation)

1. **[Action 1]**: [Description] - Addresses [FINDING-ID]
2. **[Action 2]**: [Description] - Addresses [FINDING-ID]
3. **[Action 3]**: [Description] - Addresses [FINDING-ID]

### Short-term Actions (Within 2 weeks)

1. **[Action 1]**: [Description]
2. **[Action 2]**: [Description]

### Medium-term Actions (Within 1 month)

1. **[Action 1]**: [Description]
2. **[Action 2]**: [Description]

---

## Appendix A: Artifacts Analyzed

| Artifact | Location | Last Modified | Status |
|----------|----------|---------------|--------|
| Architecture Principles | `projects/000-global/NRC-000-PRIN-v*.md` | [Date] | [✅ Analyzed / ❌ Not Found] |
| Stakeholder Drivers | `projects/[project]/NRC-*-STKE-v*.md` | [Date] | [✅ Analyzed / ❌ Not Found] |
| Requirements | `projects/[project]/NRC-*-REQ-v*.md` | [Date] | [✅ Analyzed / ❌ Not Found] |
| Risk Register | `projects/[project]/NRC-*-RISK-v*.md` | [Date] | [✅ Analyzed / ❌ Not Found] |
| SBC | `projects/[project]/NRC-*-SBC-v*.md` | [Date] | [✅ Analyzed / ❌ Not Found] |
| Data Model | `projects/[project]/NRC-*-DATA-v*.md` | [Date] | [✅ Analyzed / ❌ Not Found] |
| HLD | `projects/[project]/vendors/[vendor]/hld-v1.md` | [Date] | [✅ Analyzed / ❌ Not Found] |
| DLD | `projects/[project]/vendors/[vendor]/dld-v1.md` | [Date] | [✅ Analyzed / ❌ Not Found] |
| Digital Service Standard Assessment | `projects/[project]/NRC-*-DSS-*.md` | [Date] | [✅ Analyzed / ❌ Not Found] |
| Traceability Matrix | `projects/[project]/NRC-*-TRAC-*.md` | [Date] | [✅ Analyzed / ❌ Not Found] |

---

## Appendix B: Analysis Methodology

**Analysis Date**: [DATE]
**Analyzed By**: NinjArchi `/ninjarchi.analyze` command

**Checks Performed**:

- Requirements completeness and quality
- Architecture principles compliance
- Stakeholder traceability
- Risk coverage and mitigation
- Business case alignment
- Australian Government compliance (if applicable)
- Design quality (HLD/DLD)

**Severity Classification**:

- 🔴 **CRITICAL**: Blocks procurement/implementation, must resolve immediately
- 🟠 **HIGH**: Significant risk, resolve before major milestones
- 🟡 **MEDIUM**: Should be addressed, can proceed with caution
- 🟢 **LOW**: Minor issues, address when convenient

## External References

> This section provides traceability from generated content back to source documents.
> Follow citation instructions in the project's citation reference guide.

### Document Register

| Doc ID | Filename | Type | Source Location | Description |
|--------|----------|------|-----------------|-------------|
| *None provided* | — | — | — | — |

### Citations

| Citation ID | Doc ID | Page/Section | Category | Quoted Passage |
|-------------|--------|--------------|----------|----------------|
| — | — | — | — | — |

### Unreferenced Documents

| Filename | Source Location | Reason |
|----------|-----------------|--------|
| — | — | — |

---

**Generated by**: NinjArchi `/ninjarchi.analyze` command
**Generated on**: [DATE]
**NinjArchi Version**: [VERSION]
**Project**: [PROJECT_NAME]
**Model**: [AI_MODEL]


---
> **Compliance Disclaimer**: This document was generated by an AI assistant as an acceleration tool. It does not constitute certified legal, security, or architectural advice. Regulatory frameworks (IRAP, APRA, SOCI, TGA, Privacy Act) evolve rapidly. A certified human expert must review and validate this output against the latest official government policy before submission to any formal governance or audit board.
