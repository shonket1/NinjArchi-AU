# NinjArchi Command Dependency Structure Matrix (DSM)

This matrix shows which commands depend on outputs from other commands.

## Visual Dependency Map

```mermaid
graph TD
    %% Initiation
    init[Project Setup] --> sbc[Strategic Business Case]
    research[Market Scan] --> sbc
    strategy[Digital Strategy] --> hld-review[High-Level Design]
    sbc --> hld-review

    %% Design
    hld-review --> data-model[Logical Data Model]
    hld-review --> risk[STRIDE Threat & Risk]
    data-model --> pia[Privacy Impact]

    %% Compliance Gates
    hld-review --> au-dta[DTA Digital Service Standard]
    hld-review --> buyict[Cloud Procurement]
    hld-review --> finops[Cloud Cost Optimization]
    
    risk --> au-irap[ACSC ISM Security]
    risk --> soci[Security of Critical Infrastructure]
    risk --> cps-230[APRA Resilience]
    
    data-model --> au-privacy[13 APPs Compliance]
    data-model --> data-sov[Hosting Certification Framework]
    pia --> au-privacy
    data-model --> au-nsw-ai[NSW AI Ethics]

    %% Delivery
    au-dta --> roadmap[Execution Sequence Roadmap]
    au-irap --> roadmap
    au-privacy --> roadmap
    cps-230 --> roadmap
    soci --> roadmap
    buyict --> sow[Statement of Work]
    
    roadmap --> backlog[Agile Epics & Stories]
    roadmap --> devops[CI/CD Pipeline & DevSecOps]
    backlog --> sow
```

---
**Legend:**

- **M** = MANDATORY dependency (command will fail without it)
- **R** = RECOMMENDED dependency (command works better with it)
- **O** = OPTIONAL dependency (command can use if available)
- **Empty** = No dependency

**Reading the Matrix:**

- **Rows** = Commands that produce outputs
- **Columns** = Commands that consume those outputs
- Example: If row "principles" has "R" in column "stakeholders", it means stakeholders RECOMMENDS having principles first

---

## Dependency Structure Matrix

 | PRODUCES → | plan | principles | stakeholders | risk | sbc | requirements | data-model | data-mesh-contract | platform-design | dpia | research | azure-research | aws-research | gcp-research | datascout | dfd | wardley | roadmap | strategy | framework | glossary | adr | sow | buyict | evaluate | hld-review | dld-review | backlog | trello | diagram | servicenow | devops | mlops | finops | operationalize | traceability | analyze | principles-compliance | conformance | maturity-model | service-assessment | dss | ai-playbook | atrs | secure | ism | aiaf | story | pages | presentation | gov-reuse | gov-code-search | gov-landscape | grants | 
