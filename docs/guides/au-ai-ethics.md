# Australian Government AI Playbook — NinjArchi Reference Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

This guide maps the [Policy on the responsible use of AI in government](https://www.dta.gov.au/help-and-advice/technology-and-data/artificial-intelligence/policy-responsible-use-ai-government) to NinjArchi commands and artefacts. It ensures Australian Government projects deploy AI safely, ethically, and in compliance with DTA and APS requirements.

---

## The AI Lifecycle

NinjArchi supports the AI lifecycle as defined in the Australian Government policy:

| Phase | Activity | NinjArchi Command / Artefact |
|-------|----------|---------------------------|
| **Identify** | Define business problem and AI potential | `/ninjarchi.story`, `/ninjarchi.stakeholders` |
| **Assess** | Conduct AI ethics and privacy assessments | `/ninjarchi.au-ai-ethics`, `/ninjarchi.pia` |
| **Design** | Human-centred design and technical architecture | `/ninjarchi.diagram`, `/ninjarchi.data-model` |
| **Develop** | Build or procure AI capabilities | `/ninjarchi.buyict`, `/ninjarchi.evaluate` |
| **Test** | Bias testing, accuracy, and security assurance | `/ninjarchi.au-ai-ethics`, `/ninjarchi.au-essential8` |
| **Deploy** | Service launch and transparency statement | `/ninjarchi.atrs`, `/ninjarchi.operationalize` |
| **Monitor** | Performance tracking and drift detection | `/ninjarchi.servicenow`, `/ninjarchi.au-ai-ethics` (updated) |

---

## Core Assurance Artefacts

When delivering AI for the Australian Government, use these commands to generate mandatory evidence:

| Command | Artefact Name | Mandatory When... |
|---------|---------------|-------------------|
| `/ninjarchi.au-ai-ethics` | AI Ethics & Assurance Assessment | The project uses AI in government service delivery |
| `/ninjarchi.pia` | Privacy Impact Assessment (PIA) | AI processes personal information (APP compliance) |
| `/ninjarchi.atrs` | AI Transparency Statement | Algorithmic tools influence decisions about people |
| `/ninjarchi.au-essential8` | Secure Assessment (Essential Eight) | Hosting or deploying AI infrastructure |

---

## Policy Principles Alignment

| Principle | NinjArchi Evidence |
|-----------|-----------------|
| **Human-centricity** | `/ninjarchi.au-ai-ethics` (Section 5.3 Human Rights) |
| **Privacy & Security** | `/ninjarchi.pia` (APP compliance), `/ninjarchi.au-essential8` |
| **Fairness** | `/ninjarchi.au-ai-ethics` (Section 6: Bias & Discrimination) |
| **Transparency** | `/ninjarchi.atrs` (AI Transparency Statement) |
| **Accountability** | `/ninjarchi.stakeholders` (SRO and AI Lead roles) |

---

## Compliance Checklist

- [ ] SRO (Senior Responsible Officer) appointed for the AI system.
- [ ] AI Ethics Assessment completed against Australia's AI Ethics Principles.
- [ ] AI Transparency Statement published on agency website (if required).
- [ ] Privacy Impact Assessment (PIA) completed and signed off.
- [ ] Bias and fairness testing conducted and results documented.
- [ ] Human-in-the-loop oversight mechanisms established.
- [ ] Regular performance monitoring plan in place.

---

## References

- [Policy on the responsible use of AI in government](https://www.dta.gov.au/help-and-advice/technology-and-data/artificial-intelligence/policy-responsible-use-ai-government)
- [Australia's AI Ethics Principles](https://www.industry.gov.au/publications/australias-artificial-intelligence-ethics-framework)
- [Voluntary AI Safety Standard](https://www.industry.gov.au/publications/voluntary-ai-safety-standard)
- [DTA AI Guidance](https://www.dta.gov.au/help-and-advice/technology-and-data/artificial-intelligence)

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

