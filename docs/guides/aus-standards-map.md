# Australian Government Digital Policy & Standards Map

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

This reference maps the major Australian Government functional standards, digital policies, and assurance frameworks that apply to technology-enabled services. It highlights how top-level **DTA policies** and **Finance standards** drive the application of specific guidance such as the **Digital Service Standard**, **Essential Eight**, **AI Assurance Framework**, and security, commercial, and finance controls.

---

## Relationship Overview

```mermaid
flowchart TD
    GOV_AUS["Australian Government<br/>Governance"]

    GOV_AUS --> DTA["Digital Transformation Agency<br/>(DTA)"]
    GOV_AUS --> FINANCE["Department of<br/>Finance"]
    GOV_AUS --> ASD["Australian Signals<br/>Directorate (ASD)"]
    GOV_AUS --> OAIC["Office of the Australian<br/>Information Commissioner"]

    ASD --> ISM["Information Security<br/>Manual (ISM)"]
    ASD --> E8["Essential Eight<br/>Maturity Model"]
    ASD --> IRAP["IRAP Assessment<br/>Framework"]

    DTA --> DSS["Digital Service Standard<br/>(13 Points)"]
    DTA --> AI_POLICY["Policy on responsible use<br/>of AI in government"]
    DTA --> CLOUD_POLICY["Secure Cloud Strategy"]
    DTA --> SPEND_CONTROLS["Digital & ICT<br/>Investment Oversight"]

    FINANCE --> CPR["Commonwealth<br/>Procurement Rules"]
    FINANCE --> RM_GUIDE["Resource Management<br/>Guides (RMG)"]
    FINANCE --> DATA_STRATEGY["Australian Data Strategy"]

    OAIC --> PRIVACY_ACT["Privacy Act 1988<br/>(APPs)"]
    OAIC --> PIA_GUIDE["Privacy Impact<br/>Assessment Guide"]

    DSS --> GATE_ASSESSMENT["Discovery / Alpha / Beta / Live<br/>Gate Assessments"]
    AI_POLICY --> AIAF["AI Assurance<br/>Framework"]
    AIAF --> ATRS["AI Transparency<br/>Statement"]

    CPR --> BUY_ICT["BuyICT<br/>Digital Marketplace"]
    ASD --> Essential Eight["Cyber Assessment<br/>Framework (Essential Eight)"]
```

---

## Lifecycle Application

| Delivery Stage | Mandatory / Expected Standards | Key Artefacts |
|----------------|--------------------------------|---------------|
| **Discovery** | DTA Digital Service Standard (Points 1-3), Finance CPRs, Australian Data Strategy | Problem definition, stakeholder analysis, risk register, data strategy alignment |
| **Alpha** | Digital Service Standard (Points 4-9), Secure Cloud Strategy, Secure by Design (context) | Alpha gate preparation, architecture principles, PIA screening, sourcing strategy |
| **Beta** | Digital Service Standard (full 13 points), Essential Eight maturity (Level 1+), ISM alignment, IRAP assessment | Beta gate evidence, detailed design reviews, BuyICT evaluation, security SSP |
| **Live** | Ongoing DSS adherence, Cyber Security Strategy monitoring, AI Assurance (if applicable), ATRS publication | Live service assessment, operational metrics, transparency record, assurance logs |
| **Operations** | Continuous improvement against PSPF, data ethics review, accessibility monitoring (WCAG 2.1) | Service roadmap, quarterly compliance checks, audit trail, lessons learned |

---

## Reference Links

- [DTA Digital Service Standard](https://www.dta.gov.au/help-and-advice/about-digital-service-standard)
- [Policy on the responsible use of AI in government](https://www.dta.gov.au/help-and-advice/technology-and-data/artificial-intelligence/policy-responsible-use-ai-government)
- [Information Security Manual (ISM)](https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/ism)
- [Essential Eight Maturity Model](https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model)
- [Commonwealth Procurement Rules](https://www.finance.gov.au/government/procurement/commonwealth-procurement-rules)
- [Privacy Act 1988 (APPs)](https://www.oaic.gov.au/privacy/australian-privacy-principles)
- [Australian Data Strategy](https://www.finance.gov.au/publications/strategy/australian-data-strategy)
- [Protective Security Policy Framework (PSPF)](https://www.pspf.gov.au/)

Use this map when planning Australian Government digital or AI services to ensure the correct policies, approvals, and evidence are in scope from the outset.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

