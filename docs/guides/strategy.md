# Enterprise Architecture Strategy (`/ninjarchi.strategy`)

The `strategy` command generates a foundational Enterprise Architecture Strategy document linking business drivers to technical target states.

## Usage
`/ninjarchi.strategy Create an architecture strategy for migrating our core banking platform to AWS`

## When to use
Use this during **Phase 0 (Planning)** or **Phase 1 (Discovery)** to align stakeholders on the technical vision before diving into specific high-level designs.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