|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|------|
| **plan** | - | R | R | R | O | O |  |  |  |  |  |  | O | | | | | R |  |  |  |  |  | |  | R |  |  |  |  |  |  |  |  |  |  | R |  |  |  | M | O |  |  |  |  |  | R | R | R | |  |    |
| **principles** |  | - | M | R | R | R | R |  | M | R |  |  |  | | R | O | R | M | M | M |  | M |  | |  | M | M |  |  |  |  | M |  | R |  |  | R | M | M | R |  | M |  |  | M | M |  |  | R | R | |  | R   |
| **stakeholders** |  | O | - | M | M | M | R | O | R | R | O | R | M | R | R |  | R | R | M | R |  | O | O | |  |  |  | R |  |  |  |  |  |  |  |  | R | R |  |  | R | R |  |  |  |  |  | R | R | R | |  |    |
| **risk** |  |  |  | - | M | R |  |  | O | R |  |  |  | | | | | R | O |  |  | R |  | |  | R | R | R |  |  |  |  |  |  | R |  | R | R | O |  | R |  | R |  | R | R | M | R | R | R | |  |    |
| **sbc** |  |  | O | O | - | M | O |  |  |  |  |  |  | | | | | R | R |  |  |  |  | |  |  |  | O |  |  |  |  |  |  |  |  | R |  |  |  | R | R |  |  |  |  |  | R | R | R | |  |    |
| **requirements** |  |  |  |  |  | - | M | M | M | M | M | M | M | M | M | O | M | M |  | M | R | M | M | | M | M | M | M |  | O | M | M | M | M | M | M | R | R | R |  | M | M | M | M | M | M | M | R | R | R | M | O | R   |
| **data-model** |  |  |  |  |  |  | - | M | O | M | R | R |  | R | O | R | O |  |  | R | R |  | O | |  |  |  |  |  | R | R |  | R |  |  | R | R | R |  |  | R |  | R |  |  |  |  |  | R | R | |  |    |
| **data-mesh-contract** |  |  |  |  |  |  |  | - |  |  |  |  |  | | | | |  |  |  |  |  |  | |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | O | O | |  |    |
| **platform-design** |  |  |  |  |  |  | O | R | - | O | O |  | R | | | | |  |  |  |  |  |  | |  |  |  |  |  | R |  |  |  |  |  |  |  | R |  |  |  |  |  |  |  |  |  |  | R | O | |  |    |
| **dpia** |  |  |  |  |  |  |  |  |  | - |  |  |  | | | | | O |  |  |  |  | R | | O |  |  |  |  | O |  |  |  |  |  | O | R | R |  |  | R |  | R | R | R | R |  | R | R | R | |  |    |
| **research** |  |  |  |  |  |  |  |  |  |  | - |  | R | | | | |  |  | R |  |  | R | | R |  |  |  |  |  |  | R | R |  |  |  |  |  |  |  |  |  | O |  |  |  |  |  | R | R | |  |    |
| **azure-research** |  |  |  |  |  |  |  |  |  |  |  | - |  | | | | R |  |  |  |  | R |  | |  |  |  | R |  | R |  | R | R | R |  |  |  |  |  |  |  |  |  |  |  |  |  | R |  | R | |  |    |
| **aws-research** |  |  |  |  |  |  |  |  |  |  |  |  | - |  |  |  | R |  |  |  |  | R |  | |  |  |  | R |  | R |  | R | R | R |  |  |  |  |  |  |  |  |  |  |  |  |  | R |  | R | |  |    |
| **gcp-research** |  |  |  |  |  |  |  |  |  |  |  |  |  | - |  |  | R |  |  |  |  | R |  | |  |  |  | R |  | R |  | R | R | R |  |  |  |  |  |  |  |  |  |  |  |  |  | R |  | R | |  |    |
| **datascout** | | | | | | | R | | | O | R | | | | - | | | |  |  |  | R | | | | | | |  | O | | | | | | R | | |  |  | | | | | | | | | R | O | |  |    |
| **gov-reuse** |  |  |  |  |  |  |  |  |  |  | O |  |  |  |  |  |  |  |  |  |  | O |  | |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | - |  |    |
| **gov-code-search** |  |  |  |  |  |  |  |  |  |  | O |  |  |  |  |  |  |  |  |  |  | O |  | |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | O | - |    |
| **gov-landscape** |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | O |  |  | O |  |  |  | |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | O |  | -   |
| **dfd** |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | - |  |  |  |  |  |  |  | |  |  |  |  |  |  |  |  |  |  |  | O | O |  |  |  |  |  |  |  |  |  |  | R | R | O | |  |    |
| **wardley** |  |  |  |  |  |  |  |  | R |  | O |  |  | | | | - | R | R |  |  |  |  | |  |  |  |  |  | O |  |  |  |  |  |  |  |  |  |  | R |  |  |  |  |  |  |  | R | R | |  |    |
| **roadmap** |  |  |  |  |  |  |  |  | O |  |  |  | O | | | | | - | R |  |  |  |  | |  | O |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | R | R | R | |  |    |
| **strategy** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | | |  | - | R |  |  |  | |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | R | R | R | |  |    |
| **framework** |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | - | R |  |  | |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | R |  |  |  |  |  |  |  | R | R | O | |  |    |
| **glossary** |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | - |  |  | |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | R | R | O | |  |    |
| **adr** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | | |  |  |  |  | - |  | |  |  |  |  |  |  |  |  |  |  |  |  |  |  | M |  |  |  |  |  |  |  |  |  | R | R | |  |    |
| **sow** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | | |  |  |  |  |  | - | | R |  |  |  |  |  |  |  |  |  |  |  | R |  |  |  |  |  |  |  |  |  |  |  | R | O | |  |    |
| **buyict** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | | |  |  |  |  |  |  | | R |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | O | O | |  |    |
| **evaluate** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | | |  |  |  |  |  |  | | - |  |  |  |  |  |  |  |  |  |  |  | R |  |  |  |  |  |  |  |  |  |  |  | R | O | |  |    |
| **hld-review** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | |  |  | R |  |  |  |  | | - | M | M |  |  |  |  |  |  |  |  | M |  | R | R |  |  |  |  |  |  |  |  | R | R | R | |  |    |
| **dld-review** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | |  |  | O |  |  |  |  | |  | - | R |  |  |  |  |  |  |  |  | M |  | R | R |  |  |  |  |  |  |  |  | R | R | R | |  |    |
| **backlog** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | | |  |  |  |  |  |  | |  |  |  | - | M |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | R | O | |  |    |
| **trello** |  |  |  |  |  |  |  |  |  |  |  |  |  | |  |  |  |  |  |  |  |  |  | |  |  |  |  | - |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | |  |    |
| **diagram** |  |  |  |  |  |  |  |  |  | O |  |  |  | | | O | |  |  |  |  |  |  | |  | R | R |  |  | - | M | R |  | R | R |  | R |  |  |  | R |  |  |  | O | O |  |  | R | R | |  |    |
| **servicenow** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | | |  |  |  |  |  |  | |  |  |  |  |  |  | - |  |  |  | R | O |  |  |  |  |  |  |  |  |  |  |  |  | R | O | |  |    |
| **devops** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | | |  |  |  |  |  |  | |  |  |  |  |  |  |  | - |  | R |  |  |  |  | O |  |  |  |  |  |  |  |  | R | R | R | |  |    |
| **mlops** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | | |  |  |  |  |  |  | |  |  |  |  |  |  |  |  | - |  |  |  |  |  |  |  |  |  |  |  |  |  |  | R | R | O | |  |    |
| **finops** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | | |  |  |  |  |  |  | |  |  |  |  |  |  |  |  |  | - |  |  |  |  |  |  |  |  |  |  |  |  |  | R | R | O | |  |    |
| **operationalize** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | | |  |  |  |  |  |  | |  |  |  |  |  |  |  |  |  |  | - |  |  |  |  |  |  |  |  |  |  |  |  | R | R | O | |  |    |
| **traceability** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | O | |  |  |  |  |  |  | |  |  |  |  |  |  | O |  |  |  |  | - | R | R | R |  |  |  |  |  |  |  |  | R | R | O | |  |    |
| **analyze** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | O | |  |  |  |  |  |  | |  |  |  |  |  |  |  |  |  |  |  |  | - | O |  |  | R | O |  |  |  |  |  | O | R | O | |  |    |
| **principles-compliance** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | | |  |  |  |  |  |  | |  |  |  |  |  |  |  |  |  |  |  |  |  | - | R |  | R |  |  |  |  |  |  |  | R | O | |  |    |
| **conformance** |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | |  |  |  |  |  |  |  |  |  |  |  |  | O |  | - |  | O |  |  |  |  |  |  | R | R | O | |  |    |
| **maturity-model** |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | R | R |  |  |  |  | |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | - |  |  |  |  |  |  |  | R | R | O | |  |    |
| **service-assessment** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | | |  |  |  |  |  |  | |  |  |  |  |  |  |  |  |  |  |  |  | O | O |  |  | - |  |  |  |  |  |  | R | R | O | |  |    |
| **dss** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | | |  |  |  |  |  |  | |  |  |  |  |  |  |  |  |  |  |  |  | R | R |  |  | R | - |  |  |  |  |  |  | R | O | |  |    |
| **ai-playbook** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | | |  |  |  |  |  |  | |  |  |  |  |  |  |  |  | R |  |  |  | O |  |  |  | R |  | - | R |  |  | R |  | R | O | |  |    |
| **atrs** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | | |  |  |  |  |  |  | |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | O |  |  | - |  |  | R |  | R | O | |  |    |
| **secure** |  |  |  |  |  |  |  |  |  | R |  |  |  | | | | |  |  |  |  |  |  | |  |  |  |  |  |  |  |  |  |  |  |  | O | R |  |  | R |  | O | O | - | R | O | R | R | O | |  |    |
| **ism** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | | |  |  |  |  |  |  | |  |  |  |  |  |  |  |  |  |  |  |  | O | R |  |  | O |  |  |  |  | - | R |  | R | O | |  |    |
| **aiaf** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | | |  |  |  |  |  |  | |  |  |  |  |  |  |  |  |  |  |  |  | O |  |  |  | O |  |  |  |  |  | - |  | R | O | |  |    |
| **story** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | R | |  |  |  |  |  |  | |  |  |  |  |  |  |  |  |  |  |  |  | O |  |  |  | O |  |  |  |  |  |  | - | R | O | |  |    |
| **pages** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | R | |  |  |  |  |  |  | |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | - |  | |  |    |
| **presentation** | | | | | | | | | | | | | | | | O | | | |  |  | | | | | | | | | | | | | | | | | |  |  | | | | | | | | | | - | |  |    |
| **HLD (external)** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | | |  |  |  |  |  |  | |  | M | O |  |  |  | R |  |  |  |  | R | O |  | R |  | R |  |  |  |  |  |  |  | R | R | |  |    |
| **DLD (external)** |  |  |  |  |  |  |  |  |  |  |  |  |  | | | | |  |  |  |  |  |  | |  |  | M | M |  |  |  |  |  |  |  | R |  |  | R |  | R |  |  |  |  |  |  |  | R | R | |  |  |  |
| **grants** | O |  |  | O | O |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | R | R | O |  |  |  | - |

