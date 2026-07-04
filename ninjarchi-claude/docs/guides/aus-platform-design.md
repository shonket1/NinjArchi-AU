# Platform Strategy Design Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.platform-design` designs multi-sided platforms using Platform Design Toolkit (PDT) methodology with 8 canvases for ecosystem analysis.

---

## Table of Contents

1. [What is Platform Design Toolkit](#what-is-platform-design-toolkit)
2. [When to Use This Command](#when-to-use-this-command)
3. [The 8 PDT Canvases](#the-8-pdt-canvases)
4. [Prerequisites](#prerequisites)
5. [Command Usage](#command-usage)
6. [Australian Government Context](#australian-government-context)
7. [Integration with NinjArchi Workflow](#integration-with-ninjarchi-workflow)
8. [Examples](#examples)
9. [Common Pitfalls](#common-pitfalls)
10. [Further Reading](#further-reading)

---

## What is Platform Design Toolkit

The **Platform Design Toolkit (PDT)** is an open-source methodology from [Boundaryless.io](https://boundaryless.io) for designing multi-sided platforms. It provides 8 interconnected canvases that help you systematically design platforms that:

- **Enable transactions** between supply and demand sides
- **Reduce transaction costs** (search, information, negotiation, coordination, enforcement)
- **Create network effects** (same-side, cross-side, data, learning)
- **Build defensible moats** through liquidity and ecosystem effects
- **Solve chicken-and-egg problems** through bootstrapping strategies

### Platform vs. Traditional Business

| Traditional Business | Platform Business |
|---------------------|-------------------|
| Creates value directly | **Enables others to create value** |
| Linear value chain | **Network of value exchanges** |
| Owns resources | **Orchestrates ecosystem** |
| Revenue from products | **Revenue from transactions/data** |
| Economies of scale | **Network effects** |

### Examples of Multi-Sided Platforms

- **Government**: myGov (citizens ↔ services), Digital Marketplace (buyers ↔ suppliers)
- **Healthcare**: My Health Record (patients ↔ providers), booking platforms
- **Education**: Online learning (students ↔ educators ↔ employers)
- **Procurement**: BuyICT (public sector ↔ suppliers)
- **Data**: Data marketplaces (data providers ↔ data consumers)

---

## When to Use This Command

### ✅ Use platform-design when

1. **Multi-sided market**: You have supply side + demand side (e.g., buyers & sellers, patients & providers)
2. **Transaction-based**: Value comes from enabling exchanges between parties
3. **Network effects**: More participants = more value for everyone
4. **Ecosystem strategy**: You're orchestrating, not just building
5. **Government as a Platform (GaaP)**: Designing reusable services/APIs for other departments

### ❌ Don't use platform-design when

1. **Single-sided product**: Traditional SaaS/software for one user type
2. **Linear workflow**: Sequential process without network dynamics
3. **Internal system**: No external ecosystem (use `/ninjarchi.diagram` instead)
4. **Simple integration**: Just connecting two systems (use `/ninjarchi.requirements`)

### Decision Tree

```text
Is there a supply side AND demand side?
├─ No → Use /ninjarchi.requirements + /ninjarchi.diagram
└─ Yes → Does value increase with more participants?
    ├─ No → Traditional marketplace (use /ninjarchi.requirements)
    └─ Yes → Use /ninjarchi.platform-design ✅
```

---

## The 8 PDT Canvases

### 1. Ecosystem Canvas

**Purpose**: Map all entities in your platform ecosystem

**Key Questions**:

- Who are the platform's supply side entities? (sellers, providers, creators)
- Who are the demand side entities? (buyers, consumers, learners)
- What supporting entities exist? (regulators, payment processors, data providers)
- How do they connect?

**Output**: Entity relationship diagram (Mermaid), entity classification table

**Example** (My Health Record appointment booking):

- Supply: GP practices, hospitals, specialists
- Demand: Patients, caregivers
- Supporting: DTA, Services Australia, payment gateway

---

## Prerequisites

### Required

1. **Architecture Principles** (`/ninjarchi.principles`)
   - Platform governance principles will reference these
   - Example: "Open Standards" principle → platform uses open APIs

### Recommended (enables auto-population)

2. **Stakeholder Analysis** (`/ninjarchi.stakeholders`)
   - Stakeholders → Entity portraits
   - Drivers → Performance pressures
   - Goals → Entity goals

3. **Requirements** (`/ninjarchi.requirements`)
   - Functional requirements → Platform capabilities
   - Data requirements → Data flows in transactions
   - Integration requirements → Supporting entities

4. **Wardley Maps** (`/ninjarchi.wardley`)
   - Component evolution → Build vs. buy decisions
   - Example: "Payment processing" at Commodity (0.9) → Use Services Australia / myGov platforms, don't build

---

## Command Usage

### Basic Usage

```text
/ninjarchi.platform-design Design My Health Record appointment booking platform
```

**Output**: Creates `projects/<id>/NRC-<id>-PLAT-v1.0.md` with all 8 canvases

---

## Australian Government Context

### Government as a Platform (GaaP)

The Australian Government's strategy treats common capabilities as platforms:

| Platform | Supply Side | Demand Side | Transactions |
|----------|------------|-------------|--------------|
| **Services Australia Pay** | Payment providers (Stripe, etc.) | Public sector services | Payment processing |
| **myGov Notify** | Telcos (SMS, email providers) | Government services | Notifications |
| **BuyICT Marketplace** | Suppliers (Cloud, Software) | Public sector buyers | Procurement |
| **DTA Design System** | Design contributors | Service teams | UI components, patterns |
| **myGovID** | Identity providers | Services needing auth | Identity verification |

**Platform Design Principles** (from GaaP):

1. **Common components**: Reusable across departments
2. **Open standards**: Avoid vendor lock-in
3. **Self-service**: Low friction onboarding
4. **API-first**: Programmatic access
5. **Data portability**: User owns their data

### Digital Service Standard

Platform designs must align with [DTA Digital Service Standard points](https://www.dta.gov.au/help-and-advice/about-digital-service-standard):

- **Point 3 (Agile and user-centred process)**: Support for iterative platform delivery
- **Point 7 (Use open standards and common platforms)**: Leverage myGov, myGovID, and DTA systems
- **Point 11 (Measure performance)**: Use standard KPIs for platform health

### Security and Assurance

Platform services assessed against Australian standards:

- **Essential Eight**: Mandatory security maturity (ACSC)
- **ISM Alignment**: Technical controls for PROTECTED workloads
- **IRAP Assessment**: Required for platform infrastructure providers
- **Privacy Act 1988**: APP compliance for all ecosystem data flows

### Digital Marketplace Integration

Platform designs often need to procure services via [BuyICT](https://buyict.gov.au):

- **Cloud Marketplace**: Buy cloud software/infrastructure
- **Digital Marketplace**: Commission custom development or specialists

Use `/ninjarchi.gcloud-search` to find relevant cloud services.

---

## Further Reading

### Australian Government Resources

- **DTA Digital Service Standard**: [dta.gov.au/help-and-advice/about-digital-service-standard](https://www.dta.gov.au/help-and-advice/about-digital-service-standard)
- **BuyICT Marketplace**: [buyict.gov.au](https://buyict.gov.au)
- **Cyber Security Strategy**: [cyber.gov.au](https://www.cyber.gov.au)

### Related NinjArchi Commands

- `/ninjarchi.au-dta` - DTA Digital Service Standard assessment
- `/ninjarchi.au-essential8` - Secure by Design for AU Government
- `/ninjarchi.au-ai-ethics` - AI Assurance Framework compliance
