# Australian Government Codes of Practice — NinjArchi Reference Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

This guide maps Department of Finance and Digital Transformation Agency (DTA) codes of practice to NinjArchi commands and artefacts. These publications — informally known as the "Rainbow of Books" — set expectations for evaluation, analytical quality, knowledge asset management, and commercial procurement across government.

---

## The Rainbow of Books

| Book | Publisher | Purpose | NinjArchi Coverage |
|------|-----------|---------|-----------------|
| **Green Book** | Department of Finance | Appraisal and evaluation of policies, programmes, and projects | `/ninjarchi.sbc` (Commonwealth Business Case model), `/ninjarchi.finops` |
| **AS/NZS ISO 31000:2018** | Department of Finance | Risk management principles and concepts | `/ninjarchi.risk` (risk register) |
| **Australian Government Evaluation Guidelines** | Department of Finance | Evaluation design — scoping, designing, and conducting evaluations | `/ninjarchi.sbc` (benefits realisation), `/ninjarchi.plan` |
| **Australian Government Quality Assurance Guidelines** | Department of Finance / Analysis Function | Analytical quality assurance — producing robust analysis | `/ninjarchi.analyze`, `/ninjarchi.data-model` |
| **Australian Government Knowledge Asset Guidelines** | GOTT | Knowledge asset management — identifying, protecting, and exploiting IP | `/ninjarchi.strategy`, `/ninjarchi.principles`, `/ninjarchi.data-model` |

### Commercial Playbooks

| Playbook | Publisher | Purpose | NinjArchi Coverage |
|----------|-----------|---------|-----------------|
| **Sourcing Playbook** | Digital Transformation Agency (DTA) | Procurement strategy, market assessment, should-cost modelling | `/ninjarchi.dos`, `/ninjarchi.sow`, `/ninjarchi.evaluate` |
| **Consultancy Playbook** | Digital Transformation Agency (DTA) | When to use consultants, knowledge transfer, value for money | `/ninjarchi.sow`, `/ninjarchi.research` |
| **DDaT Playbook** | Digital Transformation Agency (DTA) | Digital procurement policy reforms, open standards, interoperability | `/ninjarchi.dos`, `/ninjarchi.dss` |

---

## Australian Government Evaluation Guidelines — Evaluation Design

