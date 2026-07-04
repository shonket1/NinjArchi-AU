# Kiro Steering Files

Persistent context files that Kiro reads on every session to maintain regulatory and project rules.

Copy the relevant file(s) to `.kiro/steering/` in your project root.

---

## Available Steering Files

### Core (use in every project)

| File | Purpose |
|------|---------|
| [`ninjarchi-core.md`](ninjarchi-core.md) | NinjArchi artifact conventions, NRC-* IDs, Traceability Chain, Dependency Matrix |
| [`steering.md`](steering.md) *(starter template)* | Generic AU Gov base — customise for your project |

### Regulated Industry (pick one)

| File | Use When |
|------|---------|
| [`apra-regulated.md`](apra-regulated.md) | Banking, insurance, superannuation, financial market infrastructure |
| [`critical-infrastructure.md`](critical-infrastructure.md) | SOCI Act sectors: energy, water, comms, transport, health, defence industry |
| [`healthtech-tga.md`](healthtech-tga.md) | TGA SaMD, My Health Record, FHIR, clinical decision support |
| [`ai-ml-projects.md`](ai-ml-projects.md) | Any AI/ML system — GenAI, LLMs, recommendation engines, automated decisions |

### Developer / Contributor

| File | Use When |
|------|---------|
| [`ninjarchi-contributor.md`](ninjarchi-contributor.md) | Contributing to the NinjArchi toolkit itself |

---

## How Steering Files Work in Kiro

1. Copy the relevant file(s) to `.kiro/steering/` in your project root
2. Kiro reads all files in `.kiro/steering/` at session start
3. Rules persist across the entire session — no need to re-state them
4. You can combine multiple files (e.g., `ninjarchi-core.md` + `apra-regulated.md` + `ai-ml-projects.md`)

---

> These files live in `ninjarchi-kiro/steering/` and are **never overwritten** by `scripts/converter.py`.
