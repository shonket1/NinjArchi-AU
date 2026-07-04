# Executable Project Plan & Sprint Schedule

> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.plan`
> **Frameworks**: SAFe / PRINCE2 Agile | DTA DSS v2.0 | NSW DAF

## 1. Executive Summary & Delivery Methodology
**Project**: [Project Name]
[Executive summary of the execution plan. Detail the methodology (e.g., 2-week Sprints nested in DSS phases) and the overall time to market.]

---

## 2. NinjArchi Traceability & Ecosystem Linkage
| Artefact | ID / Link | Conformance Status | Notes |
|----------|-----------|--------------------|-------|
| **Roadmap** | [Link to na.roadmap] | [Aligned / Deviates] | [Plan aligns with high-level timeline constraints] |
| **Backlog** | [Link to na.backlog] | [Aligned / Deviates] | [Epics mapped directly to Sprint schedule] |
| **FinOps** | [Link to na.finops] | [Aligned / Deviates] | [Burn rate mapped to delivery Sprints] |

---

## 3. Visual Delivery Schedule (Critical Path)
*Gantt chart mapping DSS phases, major Epics, and Gateway Review checkpoints.*

```mermaid
gantt
    title Delivery Schedule: [Project Name]
    dateFormat  YYYY-MM-DD
    axisFormat  %m-%d

    section Discovery
    User Research & Design   :active, disc1, 2026-07-01, 14d
    SBC & Gateway 1          :crit, gate1, after disc1, 7d

    section Alpha (Prototyping)
    Sprint 1: Landing Zone   :alpha1, after gate1, 14d
    Sprint 2: Core Identity  :alpha2, after alpha1, 14d
    Gateway 2 (Readiness)    :crit, gate2, after alpha2, 7d

    section Beta (MVP Build)
    Sprint 3: API Dev        :beta1, after gate2, 14d
    Sprint 4: UI & Front-end :beta2, after beta1, 14d
    IRAP Assessment & ATO    :crit, ato, after beta2, 14d
```

---

## 4. Detailed Phase & Sprint Schedule
*Sprint-by-Sprint breakdown of the Epics from `na.backlog`.*

### Phase: Alpha (Prototyping & Risk Mitigation)
**Objective**: Build out the riskiest architectural components to prove viability.

| Sprint | Dates | Assigned Epics / Deliverables | Key Dependencies / Blockers |
|--------|-------|-------------------------------|-----------------------------|
| **Sprint 1** | [Date Range] | `[E-01]` - Deploy Sovereign Landing Zone | Needs `na.buyict` panel contract signed |
| **Sprint 2** | [Date Range] | `[E-02]` - Entra ID SSO Integration | Needs Cyber Architecture approval |
| **Buffer** | [Date Range] | **NSW Gateway Review (Gate 2)** | *Project pauses for 1 week for formal assurance* |

### Phase: Beta (Minimum Viable Product)
**Objective**: Develop the full MVP for a limited public release.

| Sprint | Dates | Assigned Epics / Deliverables | Key Dependencies / Blockers |
|--------|-------|-------------------------------|-----------------------------|
| **Sprint 3** | [Date Range] | `[E-03]` - Develop Core Application Logic | None |
| **Sprint 4** | [Date Range] | `[E-04]` - UI & Front-end (WCAG 2.2 AA) | Usability testing results required |
| **Sprint 5** | [Date Range] | **IRAP Assessment & Penetration Testing** | *Critical path: ATO required to proceed* |

---

## 5. Resource & Governance Rituals
*Operating rhythm required to maintain execution velocity.*

- **Sprint Planning**: [Every alternate Monday, 9:00 AM]
- **Daily Standup**: [Daily, 9:30 AM]
- **Showcase / Sprint Review**: [Every alternate Friday, 2:00 PM]
- **Steering Committee (SteerCo)**: [Monthly, 1st Thursday]
- **Risk Review**: [Fortnightly review of `na.risk` register]

---

## 6. Risk Mitigation & Assurance Buffers
*Time built into the schedule specifically to handle Australian government compliance.*

- **IRAP / Security Buffer**: [e.g., 2 weeks allocated in Sprint 5 specifically to remediate penetration test findings before ATO.]
- **Gateway Review Buffer**: [e.g., 1 week allocated between Alpha and Beta to prep documentation and handle the independent review.]

---
**Approval**
*This plan has been generated to execute the Epics defined in `na.backlog`.*
