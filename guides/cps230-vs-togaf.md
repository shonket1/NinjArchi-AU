# Expanded Analysis: CPS 230 vs TOGAF Framework
**For NinjArchi AI Reasoning Engine – 25 April 2026**

### 1. What is CPS 230? (Expanded Explanation)

**CPS 230 – Operational Risk Management** is APRA’s current, mandatory prudential standard for all APRA-regulated entities (banks, insurers, superannuation funds, RSE licensees, etc.).

- **Effective Date**: 1 July 2025 (fully replaced CPS 231 Outsourcing and CPS 232 Business Continuity).
- **Core Objective**: To ensure entities identify, assess, manage, and report on **operational risks** in a way that protects the stability of the financial system and the interests of depositors/policyholders.

#### Key Requirements of CPS 230 (2026)
- **Critical Operations** identification and mapping.
- **Tolerance Levels** (replaces old RTO/RPO): Maximum Tolerable Disruption and Maximum Acceptable Data Loss for each critical operation.
- **“Severe but plausible” scenario testing** (must be conducted and reported to the Board).
- **Service Provider Management** (third- and fourth-party risk, including cloud providers, data centres, and managed service providers).
- **Board Accountability**: Annual attestation by the Board on the adequacy of the operational risk management framework.
- **Strong integration with CPS 234** (Information Security) – cyber resilience is now explicitly part of operational resilience.

CPS 230 is **prescriptive and enforceable**. Non-compliance can result in APRA enforcement action, increased capital requirements, or restrictions on business activities.

---

### 2. Comparison: CPS 230 vs TOGAF Framework

| Aspect                     | CPS 230 (APRA)                              | TOGAF (The Open Group)                     | How They Complement Each Other in NinjArchi |
|---------------------------|---------------------------------------------|--------------------------------------------|---------------------------------------------|
| **Nature**                | Mandatory regulatory standard               | Voluntary enterprise architecture methodology | CPS 230 sets the **“what must be done”**; TOGAF provides the **“how to structure it”**. |
| **Focus**                 | Operational resilience, risk management, service providers | Holistic enterprise architecture (Business, Data, Application, Technology) | TOGAF ADM Phase A/B can feed into CPS 230 Critical Operations identification. |
| **Risk Approach**         | Prescriptive “severe but plausible” scenarios, tolerance levels, Board attestation | Risk management is part of ADM but not prescriptive | NinjArchi can use TOGAF to build the architecture view, then overlay CPS 230 tolerance levels and testing requirements. |
| **Governance**            | Board-level accountability and annual attestation | Architecture Governance Framework (ADM Phase G) | NinjArchi can generate both the TOGAF Architecture Governance model and the CPS 230 Board attestation-ready Risk Register. |
| **Scope**                 | Operational risk only (includes cyber, outsourcing, continuity) | Full enterprise architecture | CPS 230 is narrower but deeper on resilience; TOGAF is broader. |
| **Enforceability**        | Enforced by APRA with potential penalties   | Self-imposed by the organisation           | NinjArchi must treat CPS 230 outputs as **regulatory** (higher liability) while TOGAF outputs as **methodological**. |
| **Australian Relevance**  | Mandatory for all APRA-regulated entities   | Widely used but voluntary                  | NinjArchi’s `na.cps-230` is a compliance command; TOGAF is referenced in `na.sbc`, `na.strategy`, and `na.hld-review`. |

**Key Insight for NinjArchi**:
- **CPS 230 is the regulatory “must”** – it defines the minimum legal bar.
- **TOGAF is the methodological “how”** – it provides the structured way to build and govern the architecture that meets CPS 230.

They are **highly complementary**: TOGAF gives the architecture framework; CPS 230 gives the resilience and risk guardrails that must be embedded inside that framework.

---

### 3. Recommendations for NinjArchi AI Reasoning Engine

#### For the `na.cps-230` Command
- Strengthen the prompt to explicitly require **TOGAF ADM Phase B (Business Architecture)** mapping when identifying Critical Operations.
- Add a section in the output template: **“TOGAF Alignment Mapping”** showing how the CPS 230 controls sit inside the broader EA framework.

#### For the `na.strategy` / `na.sbc` Commands
- Require the generated strategy to show how the Target State Architecture will satisfy CPS 230 tolerance levels and scenario testing requirements.

#### For the Overall Suite
- Create a new cross-cutting instruction for all regulated commands:  
  > “Wherever possible, map regulatory requirements (CPS 230, SOCI, TGA-SaMD, etc.) back to TOGAF ADM phases to provide both compliance and architectural coherence.”
