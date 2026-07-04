# DEPRECATION & MIGRATION NOTICE: Austrian BVergG (Public Procurement)

This template (`at-bvergg-template.md`) has been formally deprecated as NinjArchi has standardized on a 100% Australian Government Tier-14 compliance architecture.

## How to migrate your architecture:

If your previous architecture required compliance with the Austrian Bundesvergabegesetz (BVergG 2018) for public sector procurement, you must now map these requirements to the **Commonwealth Procurement Rules (CPR)** and the **BuyICT / Digital Marketplace** frameworks used by the Australian Government.

**Please use the following official Australian templates instead:**
1. `/ninjarchi.au-cpr` -> Generates the Commonwealth Procurement Rules Assessment.
2. `/ninjarchi.austender-search` -> Discovers procurement pathways on AusTender.
3. `/ninjarchi.buyict-requirements` -> Maps requirements to the DTA BuyICT panel.

*For detailed mapping of international frameworks to Australian equivalents, please see `docs/guides/regional/README.md`.*
