# Kiro Steering File – Australian Regulated Project

> Copy this file to the **root of your project** and customise each section for your specific project context.
> Kiro reads this file automatically to maintain persistent regulatory context across all sessions.

---

## Project Context

- **Jurisdiction**: Australia
- **Primary Regulatory Frameworks**: DTA, ACSC ISM, HCF, SOCI Act, APRA CPS 230/234, Privacy Act 1988 (APPs), TGA SaMD (if applicable)
- **Data Classification**: [e.g., PROTECTED / OFFICIAL:Sensitive / Public]
- **Cloud Strategy**: Sovereign-First (HCF Certified Strategic zones only)

---

## Core Principles (Persistent Context for Kiro)

- All PROTECTED data must remain in HCF Certified Strategic regions (`ap-southeast-2` Sydney or `ap-southeast-4` Melbourne).
- All AI/ML components must comply with Australia's AI Ethics Principles and the Australian AI Assurance Framework (AIAF).
- All procurements must follow Commonwealth Procurement Rules (CPR) and prefer BuyICT panels.
- All architectures must be designed with "Security and Sovereignty by Default".
- Digital Inclusion (WCAG 2.2 AA+) and Net Zero carbon considerations are mandatory.

---

## Key Constraints

- Maximum digital contract term: 3 years with mandatory transition-out clauses.
- All cloud services must support customer-managed keys (BYOK/EKM) where PROTECTED data is involved.
- 12-hour cyber incident reporting readiness (SOCI Act) must be designed in from day one.
- All AI decisions affecting individuals must be contestable and explainable (ATRS).

---

## Preferred Patterns

- Use BuyICT Digital Marketplace panels wherever possible (`/ninjarchi.buyict`).
- Check AusTender for existing market engagement before sourcing (`/ninjarchi.austender-search`).
- Prefer serverless and managed services with strong sovereignty controls.
- All data flows must be auditable and traceable (`/ninjarchi.traceability`).

---

## NinjArchi Commands — Kiro Steering

When I ask you to run NinjArchi commands, always:

1. Read existing `NRC-*` artifacts before generating new ones.
2. Apply the sovereignty and classification constraints above to every output.
3. Flag any recommendation that would place PROTECTED data outside HCF regions.
4. Use Australian English spelling throughout (e.g., "organised", "authorise").
5. Express all financial figures in **AUD ($)**.

---

*Kiro: Always respect these rules when generating code, architecture, or documentation for this project.*
