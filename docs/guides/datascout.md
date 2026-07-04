# Data Scout (`/ninjarchi.datascout`)

The `datascout` command prevents duplicate data engineering by discovering authoritative sources, APIs, and data catalogues for a specific business entity.

## Usage
`/ninjarchi.datascout Find authoritative APIs for validating Australian Business Numbers (ABN)`

## When to use
Use during **Phase 1 (Discovery)** or **Phase 2 (Design)** when defining integration layers and identifying the System of Record (SoR) for a data model.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

