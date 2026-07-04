# NinjArchi + Kiro Quick Start Cheat Sheet
**Australian-First Architecture Intelligence**  
Last Updated: May 2026

> [!WARNING]
> All outputs are AI-generated. They must be reviewed by qualified human experts before any regulatory submission, board decision, or tender use.

---

## 1. Quick Commands (Type in Kiro Chat)

| Command | Purpose |
|---------|---------|
| `/ninjarchi.init` | Initialise NinjArchi workspace |
| `/ninjarchi.strategy` | High-level Enterprise Strategy |
| `/ninjarchi.sbc` | Strategic Business Case (Commonwealth Business Case Model) |
| `/ninjarchi.principles` | Architecture & Governance Principles |
| `/ninjarchi.stakeholders` | Stakeholder Analysis & RACI |
| `/ninjarchi.requirements` | Business, Functional & NFR Requirements |
| `/ninjarchi.risk` | Full Risk Register (CPS 230 aligned) |
| `/ninjarchi.secure` | Sovereignty, Security & HCF Audit |
| `/ninjarchi.ism` | Australian IRAP / ISM Assessment |
| `/ninjarchi.au-essential8` | ACSC Essential Eight Maturity |
| `/ninjarchi.au-dta` | DTA Digital Service Standard (10 criteria) |
| `/ninjarchi.au-ai-ethics` | AI Ethics Principles Assessment |
| `/ninjarchi.buyict` | BuyICT Panel Search & Procurement |
| `/ninjarchi.austender-search` | AusTender Market Engagement |
| `/ninjarchi.backlog` | Agile Epics + BDD Stories |
| `/ninjarchi.roadmap` | Phased Delivery Roadmap |
| `/ninjarchi.plan` | Detailed Project Plan + Gantt |
| `/ninjarchi.analyze` | Final Quality & Consistency Gate |

**Always run `/ninjarchi.analyze` after major commands.**

---

## 2. Recommended Workflow in Kiro

```
1. /ninjarchi.init
2. /ninjarchi.strategy
3. /ninjarchi.sbc
4. /ninjarchi.principles
5. /ninjarchi.stakeholders
6. /ninjarchi.requirements
7. /ninjarchi.secure          ← HCF + Sovereignty + Essential Eight
8. /ninjarchi.ism             ← IRAP / ISM Assessment
9. /ninjarchi.risk
10. /ninjarchi.backlog
11. /ninjarchi.roadmap
12. /ninjarchi.plan
13. /ninjarchi.analyze        ← Always last
```

---

## 3. Kiro Superpowers with NinjArchi

| Feature | How to Use |
|---------|-----------|
| **Specs** | Use structured specs to drive complex NinjArchi commands |
| **Steering Files** | Copy `steering/steering.md` to project root for persistent AU regulatory rules |
| **Hooks** | Auto-run `/ninjarchi.analyze` on save or commit |
| **Subagents** | Create specialised agents: Sovereignty Auditor, IRAP Checker, CPS 230 Validator |

---

## 4. Example Spec Prompt

```
Create a full CPS 230 and CPS 234 aligned risk register for our 
PROTECTED cloud migration project, using outputs from 
/ninjarchi.ism and /ninjarchi.secure.
```

---

## 5. Example Steering File Rules

Copy `ninjarchi-kiro/steering/steering.md` to the root of your project, then customise:

```markdown
- All PROTECTED data must remain in HCF regions (ap-southeast-2 or ap-southeast-4)
- All AI must comply with Australian AI Ethics Principles and AIAF
- All procurements must follow CPR and BuyICT panels
```

**Kiro Documentation**: https://kiro.dev  
**NinjArchi Documentation**: https://github.com/shonket1/ninjarchi

