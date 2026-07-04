# Power: BuyICT Panel Matcher

**Invoke when**: You want to identify the right BuyICT panel category and pre-populate
evaluation criteria before running `/ninjarchi.buyict` or `/ninjarchi.evaluate`.

---

## What This Power Does

Given a service description, suggests the most relevant BuyICT panel category,
key evaluation criteria, and recommended procurement pathway.

---

## Panel Matching Logic

### Step 1: Identify Service Type

| If the requirement is for... | Likely Panel |
|------------------------------|-------------|
| Hardware (servers, laptops, peripherals) | ICT Hardware |
| Software licences, SaaS subscriptions | ICT Software |
| Cloud (IaaS, PaaS, managed cloud) | Cloud Marketplace |
| Digital/ICT specialists, consulting | Digital Marketplace |
| Networks, telecoms, mobility | Telecommunications |
| Managed IT services, outsourcing | Managed Services |
| None of the above or mixed | Open tender (AusTender) |

### Step 2: Check Contract Value

| Value | Pathway |
|-------|---------|
| Below $10,000 | Direct source (single quote good practice) |
| $10,000 – $80,000 | Minimum 1 written quote via panel |
| $80,000 – $200,000 | Minimum 3 quotes via panel |
| Above $200,000 | Panel (if applicable) or AusTender open tender |

### Step 3: Sovereign & Security Fit Check

| Risk Factor | Panel Consideration |
|-------------|-------------------|
| PROTECTED data | Must be on ASD Certified Cloud Services list |
| OFFICIAL:Sensitive data | Strongly prefer ASD-certified providers |
| Indigenous supplier requirement | Check mandatory IPP set-aside thresholds |
| Domestic industry preference | Apply CPR Rule 4 value-for-money assessment |

---

## Recommended Evaluation Criteria by Category

### Digital Marketplace (ICT Specialists)
1. Technical skills match (35%)
2. Relevant experience (25%)
3. Daily rate / price (20%)
4. Cultural fit / delivery approach (10%)
5. Security clearance (if required) (10%)

### Cloud Marketplace
1. Technical capability / feature set (30%)
2. Security certification (ASD CCSL) (25%)
3. Price / TCO over 3 years (20%)
4. Sovereignty / data residency (15%)
5. Support & SLAs (10%)

### ICT Software
1. Functional fit (35%)
2. Price / TCO (25%)
3. Vendor viability (15%)
4. Security / compliance (15%)
5. Integration capability (10%)

---

## Output Format

```
BuyICT Panel Matcher — {Requirement Description}
=================================================
Recommended Panel:  {panel name}
Procurement Path:   {direct / 1-quote / 3-quote / open tender}
Contract Value Est: ${estimate}
Sovereign Risk:     Low / Medium / High → {action}

Evaluation Criteria (recommended weights):
  1. {criterion} ({weight}%)
  2. {criterion} ({weight}%)
  3. {criterion} ({weight}%)
  4. {criterion} ({weight}%)
  5. {criterion} ({weight}%)

IPP Consideration: {yes/no — threshold and action}
ASD CCSL Required: {yes/no — classification reason}

Next steps:
  → Run /ninjarchi.buyict for full requirements
  → Run /ninjarchi.evaluate for weighted vendor matrix
  → Run /ninjarchi.austender-search for market data
```
