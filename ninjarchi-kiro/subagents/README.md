# Kiro Custom Subagents

Specialised autonomous AI agents for deep domain tasks in NinjArchi projects.
Invoke by asking Kiro to use the subagent, or reference the file directly.

---

## Available Subagents

| File | Purpose | Trigger Phrase |
|------|---------|---------------|
| [`sovereignty-auditor-agent.md`](sovereignty-auditor-agent.md) | Full project sovereignty audit — reads all NRC-* artifacts, checks HCF/ISM compliance, produces consolidated report | *"Run a full sovereignty audit on this project"* |
| [`cps230-resilience-agent.md`](cps230-resilience-agent.md) | CPS 230 resilience register — critical operations, SbP scenarios, MSP risk register | *"Generate a CPS 230 resilience register"* |
| [`procurement-advisor-agent.md`](procurement-advisor-agent.md) | Full procurement decision tree — BuyICT panel, CPR check, evaluation criteria, procurement approach doc | *"Help me determine the procurement approach for [requirement]"* |

---

## Subagents vs Powers

| | Powers | Subagents |
|--|--------|-----------|
| **Depth** | Quick structured checks (minutes) | Thorough autonomous analysis (longer) |
| **Output** | Inline findings in chat | Saved NRC-* artifact |
| **When to use** | Quick gate before proceeding | Full deliverable needed |

**Example**: Use `sovereignty-auditor.md` (power) for a quick scan of a new design.
Use `sovereignty-auditor-agent.md` (subagent) for a comprehensive audit with a saved report.

---

## How Subagents Work in Kiro

Reference the subagent file or use the trigger phrase:
- *"Use `ninjarchi-kiro/subagents/cps230-resilience-agent.md` to generate a resilience register"*
- *"Run a full sovereignty audit on this project"*

---

> These files live in `ninjarchi-kiro/subagents/` and are **never overwritten** by `scripts/converter.py`.
