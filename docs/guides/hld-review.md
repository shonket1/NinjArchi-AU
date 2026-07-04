# HLD Review (`/ninjarchi.hld-review`)

The `hld-review` command acts as an automated Architecture Review Board (ARB), scoring a high-level design against standard scalability, resilience, and security heuristics.

## Usage
`/ninjarchi.hld-review Review the attached HLD for the microservices payment gateway`

## When to use
Use during **Phase 4 (Beta & Live)** prior to formal governance board submission to catch obvious architectural flaws early.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