## Command Groups by Dependency Level

### Tier 0: Foundation (No Mandatory Dependencies)

- **plan** - Project planning and timeline (can optionally read: stakeholders, requirements, principles, sbc, risk if they exist)
- **principles** - Architecture principles
- **stakeholders** → Depends on: principles (R)

### Tier 1: Strategic Context (Depends on Foundation)

- **glossary** → Depends on: requirements (R), data-model (R), principles (O), sbc (O), research (O), adr (O), strategy (O), risk (O)
  - Note: Generates comprehensive project glossary; accepts all available artifacts as term sources
  - Can run at any point once requirements exist; richer with more artifacts available
- **risk** → Depends on: stakeholders (M), principles (R)
- **sbc** → Depends on: stakeholders (M), risk (R), principles (R)
- **strategy** → Depends on: principles (M), stakeholders (M), wardley (R), roadmap (R), sbc (R), risk (O)
  - Note: Synthesises strategic artifacts into executive-level Architecture Strategy document
  - Requires both principles AND stakeholders as mandatory inputs (unique among NinjArchi commands)
  - Best run after creating principles, stakeholders, wardley, roadmap, and sbc for comprehensive strategy
- **wardley** → Depends on: requirements (R), principles (R), research (O), data-model (O), dss (O), ai-playbook (O)
  - Note: Can create initial map from user description alone; enhanced with requirements, principles, research

### Tier 2: Business Justification & Benefits

- **analyze** → Depends on: principles (M), requirements (R), stakeholders (R), all other artifacts (O)
  - Note: Requires principles as foundation; other dependencies are optional - analyze identifies gaps for missing artifacts
- **data-mesh-contract** → Depends on: principles (M), data-model (R), stakeholders (R)
  - Note: Federated data product contracts for mesh architectures; requires principles for governance standards
- **dfd** → Depends on: requirements (O), data-model (R), principles (O), diagram (O)
  - Note: Can generate DFDs from user description alone; richer output when requirements and data-model exist
  - Multi-instance document type (NRC-*-DFD-{NUM}-v*.md)
- **maturity-model** → Depends on: principles (R)
  - Note: Generates capability maturity model with current-state assessment, target-state definition, and improvement roadmap
  - Can run once principles exist; feeds into roadmap and strategy for improvement planning
- **platform-design** → Depends on: principles (M), stakeholders (R), requirements (R), wardley (R), risk (O), sbc (O), data-model (O)
  - Note: Designs multi-sided platform strategy using Platform Design Toolkit (PDT) methodology
  - Best run after requirements when designing ecosystem-based platforms (Government as a Platform, marketplaces, data platforms)
  - Can run earlier if stakeholders and principles exist (requirements/wardley are recommended for better auto-population)
- **traceability** → Depends on: requirements (M), HLD (R), DLD (R), data-model (R)
  - Note: Hook pre-processing reduces dependency on direct HLD/DLD file reads

### Tier 3: Requirements & Architecture Vision

- **data-model** → Depends on: requirements (M), principles (R), stakeholders (R), sbc (O)
- **datascout** → Depends on: requirements (M), data-model (O), stakeholders (R), principles (R)
  - Note: Discovers external data sources (APIs, datasets, open data portals) to fulfil project data requirements
  - Bidirectional with data-model: data-model is optional input, datascout recommends data-model updates as output
- **evaluate** → Depends on: requirements (M), sow (M), principles (R), research (R), gcloud-clarify (R)
- **framework** → Depends on: principles (M), requirements (M), stakeholders (R), strategy (R), data-model (R), research (R)
  - Note: Transforms architecture artifacts into a structured, reusable framework with principles, patterns, and implementation guidance
  - Agent-delegating command (runs autonomously via ninjarchi-framework agent)
  - Best run after strategy and requirements when sufficient artifacts exist for framework synthesis
- **requirements** → Depends on: stakeholders (R), sbc (R), principles (R)

### Tier 4: Detailed Design & Research

- **aws-research** → Depends on: requirements (M), data-model (R), stakeholders (R), MCP Server (External)
  - Note: Requires AWS Knowledge MCP server to be installed for authoritative AWS documentation
- **azure-research** → Depends on: requirements (M), data-model (R), stakeholders (R), MCP Server (External)
  - Note: Requires Microsoft Learn MCP server to be installed for authoritative Azure documentation
- **conformance** → Depends on: principles (M), adr (M), requirements (R), hld-review (R), dld-review (R), principles-compliance (R), traceability (R), HLD (R), DLD (R), risk (O), devops (O)
  - Note: Checks decided-vs-designed conformance — ADR decision implementation, cross-decision consistency, architecture drift, technical debt
  - Bridges health (quick metadata scan) and analyze (deep governance) with systematic conformance checking
- **dld-review** → Depends on: requirements (M), principles (M), HLD (M), DLD (M)
- **gcp-research** → Depends on: requirements (M), data-model (R), stakeholders (R), MCP Server (External)
  - Note: Requires Google Developer Knowledge MCP server (with API key) for authoritative Google Cloud documentation
- **hld-review** → Depends on: requirements (M), principles (M), HLD (M)
- **principles-compliance** → Depends on: principles (M), requirements (R), stakeholders (R), risk (R), data-model (R), platform-design (R), HLD (R), DLD (R), hld-review (R), dld-review (R), traceability (R), dpia (R), dss (R), secure (R), ism (R)
  - Note: All dependencies except principles are RECOMMENDED - better assessment with more artifacts
- **research** → Depends on: requirements (M), stakeholders (R), data-model (R), platform-design (R)
  - Note: Also spawns `vendors/{slug}-profile.md` and `tech-notes/{slug}.md` for reusable knowledge (use `--no-spawn` to skip)

### Tier 5: Compliance & Sovereignty

- **devops** → Depends on: requirements (M), principles (M), diagram (R), research (R)
- **diagram** → Depends on: requirements (O), platform-design (R)
  - Note: Can generate diagrams from user description alone; richer output when requirements and other artifacts exist
- **finops** → Depends on: requirements (M), devops (R), diagram (R), principles (R)
- **mlops** → Depends on: requirements (M), data-model (R), ai-playbook (R), research (R) [for AI projects]
- **operationalize** → Depends on: requirements (M), diagram (M), HLD/DLD (R), principles (R), risk (R)

### Tier 6: Procurement & Sourcing

