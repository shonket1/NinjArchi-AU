# Power: AIAF Gate

**Invoke when**: You want to run a quick AI Assurance Framework assessment on an AI/ML system
description before generating a full `/ninjarchi.au-ai-ethics` artifact.

---

## What This Power Does

Runs an 8-point AIAF assessment and outputs a RAG (Red/Amber/Green) scorecard per principle
with the required evidence items for each.

---

## 8-Point Assessment

For each principle, assess the described AI system and rate: `🟢 GREEN | 🟡 AMBER | 🔴 RED`

### 1. Human, Societal & Environmental Wellbeing
- Does the system create net benefit for people, society, and environment?
- Are negative externalities identified and mitigated?
- **Evidence needed**: Impact assessment, benefits realisation plan

### 2. Human-Centred Values
- Does the system respect human rights and democratic values?
- Are marginalised groups considered?
- **Evidence needed**: Human rights assessment, stakeholder consultation record

### 3. Fairness
- Has bias been tested across protected attributes (age, gender, ethnicity, disability)?
- Are outcomes equitable across population groups?
- **Evidence needed**: Bias test results, protected attribute analysis, disparity metrics

### 4. Privacy Protection & Security
- Is data minimised — only what's needed for the stated purpose?
- Is there a Privacy Impact Assessment?
- **Evidence needed**: PIA, data retention schedule, consent records

### 5. Reliability & Safety
- Has failure mode analysis been conducted?
- What happens when the model is wrong?
- **Evidence needed**: FMEA results, error rate benchmarks, fallback procedures

### 6. Transparency & Explainability
- Can the system explain its decisions in plain English?
- Is there an ATRS public record (if APS)?
- **Evidence needed**: Model card, ATRS record, explainability mechanism

### 7. Contestability
- Can affected individuals challenge a decision?
- Is there a human review pathway?
- **Evidence needed**: Appeals process documentation, human-in-the-loop design

### 8. Accountability
- Is there a named responsible officer for the AI system?
- Is there a governance structure with board-level oversight?
- **Evidence needed**: RACI, governance charter, responsible officer appointment

---

## Output Format

```
AIAF Gate Assessment — {System Name}
=====================================
1. Wellbeing:        🟢/🟡/🔴  {brief finding}
2. Human Values:     🟢/🟡/🔴  {brief finding}
3. Fairness:         🟢/🟡/🔴  {brief finding}
4. Privacy:          🟢/🟡/🔴  {brief finding}
5. Reliability:      🟢/🟡/🔴  {brief finding}
6. Transparency:     🟢/🟡/🔴  {brief finding}
7. Contestability:   🟢/🟡/🔴  {brief finding}
8. Accountability:   🟢/🟡/🔴  {brief finding}

Overall:  🟢 GO | 🟡 CONDITIONAL GO | 🔴 NO-GO

Missing evidence (required before production):
  1. {item}
  2. {item}

Run /ninjarchi.au-ai-ethics for the full assessment artifact.
```
