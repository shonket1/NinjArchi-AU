# NinjArchi Business & Product Guide (Australia)

This guide is designed for Product Managers, Business Analysts, and Business Stakeholders. It explains how NinjArchi accelerates project delivery, ensures compliance, and bridges the gap between business requirements and technical execution within the Australian Government and Enterprise context.

## The Value Proposition

Historically, enterprise architecture and compliance have been seen as bottlenecks. NinjArchi transforms this by acting as an intelligent co-pilot that:

1. **Accelerates Discovery**: Automatically converts rough business ideas into structured requirements and user stories aligned with the DTA Digital Service Standard.
2. **Ensures "Compliance by Design"**: Rather than retrofitting compliance at the end of a project, NinjArchi evaluates privacy (Privacy Act 1988) and security (ACSC Essential Eight, ISM) dynamically as the design evolves.
3. **Maintains Traceability**: Every technical decision can be traced back to a specific business requirement, ensuring the technical team builds exactly what the business needs.

## The Project Lifecycle Flow

Below is the standard workflow from a business idea to technical execution in the Australian context.

```mermaid
graph TD
    %% Define Styles
    classDef business fill:#e1f5fe,stroke:#01579b,stroke-width:2px;
    classDef technical fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px;
    classDef compliance fill:#fff3e0,stroke:#e65100,stroke-width:2px;

    %% Phases
    subgraph Phase 1: Business Discovery
        A[Business Idea] -->|    /ninjarchi.stakeholders| B(Stakeholder Analysis)
        B -->|    /ninjarchi.requirements| C(Business Requirements)
        C -->|    /ninjarchi.sbc| D(Strategic Business Case)
    end

    subgraph Phase 2: Technical Translation
        C -->|    /ninjarchi.data-model| E(Data Model)
        E -->|    /ninjarchi.diagram| F(Architecture Diagram)
        C -->|    /ninjarchi.research| G(Vendor/SaaS Research)
    end

    subgraph Phase 3: Australian Governance & Compliance
        E -->|    /ninjarchi.pia| H(Privacy Impact Assessment)
        F -->|    /ninjarchi.au-essential8| I(Essential Eight Assessment)
        G -->|    /ninjarchi.au-irap| J(IRAP Cloud Assessment)
        C -->|    /ninjarchi.soci| K(SOCI / CIRMP Assessment)
        F -->|    /ninjarchi.cps-230| O(APRA Resilience Modelling)
    end

    subgraph Phase 4: Delivery
        H & I & J & K & O --> L{Governance Approval}
        L -->|Approved| M[Development Begins]
        L -->|Changes Needed| C
        C -->|    /ninjarchi.backlog| N(Agile Backlog / Jira)
    end

    %% Apply Styles
    class A,B,C,D,N business;
    class E,F,G,M technical;
    class H,I,J,K,L compliance;
```

## How Product Teams Interact with NinjArchi

While the Technical Architect will primarily drive the tool, Product Teams provide the vital inputs.

### 1. Requirements Definition
Instead of writing a 50-page BRD, you can provide a 1-page summary of your product vision.
The architect will run `    /ninjarchi.requirements [Your Summary]`. NinjArchi will flesh out the edge cases, non-functional requirements, and acceptance criteria for your review, aligned with Australian accessibility and security standards.

### 2. Vendor Selection (Build vs. Buy)
If your team is deciding whether to buy a SaaS product or build internally, the architect can run `    /ninjarchi.research [Topic]`.
NinjArchi will autonomously research the market, check the **BuyICT Cloud Marketplace**, and produce a comparison matrix detailing Total Cost of Ownership (TCO) and Australian compliance status (IRAP/ISM).

### 3. Regulated Industry Compliance (APRA & SOCI)
For enterprise and critical infrastructure, generic security is no longer enough. The architect can run `    /ninjarchi.cps-230` to instantly model APRA Operational Resilience limits, or `    /ninjarchi.soci` to validate the design against the strict 12-hour cyber incident reporting rules, saving weeks of manual risk mapping.

### 4. Procurement
If a vendor is selected, `    /ninjarchi.evaluate` can be used to generate evaluation artifacts that align with the **Commonwealth Procurement Rules (CPRs)**, saving weeks of drafting time and ensuring value-for-money.

### 5. Agile Backlog Generation
Once the design is approved, `    /ninjarchi.backlog` translates the complex architecture documents into ready-to-work Epics and User Stories for your agile board (e.g., Jira), ensuring the developers' tasks perfectly match the business requirements and Australian compliance controls.

## Summary

NinjArchi ensures that your business goals are translated securely, compliantly, and rapidly into technical execution, specific to the Australian regulatory landscape.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