*(No commands currently in this tier)*

### Tier 7: Delivery Planning

*(No commands currently in this tier)*

### Tier 8: Implementation & Operations

*(No commands currently in this tier)*

### Tier 9: Quality Assurance & Governance

*(No commands currently in this tier)*

### Tier 10: Regulated Industry

- **adr** → Depends on: principles (R), requirements (R), risk (R), stakeholders (O), research (O), wardley (O)
  - Note: Architecture Decision Records; principles recommended but can create decisions without them
- **aiaf** → Depends on: requirements (M), principles (M), ism (R), risk (R) [for DoD AI systems]
- **backlog** → Depends on: requirements (M), HLD (M), stakeholders (R), risk (R)
- **ism** → Depends on: requirements (M), principles (M), risk (R)
- **roadmap** → Depends on: principles (M), stakeholders (R), requirements (R), wardley (R), risk (R)
  - Note: Creates strategic architecture roadmap with multi-year timeline and capability evolution
  - Requires principles as foundation; stakeholders and requirements provide strategic context

### Tier 11: Documentation & Communication

*(No commands currently in this tier)*

### Tier 12: Utilities & Export

- **ai-playbook** → Depends on: requirements (O) [if AI system]
- **atrs** → Depends on: requirements (M), principles (R), data-model (R) [for AI/algorithmic systems]
- **dos** → Depends on: requirements (M), stakeholders (M), sbc (R), research (R)
- **dpia** → Depends on: data-model (M), requirements (M), principles (R), stakeholders (R), risk (R)
- **gcloud-clarify** → Depends on: requirements (M), gcloud-search (M)
- **gcloud-search** → Depends on: requirements (R), Digital Marketplace access (External)
  - Note: Requirements recommended for search context but not mandatory
- **grants** → Depends on: requirements (M), stakeholders (R), sbc (O)
  - Note: Researches Australian government grants, charitable funding, and accelerator programmes with eligibility scoring
  - Outputs GRNT funding opportunity register; feeds into sbc (economic case), plan (timeline), and risk (funding risk)
- **pages** → Depends on: All document-producing artifacts (R)
  - Note: pages indexes and displays all project documents - more documents = better site
  - Recommended dependencies: principles, stakeholders, risk, sbc, requirements, data-model, dpia, research, wardley, roadmap, adr, sow, evaluate, hld-review, dld-review, backlog, diagram, servicenow, traceability, analyze, principles-compliance, service-assessment, dss, ai-playbook, atrs, secure, ism, aiaf, story, presentation, HLD, DLD
  - Generates GitHub Pages site with Mermaid diagram support
  - Best run when project has substantial documentation to publish

---
- **presentation** → Depends on: all artifacts (R), none mandatory
  - Note: Reads available artifacts and reformats into MARP slide deck for governance boards
  - Supports focus modes: Executive, Technical, Stakeholder, Procurement
  - Can run at any milestone when at least 3 artifacts exist; more artifacts = richer slides
- **score** → Depends on: evaluate (M), requirements (M)
  - Note: Structured vendor scoring with JSON storage, comparison, and audit trail
  - Integrates with evaluate criteria; scores stored in `projects/{id}/vendors/scores.json`
- **secure** → Depends on: requirements (M), principles (M), risk (R)
- **service-assessment** → Depends on: requirements (M), plan (R), data-model (R), platform-design (O), principles (R), stakeholders (R), risk (R), analyze (R), hld-review (R), dld-review (R), diagram (R), traceability (R), wardley (R), dss (O), ai-playbook (O), atrs (O), secure (O), ism (O), aiaf (O), principles-compliance (O), conformance (O)
  - Note: Compliance artifacts are optional - service-assessment identifies them as gaps if missing
- **servicenow** → Depends on: requirements (M), diagram (M), principles (R), HLD/DLD (R)
- **sow** → Depends on: requirements (M), research (R)
- **start** - Onboarding and navigation (console-only diagnostic, no file output; recommends `init` and `principles`)
- **story** → Depends on: principles (M), all other artifacts (R)
  - Note: Requires principles as foundation; recommends multiple artifacts for comprehensive narrative
  - Generates comprehensive historical record with timeline analysis, traceability chains, governance achievements
  - Best run at project milestones or completion when most/all artifacts are complete
- **dss** → Depends on: requirements (M), principles (R), diagram (R)
- **trello** → Depends on: backlog (M) — specifically the JSON export (`NRC-*-BKLG-*.json`)
  - Note: Exports backlog to Trello board with sprint lists, labelled cards, and acceptance criteria checklists
  - Requires `TRELLO_API_KEY` and `TRELLO_TOKEN` environment variables
- **wardley.climate** → Depends on: wardley (M), requirements (R), research (R)
  - Note: Assesses 32 climatic patterns affecting mapped components; produces WCLM artifacts
  - Multi-instance document type (NRC-*-WCLM-{NUM}-v*.md), stored in wardley-maps/ subdirectory
- **wardley.doctrine** → Depends on: principles (M), wardley (R), stakeholders (R)
  - Note: Assesses organizational doctrine maturity across 4 phases and 40+ principles; produces WDOC artifact
  - Single instance per project (NRC-*-WDOC-v*.md), stored in wardley-maps/ subdirectory
- **wardley.gameplay** → Depends on: wardley (M), wardley.climate (R), wardley.doctrine (R)
  - Note: Analyzes strategic plays from 60+ gameplay patterns; produces WGAM artifacts
  - Multi-instance document type (NRC-*-WGAM-{NUM}-v*.md), stored in wardley-maps/ subdirectory
- **wardley.value-chain** → Depends on: requirements (M), stakeholders (R)
  - Note: Decomposes user needs into value chains for Wardley Mapping; produces WVCH artifacts
  - Multi-instance document type (NRC-*-WVCH-{NUM}-v*.md), stored in wardley-maps/ subdirectory

## Critical Paths

### Standard Project Path (Non-AI, Non-Government)

```text
plan → principles → stakeholders → risk → sbc → requirements → research → wardley →
sow/evaluate → hld-review → backlog → servicenow → devops → operationalize →
traceability → principles-compliance → conformance → analyze → story
```

### Australian Government Project Path

```text
plan → principles → stakeholders → risk → sbc → requirements → datascout → data-model → research →
wardley → gcloud-search → gcloud-clarify → evaluate → hld-review → dld-review →
backlog → servicenow → devops → operationalize → traceability →
dss → secure → principles-compliance → conformance → analyze → service-assessment → story
```

### Australian Government Platform Strategy Path

```text
plan → principles → stakeholders → risk → sbc → requirements → platform-design → datascout → data-model → research →
wardley → gcloud-search → evaluate → hld-review → dld-review → backlog → servicenow →
devops → operationalize → traceability → dss → secure → principles-compliance →
conformance → analyze → service-assessment → story
```

