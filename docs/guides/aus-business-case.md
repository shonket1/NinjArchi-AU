# Strategic Business Case (Commonwealth Business Case Model) Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

> [!WARNING]
> **Legal & Compliance Disclaimer**
> NinjArchi is an AI-assisted acceleration tool, not a substitute for certified legal or architectural compliance. All AI-generated outputs must be thoroughly reviewed by human experts. Regulatory standards (IRAP, APRA, SOCI, TGA) evolve constantly; users are responsible for verifying outputs against the latest official policy dates and frameworks from the authoritative government portals.

`/ninjarchi.sbc` generates a Strategic Business Case (SBC) aligned with the **Australian Government Commonwealth Business Case model** and **Commonwealth Procurement Rules (CPRs)**.

---

## The Commonwealth Business Case Model

| Case | Focus | NinjArchi Commands |
|------|-------|-----------------|
| **Strategic** | Alignment with government policy and agency goals | `/ninjarchi.principles`, `/ninjarchi.story` |
| **Economic** | Value for money and social/economic benefits | `/ninjarchi.evaluate`, `/ninjarchi.research` |
| **Commercial** | Sourcing strategy and marketplace feasibility | `[DELETED: USE /ninjarchi.buyict]`, `/ninjarchi.gcloud-search` |
| **Financial** | Affordability, budget cycles (FY), and funding | `/ninjarchi.plan`, `/ninjarchi.finops` |
| **Management** | Delivery capability, risk management, and governance | `/ninjarchi.stakeholders`, `/ninjarchi.risk` |

---

## Command

```bash
/ninjarchi.sbc Create Strategic Business Case for <project>
```

Output: `projects/<id>/NRC-<id>-SBC-v1.0.md`

## Tier 10 (Regulated Industry) Governance & Regulated Industry Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines depending on the enterprise sector:

### New 2026 Features (NSW Treasury TPG24-29 Alignment)
*   **Executive Dashboard & Board Summary**: Generates a sign-off ready Executive Dashboard tracking Risk Tier, DAF Gates, DRF eligibility, and Net Zero Procurement Scope 1-3 impact.
*   **7% Real Discount Rate**: Strictly calculates TCO and NPV at the NSW Treasury mandated 7% rate (replacing the Australian 3.5% Green Book standard).
*   **Rigorous Options Analysis**: Forces the AI to generate exactly 4 options (Do Nothing, Minimal Viable, Preferred, Alternative) with independent Phase 1 Logic Models.
*   **NinjArchi Ecosystem Traceability**: Hard-links the output to the parent `na.risk`, `na.hld-review`, and `na.au-essential8` records.

### Sector-Specific Compliance
- **GovTech Core (DTA/IRAP)**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones and IRAP PROTECTED isolation for sensitive data.
- **Financial Services (APRA)**: Mandates CPS 230 "Severe but Plausible" resilience modelling and 4th-party concentration risk tracking.
- **Critical Infrastructure (SOCI)**: Evaluates CIRMP risk mappings and 12-hour cyber reporting readiness.