The [Australian Government Evaluation Guidelines](https://www.gov.au/government/publications/the-magenta-book) provides guidance on designing and conducting evaluations of government policies and programmes.

### Key Concepts

| Concept | Description | NinjArchi Artefact |
|---------|-------------|-----------------|
| **Theory of Change** | Logic model linking inputs → activities → outputs → outcomes → impact | `/ninjarchi.sbc` (Strategic Case, benefits chain) |
| **Proportionality** | Match evaluation effort to spend, risk, and novelty | `/ninjarchi.sbc` (Management Case) |
| **Process evaluation** | Assess how a programme is being implemented | `/ninjarchi.au-dta` |
| **Impact evaluation** | Assess whether the programme caused observed outcomes | `/ninjarchi.sbc` (benefits realisation) |
| **Value-for-money evaluation** | Assess efficiency and cost-effectiveness | `/ninjarchi.finops`, `/ninjarchi.sbc` (Economic Case) |

### When to Apply

- **Discovery/Alpha**: Define evaluation questions and Theory of Change
- **Beta**: Establish baseline data and process evaluation
- **Live**: Conduct impact and value-for-money evaluations
- **Post-implementation**: Benefits realisation review

---

## Australian Government Quality Assurance Guidelines — Analytical Quality Assurance

The [Australian Government Quality Assurance Guidelines](https://www.gov.au/guidance/the-aqua-book) provides guidance on producing quality analysis for government. It defines an analytical lifecycle and quality assurance roles.

### Analytical Lifecycle

| Stage | Description | NinjArchi Artefact |
|-------|-------------|-----------------|
| **Scope** | Define the question and analytical approach | `/ninjarchi.requirements` (analytical requirements) |
| **Design** | Select methods, data sources, assumptions | `/ninjarchi.data-model` (data sources, quality) |
| **Conduct** | Perform the analysis | `/ninjarchi.analyze` |
| **Communicate** | Present findings clearly with caveats | `/ninjarchi.analyze` (output document) |
| **Review** | Independent assurance of the analysis | `/ninjarchi.hld-review` (peer review pattern) |

### QA Roles

| Role | Responsibility |
|------|---------------|
| **Commissioner** | Defines the question and approves the approach |
| **Analyst** | Conducts the analysis and documents methodology |
| **Analytical Assurer** | Independent review of quality and fitness for purpose |

### Verification vs Validation

- **Verification**: Is the analysis error-free? (correct calculations, code, data handling)
- **Validation**: Is the analysis fit for purpose? (answers the right question, appropriate method)

---

## Australian Government Knowledge Asset Guidelines — Knowledge Asset Management

The [Australian Government Knowledge Asset Guidelines](https://www.gov.au/government/publications/knowledge-asset-management-in-government) (v2, March 2024) provides guidance on identifying, valuing, and managing knowledge assets in government.

### Five Knowledge Asset Categories

| Category | Examples | NinjArchi Touch Point |
|----------|---------|-------------------|
| **Research** | Publications, datasets, methodologies | `/ninjarchi.data-model` (data assets) |
| **Data** | Databases, registers, statistical collections | `/ninjarchi.data-model`, `/ninjarchi.data-mesh-contract` |
| **Content** | Digital services, websites, apps | `/ninjarchi.strategy` (digital assets) |
| **Software** | Code, algorithms, AI models | `/ninjarchi.principles` (open source policy) |
| **IP / Know-how** | Patents, trademarks, trade secrets, expertise | `/ninjarchi.principles` (IP/reuse principles) |

### Knowledge Asset Register

Projects creating significant knowledge assets should maintain a register covering:

- Asset description and category
- Owner and steward
- IP protection status (patent, copyright, open source)
- Valuation approach (market-based, cost-based, income-based)
- Exploitation pathway (licensing, spin-out, open publication, partnership)
- Reuse potential for other government departments

---

## Commercial Playbooks — Procurement

The [Sourcing and Consultancy Playbooks](https://www.gov.au/government/publications/the-sourcing-and-consultancy-playbooks) set expectations for government procurement.

### Sourcing Playbook Key Actions

| Action | Description | NinjArchi Artefact |
|--------|-------------|-----------------|
| **Market assessment** | Understand the supplier landscape and capability | `/ninjarchi.research` (market research) |
| **Should-cost modelling** | Estimate realistic costs before procurement | `/ninjarchi.sbc` (Financial Case) |
| **Outcome-based specs** | Define what, not how — focus on outcomes | `/ninjarchi.dos` (outcome description), `/ninjarchi.sow` |
| **Social value** | Minimum 10% weighting in evaluation | `/ninjarchi.evaluate` (evaluation criteria) |
| **SME access** | Ensure opportunities are accessible to SMEs | `/ninjarchi.dos` (lot structure) |
| **KPIs and contract management** | Define measurable performance indicators | `/ninjarchi.sow` (SLA and acceptance criteria) |

### DDaT Playbook Policy Reforms

| Reform | Description | NinjArchi Artefact |
|--------|-------------|-----------------|
| **Open standards** | Use open data and interface standards | `/ninjarchi.principles`, `/ninjarchi.dss` |
| **Interoperability** | Avoid lock-in, ensure portability | `/ninjarchi.hld-review` |
| **Modular contracting** | Break large programmes into smaller contracts | `/ninjarchi.dos` (lot structure) |
| **User-centred** | Procurement driven by user needs | `/ninjarchi.requirements`, `/ninjarchi.au-dta` |

---

## Delivery Lifecycle Mapping

| Phase | Applicable Books | Key NinjArchi Commands |
|-------|-----------------|---------------------|
| **Strategy & Discovery** | Green Book, Australian Government Evaluation Guidelines (evaluation questions), Sourcing Playbook (market assessment) | `/ninjarchi.sbc`, `/ninjarchi.research`, `/ninjarchi.stakeholders` |
| **Alpha** | Australian Government Quality Assurance Guidelines (analytical design), Australian Government Knowledge Asset Guidelines (asset identification), DDaT Playbook | `/ninjarchi.analyze`, `/ninjarchi.principles`, `/ninjarchi.dos` |
| **Beta** | Australian Government Evaluation Guidelines (baseline data), Australian Government Quality Assurance Guidelines (QA review), Sourcing Playbook (procurement) | `/ninjarchi.evaluate`, `/ninjarchi.sow`, `/ninjarchi.data-model` |
| **Live** | Australian Government Evaluation Guidelines (impact evaluation), AS/NZS ISO 31000:2018 (ongoing risk), Commercial Playbooks (contract management) | `/ninjarchi.finops`, `/ninjarchi.risk`, `/ninjarchi.operationalize` |
| **Post-implementation** | Green Book (benefits review), Australian Government Evaluation Guidelines (VfM evaluation), Australian Government Knowledge Asset Guidelines (exploitation) | `/ninjarchi.sbc` (benefits realisation), `/ninjarchi.strategy` |

---

## References

- [Australia Benefit Realisation Framework](https://www.gov.au/government/publications/the-green-book-appraisal-and-evaluation-in-central-government)
- [AS/NZS ISO 31000:2018](https://www.gov.au/government/publications/orange-book)
- [Department of Finance Australian Government Evaluation Guidelines](https://www.gov.au/government/publications/the-magenta-book)
- [Australian Government Quality Assurance Guidelines](https://www.gov.au/guidance/the-aqua-book)
- [Australian Government Knowledge Asset Guidelines (Knowledge Asset Management)](https://www.gov.au/government/publications/knowledge-asset-management-in-government)
- [Sourcing and Consultancy Playbooks](https://www.gov.au/government/publications/the-sourcing-and-consultancy-playbooks)
- [Government Functional Standards](https://www.gov.au/government/collections/functional-standards)