### Australian Government AI Project Path

```text
plan → principles → stakeholders → risk → sbc → requirements → datascout → data-model → research →
wardley → gcloud-search → evaluate → hld-review → dld-review → backlog → servicenow →
devops → mlops → operationalize → traceability → dss → ai-playbook → atrs → secure →
principles-compliance → conformance → analyze → service-assessment → story
```

### DoD Defence Project Path

```text
plan → principles → stakeholders → risk → sbc → requirements → datascout → data-model → research →
wardley → dos → evaluate → hld-review → dld-review → backlog → servicenow →
devops → operationalize → traceability → dss → ism → principles-compliance →
conformance → analyze → service-assessment → story
```

### DoD Defence AI Project Path

```text
plan → principles → stakeholders → risk → sbc → requirements → datascout → data-model → research →
wardley → dos → evaluate → hld-review → dld-review → backlog → servicenow →
devops → mlops → operationalize → traceability → dss → ism → aiaf →
principles-compliance → conformance → analyze → service-assessment → story
```

**Note**: analyze and service-assessment can also run earlier in the workflow to identify gaps in missing artifacts (all their dependencies are optional). The story command can be run at any project milestone to create a narrative snapshot, but is most comprehensive when run after all artifacts are complete. The paths above show the complete workflow with story as the final reporting step.

**Platform Design**: The platform-design command is used when designing multi-sided platforms (Government as a Platform, marketplaces, data platforms) and should be inserted after requirements definition but before detailed design. See "Australian Government Platform Strategy Path" above.

---

## Artifact Dependencies Summary

### Commands That Are Frequently Consumed (High Fan-In)

**NRC-*-REQ-*.md** - consumed by 37 commands:

- data-model (M), data-mesh-contract (M), platform-design (M), dpia (M), research (M), azure-research (M), aws-research (M), gcp-research (M), datascout (M), wardley (M), roadmap (M), adr (M), sow (M), buyict (M), evaluate (M), hld-review (M), dld-review (M), backlog (M), servicenow (M), devops (M), mlops (M), finops (M), operationalize (M), traceability (R), analyze (R), principles-compliance (M), service-assessment (M), dss (M), ai-playbook (M), atrs (M), secure (M), ism (M), aiaf (M), story (R), pages (R)

**NRC-000-PRIN-v*.md** - consumed by 21 commands:

- stakeholders (M), risk (R), sbc (R), requirements (R), platform-design (M), dpia (R), wardley (M), roadmap (M), strategy (M), sow (M), dos (R), evaluate (M), hld-review (M), servicenow (R), mlops (R), traceability (R), analyze (M), service-assessment (M), atrs (M), secure (M), story (R)

**NRC-*-STKE-*.md** - consumed by 23 commands:

- risk (M), sbc (M), requirements (M), data-model (R), data-mesh-contract (O), platform-design (R), dpia (R), research (O), azure-research (R), aws-research (M), gcp-research (R), datascout (R), wardley (O), roadmap (O), strategy (M), adr (R), hld-review (R), operationalize (R), traceability (R), analyze (R), principles-compliance (R), ism (R), aiaf (R)

**HLD** (external document) - consumed by 7 commands:

- dld-review (M), backlog (M), diagram (R), servicenow (R), traceability (M), hld-review (validates it), service-assessment (M)
  - Note: analyze reads HLD directly if available (O), not via hld-review

**NRC-*-PLAT-*.md** - consumed by 6 commands:

- research (R), wardley (R), diagram (R), analyze (M), principles-compliance (R), service-assessment (R)

### Commands That Produce Critical Artifacts (High Fan-Out)

**requirements** produces NRC-*-REQ-*.md → consumed by 37 commands (highest)
**principles** produces NRC-000-PRIN-v*.md → consumed by 21 commands
**stakeholders** produces NRC-*-STKE-*.md → consumed by 23 commands
**HLD** (external) → consumed by 7 commands
**risk** produces NRC-*-RISK-*.md → consumed by 6 commands
**platform-design** produces NRC-*-PLAT-v*.md → consumed by 6 commands

---

## Design Notes

1. **NRC-*-REQ-*.md is the central artifact** - Nearly all downstream commands depend on it
2. **NRC-000-PRIN-v*.md is the governance foundation** - All design reviews check against principles
3. **Strategic order matters** - stakeholders → risk → sbc → requirements ensures business justification before technical work
4. **Platform strategy bridges business and technical** - platform-design sits between requirements (business needs) and design (technical architecture), useful for ecosystem-based platforms
5. **Quality gates can run iteratively** - analyze and service-assessment have optional dependencies, allowing them to run early (identifying gaps) or late (validating completeness)
6. **Compliance assessments feed quality gates** - dss, ai-playbook, atrs, secure, ism, aiaf outputs are optionally consumed by analyze and service-assessment
7. **External artifacts** - HLD and DLD are created outside NinjArchi but validated by hld-review/dld-review commands

---

## Version

- **NinjArchi Version**: 1.6.0
- **Matrix Date**: 2026-04-19
- **Commands Documented**: 82
- **Matrix Rows**: 58 (existing) + 18 Australian/FR commands in separate section below (see Changelog 2026-04-19)
- **Note**: `/ninjarchi.customize`, `/ninjarchi.template-builder`, `/ninjarchi.health`, `/ninjarchi.search`, `/ninjarchi.impact`, `/ninjarchi.init`, and `/ninjarchi.start` are utility/diagnostic commands not in the matrix — they have no dependencies and produce no outputs consumed by other commands

## Changelog

### 2026-03-16 - Wardley Mapping Suite

- **Added**: wardley.value-chain command — Depends on: requirements (M), stakeholders (R). Produces WVCH artifacts
- **Added**: wardley.doctrine command — Depends on: principles (M), wardley (R), stakeholders (R). Produces WDOC artifacts
- **Added**: wardley.gameplay command — Depends on: wardley (M), wardley.climate (R), wardley.doctrine (R). Produces WGAM artifacts
- **Added**: wardley.climate command — Depends on: wardley (M), requirements (R), research (R). Produces WCLM artifacts
- **Updated**: Commands documented from 60 to 64

### 2026-03-13 - Dependency Matrix Audit Fixes

- **Fixed**: data-model row — added principles (R) dependency (command reads principles for data governance standards)
- **Fixed**: adr row — changed risk from (O) to (R) (command reads risk register for decision context)
- **Fixed**: data-mesh-contract tier text — removed spurious diagram (R) dependency (command never reads diagrams)
- **Fixed**: devops row — changed principles from (R) to (M), corrected tier text to show principles (M) and diagram (R)
- **Fixed**: dfd row — changed requirements from (M) to (O) (command can generate DFDs from user description alone)
- **Fixed**: diagram row — changed requirements from (M) to (O) (command can generate diagrams from user description alone)
- **Fixed**: traceability row — changed HLD/DLD from (M) to (R) (hook pre-processing reduces direct file read dependency)
- **Updated**: glossary tier text — added optional dependencies (principles, sbc, research, adr, strategy, risk)
- **Updated**: wardley tier text — added optional dependencies (research, data-model, dss, ai-playbook)
- **Updated**: NRC-*-REQ-*.md consumption count from 38 to 36 (dfd and diagram changed from M to O)
- **Note**: Audit performed by comparing matrix entries against actual command file implementations

