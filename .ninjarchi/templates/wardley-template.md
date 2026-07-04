# Strategic Landscape Analysis (Wardley Map)

> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.wardley`
> **Frameworks**: Wardley Mapping | AGA 2025/2026 | TCO Strategy | TPG24-29

## Document Control

| Field | Value |
|-------|-------|
| **Map ID** | NRC-[PROJECT_ID]-WARDLEY-v[VERSION] |
| **Date** | [DATE] |
| **Strategist** | NinjArchi AI (Principal Strategy Consultant) |
| **Linked Artefacts**| [List all NinjArchi links: SBC / ADRs / AIAF] |

---

## 1. Executive Strategic Summary & Key Inertia
**Primary Strategic Pivot**: [e.g., Commoditize identity and focus innovation on GenAI analytics]
[Provide a concise, 3-4 sentence strategic summary. Highlight the core user need, the primary area of strategic inertia, and the most critical "Build vs. Buy" recommendation.]

## 2. Wardley Map: Evolution vs Value
**Core User Need**: [Define the ultimate user/customer need anchoring the map]

### 2.1 Textual Map (Accessibility & Auditability)
| Component | Visibility (Y-Axis) | Evolution (X-Axis) | Stage | AGA / Sovereign Status |
|-----------|---------------------|--------------------|-------|------------------------|
| [Name] | [0.0 - 1.0] | [0.0 - 1.0] | [Genesis/Custom/Product/Commodity] | [e.g., HCF Certified Strategic] |

### 2.2 Mermaid Quadrant Visualization
```mermaid
quadrantChart
    title Wardley Map: Evolution vs Value (Visibility)
    x-axis "Genesis / Custom Built" --> "Product / Commodity (Utility)"
    y-axis "Invisible (Backend)" --> "Visible (User Facing)"
    quadrant-1 "Efficiency & Scale (Buy/Consume)"
    quadrant-2 "Core Value & UX (Differentiate)"
    quadrant-3 "Outsource / Cloud (Utility)"
    quadrant-4 "Innovation & R&D (Build)"
    [Component 1]: [x 0.0-1.0], [y 0.0-1.0]
    [Component 2]: [x], [y]
```
*(Note: X-axis represents evolution: 0.0-0.25 Genesis, 0.25-0.5 Custom, 0.5-0.75 Product, 0.75-1.0 Commodity)*

## 3. Evolutionary Analysis & Climatic Forces
### 3.1 2026 Climatic Patterns
- **AI/GenAI Commoditisation**: [How is GenAI pushing components rightward?]
- **Sovereign Cloud (HCF)**: [Impact of data residency constraints]
- **Carbon & Sustainability**: [Scope 1-3 constraints per TPG24-29]
- **First Nations & Inclusion**: [Non-functional map constraints]

### 3.2 Strategic Inertia & Debt
- **[Inertia 1]**: [e.g., "Custom-built identity management. Moving to OIDC/myGovID is blocked by legacy technical debt. Massive CapEx drain."]

## 4. AGA, Reuse & Sovereignty Compliance
- **Digital Marketplace / myGov Mandates**: [Identify components that MUST be consumed as commodities to avoid the 25-40% custom-build premium].
- **NinjArchi Suite Drift**: [Highlight if this map contradicts any linked SBC, ADR, or AIAF outputs].

## 5. Strategic Gameplay & 'Build vs. Buy' Plays
| Strategic Play | Target Component | Action / Pathway | Expected TCO/Strategic Impact |
|----------------|------------------|------------------|-------------------------------|
| **[Commoditize]** | [Component] | [Procure via Digital Marketplace] | [Avoid $500k CapEx, increase OpEx by $50k/yr] |
| **[Innovate]** | [Component] | [Build custom in Genesis space] | [Create unique advantage] |

## 6. Next Steps & NinjArchi Handover
- **[ ] Action 1**: Execute `na.sbc` to secure funding for the Commoditize play.
- **[ ] Action 2**: Execute `na.adr` to formally approve the technology selection for the Innovate play.

---
**Strategy Sign-off**:

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Principal Strategist | | | |
| Enterprise Architect | | | |
