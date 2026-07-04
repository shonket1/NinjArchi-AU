# Power: CPR Compliance Check

**Invoke when**: Reviewing a procurement approach against Commonwealth Procurement Rules.

---

## CPR Gate Checklist

### Rule 4 — Value for Money
- [ ] Value-for-money analysis documented (fitness, price, risk, supplier capability, economic benefit)
- [ ] TCO calculated (not just purchase price)
- **BLOCKER**: No value-for-money analysis

### Quote Thresholds
- [ ] Below $10K: single quote recorded
- [ ] $10K–$80K: at least 1 written quote
- [ ] $80K–$200K: at least 3 written quotes
- [ ] Above $200K: open tender via AusTender (unless panel applies)
- **BLOCKER**: Threshold not met without documented exemption

### Indigenous Procurement Policy (IPP)
- [ ] Contracts above $15K in remote areas: mandatory Indigenous supplier set-aside considered
- [ ] Contracts above $7.5M in selected categories: mandatory set-aside considered
- **WARNING**: IPP threshold met but not addressed

### Panel & Standing Offers
- [ ] If using a panel: confirm the supplier is on the applicable SON
- [ ] Panel use documented with SON reference number
- **BLOCKER**: Supplier not on stated panel

### Contract Terms
- [ ] Contract term ≤ 3 years (ICT) or ≤ 5 years (managed services) unless justified
- [ ] Transition-out provisions included
- **WARNING**: No transition-out clause

### Accountable Authority Instructions (AAIs)
- [ ] Entity's AAIs reviewed for additional requirements
- **WARNING**: AAIs not referenced

---

## Output Format

```
CPR Compliance Check — {Procurement Description}
==================================================
Value for Money:    ✅/❌  {finding}
Quote Threshold:    ✅/❌  {finding}
IPP:                ✅/⚠️  {finding}
Panel/SON:          ✅/❌  {finding}
Contract Terms:     ✅/⚠️  {finding}
AAIs:               ✅/⚠️  {finding}

GO / CONDITIONAL GO / NO-GO

Run /ninjarchi.au-cpr for the full CPR alignment check artifact.
```