### 2026-03-09 - Added Impact Analysis Command

- **Added**: `/ninjarchi.impact` command (60th NinjArchi command) for blast radius analysis and reverse dependency tracing
- **Not in matrix**: Diagnostic command with console-only output — no dependencies and no outputs consumed by other commands
- **Updated**: Commands Documented count from 59 to 60
- **Note**: Uses UserPromptSubmit pre-processing hook (`impact-scan.mjs`) to build a dependency graph with doc-to-doc edges for reverse traversal

### 2026-03-08 - Added Vendor Scoring Command

- **Added**: `/ninjarchi.score` command (59th NinjArchi command) for structured vendor scoring with JSON storage, comparison, and audit trail
- **Added**: score row and column to dependency matrix
- **Updated**: Tier 7 Procurement to include score command
- **Dependencies**: evaluate (M), requirements (M)
- **Consumed by**: sow (O), pages (R)
- **Updated**: Commands Documented count from 58 to 59
- **Note**: First command to use structured JSON output instead of Markdown; includes PreToolUse validator hook for scores.json integrity

### 2026-03-08 - Added Project Search Command

- **Added**: `/ninjarchi.search` command (58th NinjArchi command) for keyword, type, and requirement ID search across all project artifacts
- **Not in matrix**: Diagnostic/query command with console-only output — no dependencies and no outputs consumed by other commands
- **Updated**: Commands Documented count from 57 to 58
- **Note**: Uses UserPromptSubmit pre-processing hook (`search-scan.mjs`) to index artifacts before search

### 2026-03-08 - Added DFD Command to Matrix

- **Added**: `/ninjarchi.dfd` row and column to dependency matrix
- **Updated**: Tier 6 Detailed Design to include dfd command
- **Dependencies**: requirements (M), data-model (R), principles (O), diagram (O)
- **Consumed by**: traceability (O), analyze (O), story (R), pages (R), presentation (O)
- **Note**: Multi-instance document type (NRC-*-DFD-{NUM}-v*.md); generates Yourdon-DeMarco Data Flow Diagrams
- **Updated**: Matrix Rows from 53 to 54
- **Added**: `/ninjarchi.init` to utility command exclusion note

### 2026-03-06 - Added Framework, Glossary, and Maturity Model Commands

- **Added**: `/ninjarchi.framework` command (55th NinjArchi command) for transforming architecture artifacts into a structured, reusable framework
- **Added**: framework row and column to dependency matrix
- **Updated**: Tier 5 Strategic Planning to include framework command
- **Dependencies**: principles (M), requirements (M), stakeholders (R), strategy (R), data-model (R), research (R)
- **Consumed by**: glossary (R), maturity-model (R), story (R), pages (R), presentation (O)
- **Note**: Agent-delegating command using ninjarchi-framework agent for synthesis

- **Added**: `/ninjarchi.glossary` command (56th NinjArchi command) for generating comprehensive project glossary
- **Added**: glossary row and column to dependency matrix
- **Updated**: Tier 5 Strategic Planning to include glossary command
- **Dependencies**: requirements (R), data-model (R)
- **Consumed by**: story (R), pages (R), presentation (O)

- **Added**: `/ninjarchi.maturity-model` command (57th NinjArchi command) for generating capability maturity model
- **Added**: maturity-model row and column to dependency matrix
- **Updated**: Tier 10 (Regulated Industry) Compliance Assessment to include maturity-model command
- **Dependencies**: principles (R)
- **Consumed by**: roadmap (R), strategy (R), story (R), pages (R), presentation (O)

- **Updated**: Commands Documented count from 54 to 57
- **Updated**: Matrix Rows from 52 to 55

### 2026-03-02 - Added Template Builder Command

- **Added**: `/ninjarchi.template-builder` command (54th NinjArchi command) for creating new document templates through interactive interview
- **Not in matrix**: Utility command that generates community-origin templates, guides, and optional shareable bundles — no dependencies and no outputs consumed by other commands
- **Updated**: Commands Documented count from 53 to 54
- **Note**: Introduces three-tier origin model (Official/Custom/Community) for templates and guides

### 2026-02-25 - Added Architecture Conformance Assessment Command

- **Added**: `/ninjarchi.conformance` command (52nd NinjArchi command) for systematic decided-vs-designed conformance checking
- **Added**: conformance row and column to dependency matrix
- **Updated**: Tier 10 (Regulated Industry) Compliance Assessment to include conformance command
- **Dependencies**: principles (M), adr (M), requirements (R), hld-review (R), dld-review (R), principles-compliance (R), traceability (R), HLD (R), DLD (R), risk (O), devops (O)
- **Consumed by**: analyze (O), service-assessment (O), story (R), pages (R), presentation (O)
- **Doc ID**: `NRC-{PID}-CONF-v{VERSION}`
- **Note**: Bridges `/ninjarchi.health` (quick metadata scan) and `/ninjarchi.analyze` (deep governance) with 12 conformance checks covering ADR implementation, cross-decision consistency, architecture drift, technical debt, and custom constraint rules

### 2026-02-20 - Added Health Check Command

- **Added**: `/ninjarchi.health` command (51st NinjArchi command) for scanning projects for stale research, forgotten ADRs, unresolved conditions, orphaned requirements, missing traceability, and version drift
- **Not in matrix**: Diagnostic command with console-only output — no dependencies and no outputs consumed by other commands
- **Updated**: Commands Documented count from 50 to 51

### 2026-02-20 - Research Knowledge Compounding

- **Updated**: `/ninjarchi.research` now spawns `vendors/{slug}-profile.md` and `tech-notes/{slug}.md` from research findings
- **Note**: New output files are standalone knowledge — not consumed by other commands via the dependency matrix
- **Flag**: `--no-spawn` skips knowledge compounding

### 2026-02-19 - Added Presentation Command

- **Added**: `/ninjarchi.presentation` command (50th NinjArchi command) for generating MARP-format slide decks from project artifacts
- **Added**: presentation row and column to dependency matrix
- **Updated**: Tier 11 to include presentation alongside story
- **Dependencies**: All artifacts (R) — reads whatever is available, minimum 3 recommended
- **Consumed by**: pages (R)
- **Note**: Similar to story in consuming all artifacts; output is MARP markdown that renders to PDF/PPTX/HTML

