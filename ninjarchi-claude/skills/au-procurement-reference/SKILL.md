---
name: au-procurement-reference
description: "This skill should be used when the user asks about BuyICT panels, AusTender, Commonwealth Procurement Rules, Statement of Work, vendor evaluation, Indigenous Procurement Policy, or when they are working on a procurement or vendor evaluation artifact."
paths:
  - "**/NRC-*-SOW-*.md"
  - "**/NRC-*-EVAL-*.md"
  - "**/NRC-*-BUYICT-*.md"
  - "**/NRC-*-AUSTND-*.md"
---

# Australian Procurement Reference

Quick-lookup reference for Australian Government procurement frameworks.
Auto-activates when working on SOW, evaluation, BuyICT, or AusTender artifacts.

---

## BuyICT — Key Panel Categories

| Panel | Scope | Max Contract Term |
|-------|-------|------------------|
| **ICT Hardware** | Hardware, peripherals, consumables | 3 years |
| **ICT Software** | Licences, SaaS, cloud subscriptions | 3 years |
| **Digital Marketplace** | Digital and ICT specialists, services | Project-based |
| **Cloud Marketplace** | IaaS, PaaS, managed cloud services | 3 years |
| **Telecommunications** | Networks, comms, mobility | 3 years |
| **Managed Services** | IT managed services, outsourcing | 5 years |

> **Source**: [BuyICT](https://www.buyict.gov.au)

---

## Commonwealth Procurement Rules — Key Thresholds

| Threshold | Requirement |
|-----------|-------------|
| Below $10,000 | Single quote acceptable (good judgement) |
| $10,000 – $80,000 | Minimum 1 written quote recommended |
| $80,000 – $200,000 | Minimum 3 written quotes required |
| Above $200,000 (goods/services) | Open tender via AusTender required |
| Above $7.5M (construction) | Open tender via AusTender required |

> Exceptions: urgency, sole supplier, security/confidentiality, approved pre-qualification scheme

---

## Indigenous Procurement Policy (IPP) — Mandatory Set-Asides

| Threshold | Requirement |
|-----------|-------------|
| Above $15,000 in remote areas | Mandatory set-aside for Indigenous suppliers |
| Above $7.5M anywhere (selected categories) | Mandatory set-aside for Indigenous suppliers |
| All contracts | Must consider IPP; report to Supply Nation |

> **Source**: [IPP](https://www.indigenous.gov.au/indigenous-procurement-policy)

---

## AusTender — Key Functions

| Function | Description |
|----------|-------------|
| **ATM (Approach to Market)** | Published open tenders |
| **SON (Standing Offer Notice)** | Panel arrangements (BuyICT panels) |
| **CN (Contract Notice)** | Published contracts above $10,000 |
| **APS Gazette** | Mandatory for most Commonwealth procurements |

> Search AusTender at [tenders.gov.au](https://www.tenders.gov.au)

---

## Value-for-Money Test (CPR Rule 4)

All procurements must demonstrate value for money against:

1. **Fitness for purpose** — meets the stated requirement
2. **Price** — total cost of ownership (TCO) including transition-out
3. **Risk** — delivery, commercial, security, sovereignty risk
4. **Supplier capability** — financial viability, experience, references
5. **Economic benefit** — AU industry participation, Indigenous business

---

## Evaluation Criteria Weights — Typical AU Gov

| Category | Typical Weight |
|----------|---------------|
| Technical capability / fit | 30–40% |
| Price / TCO | 20–30% |
| Security & sovereignty | 15–20% |
| Supplier capability & references | 10–15% |
| Transition & implementation | 10–15% |
| Indigenous / social value | 5% |

---

## NinjArchi Integration

- `/ninjarchi.buyict` — BuyICT panel matching and procurement requirements
- `/ninjarchi.austender-search` — AusTender market engagement scan
- `/ninjarchi.statement-of-work` — Outcome-based SOW generation
- `/ninjarchi.evaluate` — Weighted vendor evaluation matrix (CPR-aligned)
- `/ninjarchi.au-cpr` — Commonwealth Procurement Rules alignment check
