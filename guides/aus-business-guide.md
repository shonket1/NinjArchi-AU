# NinjArchi Business & Product Guide (2026 Taxonomy)

This guide is designed for Product Managers, Delivery Managers, Business Analysts, and Executive Stakeholders. It explains how NinjArchi accelerates project delivery and guarantees "Compliance by Design" within the highly regulated Australian Government and APRA environments.

## 1. The Value Proposition

Enterprise architecture and compliance are traditionally viewed as bottlenecks that slow down agile delivery. NinjArchi transforms this paradigm by operating as a **Tier 10 Big4 Principal** co-pilot:

1. **Unblocks Funding Gates**: Architecture sequences automatically align with the **DAF (Digital Assurance Framework)** and **DRF (Digital Review Framework)**, ensuring you have the exact artifacts required to pass investment gateways.
2. **APRA CPS 230 / 234 Resilience**: Instead of treating risk as an afterthought, NinjArchi natively identifies "Severe but Plausible" scenarios and enforces operational tolerances from Day 1.
3. **End-to-End Traceability**: Every technical decision, data model, and vendor evaluation is mathematically traced back to your initial stakeholder drivers and business goals.

## 2. The Project Lifecycle Flow

NinjArchi bridges the gap between business strategy and technical execution through a structured, 4-phase workflow.

```mermaid
graph TD
    %% Define Styles
    classDef business fill:#e1f5fe,stroke:#01579b,stroke-width:2px;
    classDef technical fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px;
    classDef compliance fill:#fff3e0,stroke:#e65100,stroke-width:2px;

    %% Phases
    subgraph Phase 1: Business Discovery & DAF Gate 1
        A[Business Idea] -->|/ninjarchi.stakeholders| B(Stakeholder Analysis)
        B -->|/ninjarchi.requirements| C(Business Requirements)
        C -->|/ninjarchi.sbc| D(Strategic Business Case)
    end

    subgraph Phase 2: Technical Design & Procurement
        C -->|/ninjarchi.data-model| E(Data Model)
        E -->|/ninjarchi.diagram| F(Architecture Diagrams)
        C -->|/ninjarchi.research| G(Vendor / BuyICT Research)
    end

    subgraph Phase 3: Australian Governance & APRA
        E -->|/ninjarchi.dpia| H(Privacy Impact Assessment)
        F -->|/ninjarchi.au-essential8| I(Essential Eight Assessment)
        G -->|/ninjarchi.au-irap| J(IRAP & Sovereignty Assessment)
        C -->|/ninjarchi.au-dta| K(DTA DSS v2.0 Review)
    end

    subgraph Phase 4: Agile Delivery
        H & I & J & K --> L{Gateway Approval}
        L -->|Approved| M[Development Begins]
        L -->|Changes Needed| C
        C -->|/ninjarchi.backlog| N(Agile Backlog / Jira)
    end

    %% Apply Styles
    class A,B,C,D,N business;
    class E,F,G,M technical;
    class H,I,J,K,L compliance;
```

## 3. How Product Teams Interact with NinjArchi

While your Technical Architect will primarily drive the tool, Product Teams provide the vital strategic inputs that fuel the AI.

### 1. Requirements Definition (`/ninjarchi.requirements`)
Provide a brief, 1-page summary of your product vision. NinjArchi will flesh out the edge cases, Functional/Non-Functional requirements, and acceptance criteria. Crucially, it ensures that **Digital Inclusion (WCAG 2.2 AA)** and **Net Zero** carbon tracking metrics are embedded directly into the NFRs.

### 2. Vendor Selection & Build vs. Buy (`/ninjarchi.research`)
Before committing to an expensive build, run market research. NinjArchi will autonomously scour the web, evaluate the **BuyICT Cloud Marketplace**, and produce a comparison matrix detailing Total Cost of Ownership (TCO) and compliance status (IRAP/ISM).

### 3. Securing Approval (`/ninjarchi.sbc`)
Generate a Strategic Business Case (SBC) aligned to the Australia Benefit Realisation Framework / Australian guidelines. The AI synthesizes the risks, requirements, and vendor research into a board-ready document to secure your DAF funding.

### 4. Agile Backlog Generation (`/ninjarchi.backlog`)
Once funding is secured and the design is approved, NinjArchi translates the complex architecture documents into ready-to-work Epics and User Stories. This ensures developers are building exactly what the business requires, with all CPS 230 and DSS v2.0 acceptance criteria pre-written into the tickets.
