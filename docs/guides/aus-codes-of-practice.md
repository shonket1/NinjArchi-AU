# Australian Government Codes of Practice Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

This guide centralizes the various **Codes of Practice** and functional standards that apply to Australian Government technology, digital, and data projects.

---

## The Primary Code: DTA Digital Service Standard

The 13-point [Digital Service Standard](https://www.dta.gov.au/help-and-advice/about-digital-service-standard) is the foundation for all Australian Government digital delivery.

### Key Points for Architects

- **Point 4**: Understand tools and systems (Architecture)
- **Point 5**: Make it secure (Security)
- **Point 7**: Use open standards and common platforms (Reuse)
- **Point 10**: Test the service (Quality)

---

## Supporting Codes and Standards

| Code / Standard | Focus Area | Agency |
|-----------------|------------|--------|
| **AI Assurance Framework** | Responsible AI use | DTA |
| **Essential Eight** | Cyber security baseline | ACSC / ASD |
| **ISM (Information Security Manual)** | Technical security controls | ASD |
| **Australian Data Strategy** | Data governance and use | Finance |
| **Commonwealth Procurement Rules** | Sourcing and value-for-money | Finance |
| **WCAG 2.1 Level AA** | Digital accessibility | DTA |

---

## NinjArchi Mapping

- `/ninjarchi.dss` -> Digital Service Standard Assessment
- `/ninjarchi.au-essential8` -> Secure by Design / Essential Eight
- `/ninjarchi.au-ai-ethics` -> AI Assurance Framework
- `/ninjarchi.au-privacy` -> Privacy Impact / APP compliance

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

