# Executive Delivery Roadmap

> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.roadmap`
> **Frameworks**: DTA DSS v2.0 | NSW DAF Gateway Reviews | Digital Restart Fund (DRF)

## 1. Board / Accountable Authority Summary
**Project**: [Project Name]
> "As the Principal Delivery Director, I endorse this roadmap. It aligns the strategic intent with the DTA Digital Service Standard v2.0 and provisions the necessary assurance checkpoints (DAF/Gateway Reviews) to safely unlock the Digital Restart Fund (DRF) funding tranches."

---

## 2. Executive Timeline & Milestone Summary
[Executive summary of the delivery roadmap. State the target Go-Live date and the major phases required to get there. Must be suitable for a Project Board or Steering Committee.]

**Target Go-Live Date**: [Q4 2026]
**Estimated Duration**: [X Months]

---

## 3. Visual Timeline (Critical Path)
*Gantt chart mapping DSS phases, major Epics, and Gateway Review checkpoints.*

```mermaid
gantt
    title Delivery Schedule: [Project Name]
    dateFormat  YYYY-MM-DD
    axisFormat  %m-%d

    section Discovery
    User Research & Needs    :active, disc1, 2026-07-01, 14d
    SBC & Gateway 1          :crit, gate1, after disc1, 7d

    section Alpha (Prototyping)
    Epic 1: Landing Zone     :alpha1, after gate1, 30d
    Gateway 2 & DRF Tranche  :crit, gate2, after alpha1, 7d

    section Beta (MVP Build)
    Epic 2: Core Build       :beta1, after gate2, 45d
    IRAP Assessment & ATO    :crit, ato, after beta1, 21d
    Gateway 3 (Pre-Live)     :crit, gate3, after ato, 7d
```

---

## 4. NinjArchi Traceability & Ecosystem Linkage
| Artefact | ID / Link | Conformance Status | Notes |
|----------|-----------|--------------------|-------|
| **Strategy** | [Link to na.strategy] | [Aligned / Deviates] | [Roadmap delivers the target state vision] |
| **Backlog** | [Link to na.backlog] | [Aligned / Deviates] | [Epics mapped directly to phases] |
| **Procurement**| [Link to na.buyict] | [Aligned / Deviates] | [Market lead times built into Discovery] |
| **Risk** | [Link to na.risk] | [Aligned / Deviates] | [Extreme risks tested early in Alpha] |

---

## 5. Phased Delivery Plan (DSS v2.0)
*Delivery sequenced according to the DTA Digital Service Standard.*

### Phase 1: Discovery (User Needs & Market Assessment)
- **Goal**: Understand the problem space, define user journeys, and engage the market.
- **Key Deliverables**:
  - `[Epic-ID]` - [Conduct User Research & Journey Mapping]
  - `[Procurement]` - [Release RFQ via BuyICT Digital Marketplace]
- **Metrics**: [e.g., Target audience demographics captured]

### Phase 2: Alpha (Prototyping & Risk Mitigation)
- **Goal**: Build prototypes to test the riskiest assumptions (e.g., integration, sovereignty).
- **Key Deliverables**:
  - `[Epic-ID]` - [Deploy Landing Zone & VPC Endpoints]
  - `[Compliance]` - [Initial AIAF assessment for any AI components]

### Phase 3: Beta (Minimum Viable Product / Public Release)
- **Goal**: Build a fully functional, secure, accessible service for a limited public audience.
- **Key Deliverables**:
  - `[Epic-ID]` - [Develop Core Application Logic]
  - `[Security]` - [Conduct IRAP Assessment & Penetration Testing]
- **Metrics**: [Must pass WCAG 2.2 AA accessibility audit]

### Phase 4: Live (Sustainable Operations)
- **Goal**: Transition to BAU, optimize FinOps, and decommission legacy systems.
- **Key Deliverables**:
  - `[FinOps]` - [Enable automated scaling and DR failover]
  - `[Decom]` - [Turn off legacy on-prem servers to realize TCO reduction]

---

## 6. Risk & Assurance Checkpoint Summary
*Mandatory assurance checkpoints required to proceed through phases.*

| Milestone | Target Date | DSS Phase | Requirement to Proceed | Target Artifact |
|-----------|-------------|-----------|------------------------|-----------------|
| **Gate 1 (SBC)** | [Date] | Pre-Discovery | Approved `na.sbc` | `na.sbc` |
| **Gate 3 (Readiness)** | [Date] | End of Alpha | Approved `na.hld-review` & `na.risk` | `na.hld-review` |
| **ATO / IRAP Sign-off** | [Date] | End of Beta | IRAP PROTECTED Assessor Letter | `na.au-irap` |
| **Gate 4/5 (Benefits)** | [Date] | Live (+6 mos) | Benefits Realisation Report | `na.sbc` |

---

## 7. Funding & DRF Tranche Alignment
*Mapping of phases to explicit funding releases.*

| Phase | Funding Source | Tranche Amount | Release Trigger |
|-------|----------------|----------------|-----------------|
| Discovery | SBC / OPEX | [$Xm] | SBC Approval |
| Alpha | DRF Seed | [$Xm] | Gate 1 Pass |
| Beta | DRF Build | [$Xm] | Gate 3 Pass |
| Live | Agency BAU | [$Xm] | ATO Sign-off |

---

## 8. Critical Path & Major Dependencies
*Bottlenecks that could derail the timeline or delay funding.*

1. **[e.g., BuyICT Procurement Lead Time]**: [If panel negotiations exceed 4 weeks, Alpha is delayed.]
2. **[e.g., IRAP Assessor Availability]**: [Must engage assessor in Alpha to avoid ATO delays in Beta.]

---
**Approval**
*This roadmap has been developed in alignment with the DTA Digital Service Standard v2.0.*
