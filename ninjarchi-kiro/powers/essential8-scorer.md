# Power: Essential Eight Scorer

**Invoke when**: You want a quick ACSC Essential Eight maturity scorecard for a described
system configuration, before running `/ninjarchi.au-essential8`.

---

## What This Power Does

Scores a described system against ACSC Essential Eight ML0–ML3 for each strategy.
Outputs a maturity scorecard with the top remediation action per strategy.

---

## Scoring Rubric

For each strategy, determine the current maturity level based on the described controls:

| Level | Criteria |
|-------|---------|
| **ML0** | Strategy not implemented or only partially implemented |
| **ML1** | Strategy partially aligned to intent; significant gaps remain |
| **ML2** | Strategy mostly implemented; some gaps in coverage or automation |
| **ML3** | Strategy fully implemented, centrally managed, and automated |

---

## Eight Strategies

Score each from ML0 to ML3 and identify the single highest-priority remediation action:

1. **Application Control** — Is application execution restricted to an approved allowlist?
2. **Patch Applications** — Are critical patches applied within 48 hours; others within 2 weeks?
3. **Configure Microsoft Office Macro Settings** — Are macros disabled or restricted to signed/approved only?
4. **User Application Hardening** — Are browsers hardened; Flash/ads/Java blocked?
5. **Restrict Administrative Privileges** — Are admin accounts separate, with no web/email access?
6. **Patch Operating Systems** — Are OS patches applied within 48 hours (critical) and 2 weeks (others)?
7. **Multi-Factor Authentication** — Is phishing-resistant MFA in place for all remote and admin access?
8. **Regular Backups** — Are backups taken daily, tested regularly, and stored offline/immutably?

---

## Output Format

```
Essential Eight Maturity Scorecard — {System Name}
===================================================
1. Application Control:     ML{0-3}  {top remediation action}
2. Patch Applications:      ML{0-3}  {top remediation action}
3. Office Macro Settings:   ML{0-3}  {top remediation action}
4. User App Hardening:      ML{0-3}  {top remediation action}
5. Restrict Admin Privs:    ML{0-3}  {top remediation action}
6. Patch Operating Systems: ML{0-3}  {top remediation action}
7. MFA:                     ML{0-3}  {top remediation action}
8. Regular Backups:         ML{0-3}  {top remediation action}

Aggregate Maturity: ML{0-3}  (lowest single score)
Target Maturity: ML{target} (set by project security classification)

Top 3 priorities:
  1. {strategy} — {action}
  2. {strategy} — {action}
  3. {strategy} — {action}

Run /ninjarchi.au-essential8 for the full maturity assessment artifact.
```

> **Target guidance**: OFFICIAL → ML2 minimum | OFFICIAL:Sensitive → ML2 | PROTECTED → ML3
