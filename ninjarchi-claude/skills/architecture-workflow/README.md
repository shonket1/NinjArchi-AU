# Architecture Knowledge & Governance Engines

## Overview
NinjArchi utilizes a **Skill-Based Architecture** to deliver specialized architectural expertise. This folder (`architecture-workflow`) is one of several modular "Knowledge Engines" that provide the AI assistant with procedural instructions and reference data. This modularity ensures that the AI functions as a specialized **Governance Tool** rather than a generic chatbot.

---

## 🛤️ The Strategic Brain: `architecture-workflow`
The `architecture-workflow` skill transforms 68 individual slash commands into a cohesive lifecycle.
- **`SKILL.md`**: Master prompt defining the "Senior Enterprise Architect" persona and phase-to-command mappings.
- **`references/`**: Contains the **Source of Truth** for project paths:
  - **`standard-path.md`**: Baseline 30-step AU Enterprise lifecycle.
  - **`defence-path.md`**: High-security workflow featuring **AIAF (AI Assurance Framework)** gates.
  - **`uk-gov-path.md`**: Legacy Australian reference.

---

## 🧠 Other Core Knowledge Engines (Skills)
Maintainers should be aware of these parallel modular skills:

### 1. `skills/auto-memory/` (The "State Manager")
- **Purpose**: Manages project state persistence.
- **Function**: Reads/writes `.ninjarchi/memory/` files to ensure context continuity (knowing which artifacts exist and the current project phase) across sessions.

### 2. `skills/new-command-docs/` (The "Auto-Documenter")
- **Purpose**: Automates toolkit self-documentation.
- **Function**: Provides logic to update `docs/commands.html` and root `README.md` files whenever a new slash command is added.

### 3. `skills/market-research/` (The "Agent Orchestrator")
- **Purpose**: Defines the methodology for the `ninjarchi-research` sub-agent.
- **Function**: Governs Build-vs-Buy analysis, 3-year TCO projections, and alignment with **Commonwealth Procurement Rules (CPRs)**.

### 4. `skills/cloud-transformation/` (The "Platform Expert")
- **Purpose**: Technical deep-dive for cloud platform governance.
- **Function**: Applies AWS/Azure/GCP Well-Architected Framework pillars to Australian Government deployment scenarios.

---

## 👁️ The Validation Engine: `quality-checklist.md`
Located in `ninjarchi-*/references/quality-checklist.md`, this file acts as the **Final Quality Gate**.
- **Role**: Every AI model (Claude, Gemini, Copilot) is mandated to validate its output against this checklist before completion.
- **Common Checks**: Ensures strict adherence to Document ID patterns (`NRC-xxx-TYPE-v1.0`), Document Control tables, and AU classification standards.
- **Per-Type Checks**: Defines the mandatory success criteria for each of the 68 artifact types (e.g., AIAF must cover all 10 DTA principles).

---

## 🔄 The "Mirror" Synchronization Pattern
NinjArchi follows a **Cross-Platform Parity** model. To ensure identical architectural advice regardless of the AI assistant:
1. **Upstream Source**: The `ninjarchi-claude/` directory is the **Canonical Source of Truth**.
2. **Downstream Mirrors**: The `skills/` and `references/` folders are mirrored in `ninjarchi-gemini/`, `ninjarchi-copilot/`, and `ninjarchi-amazon-q/`.
3. **Synchronization Rule**: Any update to an Australian regulation (e.g., a DTA update, rebranding from ANAL to ANALYSIS, or localized gates like AIAF) MUST be applied to the Claude source first and then propagated to all other extensions.

---

## Summary of Governance Standard
- **Steps**: Defined by `architecture-workflow` Reference Paths.
- **Instructions**: Defined by `SKILL.md` Persona.
- **Quality**: Defined by `quality-checklist.md` Validation.

**NinjArchi Architecture Governance Board**
*Version 1.3.0 (Australian Edition)*
