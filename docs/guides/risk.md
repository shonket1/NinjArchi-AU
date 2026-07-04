# Risk Register Playbook

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.risk` creates a comprehensive risk register aligned with AS/NZS ISO 31000:2018 guidelines, the Commonwealth Risk Management Policy (CRMP), and NSW TPP20-08 for project and enterprise architecture risk management.

---

## The AS/NZS ISO 31000:2018 Process Flow

Australia has universally adopted the ISO 31000 standard across almost all federal, state, and corporate enterprise architectures. The following Mermaid diagram outlines the standard process workflow orchestrated by NinjArchi:

```mermaid
flowchart TD
    A[1. Communication and Consultation] --> B[2. Scope, Context, Criteria]
    B --> C{3. Risk Assessment}
    
    subgraph 3. Risk Assessment
    D[Identification] --> E[Analysis]
    E --> F[Evaluation]
    end
    
    C --> D
    F --> G[4. Risk Treatment]
    G --> H[5. Monitoring and Review]
    
    H -.->|Feedback Loop| A
    H -.->|Feedback Loop| B
    H -.->|Feedback Loop| C
```

---

## Command

```bash
/ninjarchi.risk Create risk register for <project>
```

Output: `projects/<id>/NRC-<id>-RISK-v1.0.md`

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Stakeholder Drivers (`STKE`) | **MANDATORY**: Defines risk owners, boundaries, and risk appetite |
| Architecture principles (`PRIN`) | Technical constraints generating compliance risks |
| Strategic Business Case (`SBC`) | Financial/Strategic risks |

---

## Risk Scoring Matrix (Australian Government Standard)

The system uses the standard Australian 5x5 Matrix (Likelihood × Consequence).

| Likelihood / Consequence | Insignificant (1) | Minor (2) | Moderate (3) | Major (4) | Severe (5) |
|---------------------|--------------|---------|------------|----------|---------------|
| **Almost Certain (5)** | Medium | High | High | Extreme | Extreme |
| **Likely (4)** | Medium | Medium | High | High | Extreme |
| **Possible (3)** | Low | Medium | High | High | High |
| **Unlikely (2)** | Low | Low | Medium | Medium | High |
| **Rare (1)** | Low | Low | Low | Medium | Medium |

---

## Risk Treatment Strategies (4Ts)

| Strategy | Description | When to Use |
|----------|-------------|-------------|
| **Accept (Retain)** | Tolerate the risk | Low impact/likelihood; Cost of mitigation outweighs benefit |
| **Mitigate (Reduce)** | Treat the risk | Reduce likelihood or impact via new controls |
| **Transfer (Share)** | Share the risk | Insurance, contracts, third parties |
| **Avoid** | Terminate the risk | Remove the risk source entirely (e.g., cancel feature) |

---

## Risk Register Data Schema

Every risk identified by NinjArchi is populated into the following Doc-as-Code markdown structure:

| Field | Description |
|-------|-------------|
| **Risk ID** | Unique identifier (e.g., RSK-001) |
| **Risk Category** | Strategic, Operational, Technical, Cyber Security, Compliance, Financial |
| **Architecture Domain** | Business, Data, Application, Technology (TOGAF Alignment) |
| **Risk Event** | A concise statement of what could happen (The "What") |
| **Causes** | The trigger or root cause of the event (The "Why") |
| **Impacts** | Direct consequences to the business/architecture |
| **Existing Controls** | Preventive or detective measures currently in place |
| **Control Effectiveness** | Adequate, Requires Improvement, or Inadequate |
| **Current Risk Rating** | Likelihood x Consequence |
| **Risk Treatment Strategy** | Avoid, Mitigate, Transfer, Accept |
| **Proposed Action Plan** | Specific, actionable steps to treat the risk |
| **Action Owner** | The specific role (not an individual's name) responsible |
| **Target Risk Rating** | Expected rating after Action Plan is implemented |

---

## Regulatory Alignment Map

When generating the register, NinjArchi adapts to your target architecture constraints:
1. **Federal Government**: Aligns with the Commonwealth Risk Management Policy (CRMP).
2. **NSW Government**: Aligns with the Internal Audit and Risk Management Policy for the General Government Sector (TPP20-08).
3. **Private Sector/Universal**: Defaults to AS/NZS ISO 31000:2018.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