### 2026-02-09 - Added GCP Research Command

- **Added**: `/ninjarchi.gcp-research` command (47th NinjArchi command) for Google Cloud-specific technology research using Google Developer Knowledge MCP server
- **Added**: gcp-research row and column to dependency matrix
- **Updated**: Tier 6 Detailed Design to include gcp-research command
- **Dependencies**: requirements (M), data-model (R), stakeholders (R), MCP Server (External)
- **Consumed by**: diagram (R), devops (R), finops (R), adr (R), pages (R)
- **Note**: Requires Google Developer Knowledge MCP server with API key (`GOOGLE_API_KEY`) for authoritative Google Cloud documentation

### 2026-02-05 - Added Template Customization Command

- **Added**: `/ninjarchi.customize` command (46th NinjArchi command) for copying templates to `.ninjarchi/templates-custom/`
- **Not in matrix**: Utility command with no dependencies and no outputs consumed by other commands
- **Purpose**: Enables template customization that persists across `ninjarchi init` updates

### 2026-02-05 - Added Architecture Strategy Command

- **Added**: `/ninjarchi.strategy` command (45th NinjArchi command) for synthesising strategic artifacts into executive-level Architecture Strategy document
- **Added**: strategy row and column to dependency matrix
- **Updated**: Tier 5 Strategic Planning to include strategy command
- **Dependencies**: principles (M), stakeholders (M), wardley (R), roadmap (R), sbc (R), risk (O)
- **Consumed by**: story (R), pages (R)
- **Note**: Unique among NinjArchi commands in requiring TWO mandatory inputs (principles AND stakeholders)
- **Purpose**: Creates single coherent strategic narrative from multiple strategic artifacts for executive stakeholders

### 2026-02-04 - Added Trello Export Command

- **Added**: `/ninjarchi.trello` command (44th NinjArchi command) for exporting product backlog to Trello boards
- **Added**: trello row and column to dependency matrix
- **Added**: Tier 10 Backlog Export for trello command
- **Dependencies**: backlog (M) — reads `NRC-*-BKLG-*.json`
- **Consumed by**: None (external Trello board output)
- **Note**: Requires `TRELLO_API_KEY` and `TRELLO_TOKEN` environment variables; uses Trello REST API via curl

### 2026-02-01 - Added Data Source Discovery Command

- **Added**: `/ninjarchi.datascout` command (43rd NinjArchi command) for discovering external data sources (APIs, datasets, open data portals, commercial providers)
- **Added**: datascout row and column to dependency matrix
- **Updated**: Tier 6 Detailed Design to include datascout command
- **Dependencies**: requirements (M), data-model (O), stakeholders (R), principles (R)
- **Consumed by**: data-model (R), research (R), adr (R), dpia (O), diagram (O), traceability (R), pages (R)
- **Note**: Bidirectional with data-model; prioritises Australian Government open data sources (Digital Service Standard Point 10)

### 2026-01-29 - Added AWS Research Command

- **Added**: `/ninjarchi.aws-research` command (42nd NinjArchi command) for AWS-specific technology research using AWS Knowledge MCP server
- **Added**: aws-research row and column to dependency matrix
- **Updated**: Tier 6 Detailed Design to include aws-research command
- **Dependencies**: requirements (M), data-model (R), stakeholders (R), MCP Server (External)
- **Consumed by**: diagram (R), devops (R), finops (R), adr (R), pages (R)
- **Note**: Requires AWS Knowledge MCP server for authoritative AWS documentation

### 2026-01-29 - Added Azure Research Command

- **Added**: `/ninjarchi.azure-research` command (41st NinjArchi command) for Azure-specific technology research using Microsoft Learn MCP server
- **Added**: azure-research row and column to dependency matrix
- **Updated**: Tier 6 Detailed Design to include azure-research command
- **Dependencies**: requirements (M), data-model (R), stakeholders (R), MCP Server (External)
- **Consumed by**: diagram (R), devops (R), finops (R), adr (R), secure (O), pages (R)
- **Note**: Requires Microsoft Learn MCP server for authoritative Azure documentation

### 2026-01-28 - Added Missing Operations Commands to Matrix

- **Fixed**: Added devops, mlops, finops, operationalize rows and columns to the matrix
- **Updated**: NRC-*-REQ-*.md consumption count from 23 to 27 commands
- **Updated**: NRC-000-PRIN-v*.md consumption count from 15 to 17 commands
- **Note**: These commands were documented in Tier 11 but missing from the actual DSM table

### 2026-01-28 - Standardized Filename Patterns

- **Updated**: All filename references now use Document ID pattern `NRC-{PROJECT_ID}-{TYPE}-v*.md`
- **Updated**: Multi-instance types use `NRC-{PROJECT_ID}-{TYPE}-{NUM}-v*.md` (ADR, DIAG, WARD, DMC)
- **Updated**: Subdirectory references use explicit patterns (`wardley-maps/NRC-*-WARD-*.md`, `diagrams/NRC-*-DIAG-*.md`)
- **Updated**: Vendor submissions use versioned pattern (`hld-v*.md`, `dld-v*.md`)
- **Version**: Bumped to 1.0.0

### 2026-01-22 - Added Pages Command

- **Added**: `/ninjarchi.pages` command (40th NinjArchi command) for GitHub Pages documentation site generation with Mermaid diagram support
- **Category**: Documentation & Publishing
- **Dependencies**: None (utility command)

### 2026-01-21 - Added FinOps Command

- **Added**: `/ninjarchi.finops` command (39th NinjArchi command) for FinOps strategy with cloud cost management, optimization, governance, and forecasting
- **Updated**: Tier 11 Operations to include finops command
- **Dependencies**: requirements (M), devops (R), diagram (R), principles (R)

### 2026-01-09 - Added DevOps, MLOps, and Operationalize Commands

- **Added**: `/ninjarchi.devops` command (34th NinjArchi command) for DevOps strategy with CI/CD pipelines, IaC, container orchestration
- **Added**: `/ninjarchi.mlops` command (35th NinjArchi command) for MLOps strategy with model lifecycle, training pipelines, serving, monitoring
- **Added**: `/ninjarchi.operationalize` command (36th NinjArchi command) for operational readiness with SRE practices, runbooks, DR/BCP
- **Updated**: Tier 11 Operations to include devops, mlops (AI projects), operationalize commands
- **Updated**: All 6 critical paths to include new commands in operations phase
- **Dependencies**:
  - devops: requirements (M), diagram (R), research (R), principles (R)
  - mlops: requirements (M), data-model (R), ai-playbook (R), research (R)
  - operationalize: requirements (M), servicenow (R), diagram (R), risk (R)

### 2025-01-06 - Added Platform Design Command

