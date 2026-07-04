# Expanded Analysis: APRA CPS 230 vs CPS 234 (Focus on Resilience)
**For NinjArchi AI Reasoning Engine – 25 April 2026**

### 1. Expanded Explanation of CPS 230 (Operational Risk Management)

**CPS 230** is APRA’s primary prudential standard for **operational risk and resilience**. It came into full effect on **1 July 2025** and replaced the previous separate standards CPS 231 (Outsourcing) and CPS 232 (Business Continuity Management).

**Core Purpose**:
- Ensure regulated entities (banks, insurers, superannuation funds, RSE licensees) identify, assess, manage, and report operational risks in a way that protects financial stability and customers.

**Key Requirements (2026)**:
- **Critical Operations**: Entities must identify and document all “critical operations” — functions whose failure would materially impact financial stability, customers, or the entity itself.
- **Tolerance Levels**: For each critical operation, define:
  - Maximum Tolerable Disruption (time the operation can be down)
  - Maximum Acceptable Data Loss
- **Severe but Plausible Scenarios**: Entities must test resilience against realistic worst-case scenarios (e.g., major cyber attack, regional outage, key vendor failure).
- **Service Provider Management**: Strong oversight of third- and fourth-party risks (including cloud providers).
- **Board Accountability**: Annual Board attestation on the adequacy of the operational risk framework.
- **Integration with CPS 234**: Cyber resilience is explicitly part of operational resilience.

CPS 230 is **mandatory and enforceable** by APRA.

---

### 2. Comparison: CPS 230 vs CPS 234 (Resilience Focus)

| Aspect                          | CPS 230 (Operational Risk)                          | CPS 234 (Information Security)                     | How They Overlap / Complement |
|--------------------------------|-----------------------------------------------------|----------------------------------------------------|-------------------------------|
| **Primary Focus**              | All operational risks (people, processes, systems, third parties) | Information security and cyber resilience          | CPS 234 is a subset of CPS 230 |
| **Resilience Scope**           | Broad operational resilience (continuity, recovery, service providers) | Cyber-specific resilience (protect, detect, respond, recover) | CPS 230 requires CPS 234 to be embedded |
| **Critical Operations**        | Must identify and set tolerance levels for all critical operations | Focuses on critical information assets and systems | CPS 230 uses CPS 234 controls to protect critical operations |
| **Scenarios**                  | “Severe but plausible” operational scenarios (incl. cyber) | Cyber-specific threat scenarios                    | CPS 230 requires testing that includes CPS 234 scenarios |
| **Board Accountability**       | Annual Board attestation on overall operational risk framework | Board oversight of information security            | CPS 230 attestation includes CPS 234 effectiveness |
| **Third-Party Risk**           | Strong focus on outsourcing and fourth-party risk   | Third-party cyber risk (e.g., cloud providers)     | Both require robust vendor assessment |
| **Reporting**                  | Material operational incidents to APRA             | Material information security incidents within 72 hours | Overlapping reporting obligations |
| **Enforceability**             | High (APRA can impose capital add-ons or restrictions) | High (part of operational risk framework)          | CPS 234 non-compliance can trigger CPS 230 issues |

**Key Insight**:
- **CPS 234 is cyber resilience**.
- **CPS 230 is overall operational resilience** (of which cyber is a major part).
- In practice, CPS 234 controls are the main way entities demonstrate CPS 230 resilience for information systems and technology.

---

### 3. Practical Recommendations for NinjArchi

#### Cross-Cutting Guidance for All Commands
> “When addressing operational resilience, always evaluate both CPS 230 (broad operational risk and tolerance levels) and CPS 234 (cyber-specific controls). Show how the architecture satisfies both standards together.”
