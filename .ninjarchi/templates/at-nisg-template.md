# DEPRECATION & MIGRATION NOTICE: Austrian NISG

This template (`at-nisg-template.md`) has been formally deprecated as NinjArchi has standardized on a 100% Australian Government Tier-14 compliance architecture.

## How to migrate your architecture:

If your previous architecture required compliance with the Austrian Netz- und Informationssystemsicherheitsgesetz (NISG) or the EU NIS2 Directive, you must now map these cyber resilience requirements to the **Australian Cyber Security Centre (ACSC) Essential Eight** and the **Information Security Manual (ISM)**.

**Please use the following official Australian templates instead:**
1. `/ninjarchi.au-essential8` -> Generates the ACSC Essential Eight Maturity Assessment.
2. `/ninjarchi.au-security-alignment` -> Generates the ISM Security Controls Mapping.
3. `/ninjarchi.aus-gov-secure-by-design` -> Generates the Secure-by-Design Assessment.

*For detailed mapping of international frameworks to Australian equivalents, please see `docs/guides/regional/README.md`.*