- **Added**: `/ninjarchi.platform-design` command (33rd NinjArchi command) for multi-sided platform strategy design using Platform Design Toolkit (PDT) methodology
- **Added**: platform-design row and column to dependency matrix
- **Added**: New critical path: "Australian Government Platform Strategy Path" showing where platform-design fits
- **Added**: Tier 5 "Strategic Planning (Platform Strategy)" for platform-design placement
- **Updated**: Tier 6 commands to optionally consume platform-design (research R, wardley R, diagram R)
- **Updated**: analyze to consume platform-design (O), principles-compliance (R), service-assessment (O)
- **Dependencies**: principles (M), stakeholders (R), requirements (R), wardley (R), risk (O), sbc (O), data-model (O)
- **Consumed by**: research (R), wardley (R), diagram (R), analyze (M), principles-compliance (R), service-assessment (R)
- **Use case**: Designing Government as a Platform (GaaP) services, data marketplaces, multi-sided platforms

### 2025-11-04 - Added Principles Compliance Command

- **Added**: `/ninjarchi.principles-compliance` command for measuring architecture principles adherence
- **Added**: principles-compliance row and column to dependency matrix
- **Updated**: All critical paths to include principles-compliance assessment
- **Updated**: Tier 10 (Regulated Industry) description to include principles-compliance command
- **Updated**: service-assessment to optionally consume principles-compliance output (O)
- **Dependencies**: principles (M), requirements (R), stakeholders (R), risk (R), data-model (R), HLD (R), DLD (R), hld-review (R), dld-review (R), traceability (R), dpia (R), dss (R), secure (R), ism (R)

### 2025-11-02 - Critical Fixes + Optional Dependencies

- **Added**: analyze row showing optional dependencies on all artifacts
- **Fixed**: service-assessment compliance dependencies changed from M to O (dss, ai-playbook, atrs, secure, ism, aiaf)
- **Fixed**: analyze compliance dependencies changed from M to O (dss, ai-playbook, atrs, ism)
- **Updated**: Critical paths reordered to show compliance commands before quality gates
- **Updated**: Tier 12 and Tier 10 (Regulated Industry) descriptions to reflect optional dependencies and iterative execution
- **Added**: 23 optional dependencies to complete matrix:
  - plan: principles, stakeholders, risk, sbc, requirements (5)
  - diagram: principles, DLD, dss, ai-playbook, atrs (5)
  - wardley: principles, dss, ai-playbook, atrs (4)
  - dss: diagram, wardley (2)
  - ai-playbook: diagram, wardley, atrs (3)
  - atrs: diagram, wardley (2)
  - secure: diagram (1)
  - ism: diagram (1)
  - aiaf: data-model, diagram (2)
  - sow: buyict, hld-review (2)
  - DLD: diagram (1)
- **Updated Templates**:
  - architecture-diagram-template.md: Added ATRS to Linked Artifacts
  - wardley-map-template.md: Added AI Assurance Framework/ATRS mapping sections for AI systems

### 2026-04-26 - Australian Tier 10 (Regulated Industry) Compliance Modernization

Formalized the 14 Tier 10 (Regulated Industry) Australian Government compliance and assessment commands. These are Tier 10 (Regulated Industry) compliance-assessment commands that are natively integrated into the NinjArchi workflow, consuming standard project artifacts (REQ, RISK, DATA, SECD).

**Australian Government Compliance Commands**:

- `/ninjarchi.au-dta` — DTA Digital Service Standard v2.0 Assessment. Depends on: requirements (M), data-model (R), risk (R). Produces NRC-*-DTA-*.md
- `/ninjarchi.au-irap` — IRAP & Cloud Security Assessment (PROTECTED). Depends on: requirements (M), risk (M), data-model (R), diagram (R). Produces NRC-*-IRAP-*.md
- `/ninjarchi.au-essential8` — ACSC Essential Eight Maturity Assessment. Depends on: requirements (M), risk (M), secure (R). Produces NRC-*-E8-*.md
- `/ninjarchi.au-privacy` — Australian Privacy Impact Assessment (OAIC). Depends on: requirements (M), data-model (M), risk (R). Produces NRC-*-PIA-*.md
- `/ninjarchi.au-cpr` — Commonwealth Procurement Rules (CPR) Assessment. Depends on: requirements (M), sbc (R), stakeholders (R). Produces NRC-*-CPR-*.md
- `/ninjarchi.au-ai-ethics` — Australian AI Ethics & Assurance Framework. Depends on: requirements (M), risk (R), data-model (R). Produces NRC-*-AIE-*.md
- `/ninjarchi.au-privacy` — Australian Privacy Principles (APP) Assessment. Depends on: requirements (M), data-model (R). Produces NRC-*-APP-*.md
- `/ninjarchi.secure` — Data Sovereignty & Hosting Certification Framework. Depends on: requirements (M), data-model (M), risk (R). Produces NRC-*-SOV-*.md
- `/ninjarchi.ism` — ISM Security Controls Mapping. Depends on: requirements (M), risk (M), diagram (R). Produces NRC-*-SECAL-*.md
- `/ninjarchi.atrs` — Australian Transparency Recording Standard for AI. Depends on: requirements (M), au-ai-ethics (R). Produces NRC-*-ATRS-*.md
- `/ninjarchi.aus-gov-secure-by-design` — ACSC Secure-by-Design Assessment. Depends on: requirements (M), diagram (R), risk (R). Produces NRC-*-SBD-*.md
- `/ninjarchi.austender-search` — AusTender & Digital Marketplace Discovery. Depends on: requirements (R), au-cpr (O). Produces NRC-*-TEND-*.md
- `/ninjarchi.cps-230` — APRA CPS 230 Operational Risk Assessment. Depends on: requirements (M), risk (M), stakeholders (R). Produces NRC-*-CPS230-*.md
- `/ninjarchi.buyict-requirements` — BuyICT Panel Procurement Matrix. Depends on: requirements (M), sbc (R). Produces NRC-*-BICT-*.md

**Key inter-dependencies among AU commands**:

- `risk` → feeds all compliance commands (R or M)
- `data-model` → feeds `au-pia`, `au-data-sovereignty`, `au-app-assessment` (M or R)
- `au-dta` → overarching assessment that relies on output from `au-irap` and `au-essential8`

**Typical Australian Government compliance path**:

```text
requirements → risk → data-model →
au-essential8 → au-irap → au-security-alignment → au-data-sovereignty →
au-pia → au-app-assessment → au-dta →
au-cpr → buyict-requirements → austender-search
```

**Typical Australian Government AI compliance path**:

```text
requirements → risk → data-model →
au-essential8 → au-irap → au-data-sovereignty →
au-ai-ethics → aus-gov-atrs →
au-dta → au-cpr
```

- **Updated**: Commands Documented count to exactly reflect the pure Australian Tier 10 (Regulated Industry) footprint.
- **Updated**: Matrix version date to 2026-04-26

