# Technology Research Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.research` investigates market, SaaS, open-source, and government marketplace options to support build vs buy decisions.

> **Agent Architecture**: This command delegates to the `ninjarchi-research` autonomous agent. The agent runs as a subprocess with its own context window, performing dozens of WebSearch and WebFetch calls for vendor pricing, reviews, and compliance data without polluting your main conversation. The slash command launches the agent and relays its summary back to you.

---

## Scenario Matrix

| Scenario | Prompt seed | Focus |
|---------|-------------|-------|
| Build vs buy | “Research options for <capability> and recommend build vs buy” | Compares custom development vs product |
| Supplier shortlist | “Research BuyICT Cloud Services Panel for <need> including pricing tiers” | Public sector supplier discovery |
| Standards review | “Research regulatory obligations for <domain>” | Highlights policies, certifications, compliance |
| Migration | “Research tooling to migrate from <legacy> to <target>” | Guides modernisation approaches |
| Risk investigation | “Research security/operational risks for <technology>” | Informs risk register and mitigations |

Add constraints (budget, data residency, clearance) in the prompt for tailored results.

---

## Command

```bash
/ninjarchi.research Research <topic> for <project>
```

Outputs: `projects/<id>/NRC-<id>-RSCH-v1.0.md` plus optional CSV of suppliers.

> **Auto-versioning**: Re-running this command when a document already exists automatically increments the version (minor for refreshed content, major for changed scope) instead of overwriting.

---

## Output Highlights

- Option catalogue with pros, cons, pricing, support model.
- Alignment to requirements and principles.
- Risk considerations (lock-in, data sovereignty, accessibility).
- Recommendation with rationale and next steps (PoC, procurement, or custom build).

---

## Follow-on Actions

- Feed supplier data into `/ninjarchi.sow` and `/ninjarchi.evaluate`.
- Update Wardley Maps with evolution stage insights.
- Add identified risks to `/ninjarchi.risk` and mitigations to project backlog.
- Cite findings in business case and design reviews.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

