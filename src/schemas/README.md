# NinjArchi Schema Engine (`src/schemas/`)

Welcome to the structural brain of the NinjArchi engine. This directory holds the metadata schemas for the upcoming **NinjArchi Extensibility SDK**.

> [!WARNING]
> **Future SDK Layer**: The schemas in this directory are currently **inactive** in the core repository (v1.3.x). The IDE extensions currently use the Markdown templates directly. These YAML files are preserved here as the architectural foundation for a future programmatic validation SDK, where a new `NinjarchiParser` will enforce strict structural requirements.
> 
> For now, if you are contributing new commands, do not edit these YAML files. Please create Markdown files in `ninjarchi-claude/commands/` directly.

---

## 1. The Validators (`schema.*.json`)
At the root of this folder, you will find the core JSON Schemas. These act as strict validators to ensure our YAML configurations are always healthy.

*   **`schema.command.json`**: Enforces the structure for all AI commands. It mandates that every command has an `id`, a mapped taxonomy `tier`, and an explicit `dependencies` array.
*   **`schema.agent.json`**: Enforces the structure for autonomous sub-agents. It mandates explicit `tool_permissions` and `trigger_events` to ensure zero-trust boundaries around AI execution.

## 2. The Blackboard Configs (`commands/`)
The `commands/` sub-directory contains the actual YAML configuration file for every single NinjArchi command (e.g., `na.sbc.yaml`, `na.soci.yaml`). 
In the future SDK, this folder will power the **Blackboard Pattern**. 
1.  **Dependencies**: The `dependencies: []` array tells the engine exactly which upstream artifacts to physical read from the workspace.
2.  **Context Injection**: The engine injects those artifacts into the AI's prompt *before* running the command, ensuring 100% architectural traceability and preventing AI hallucinations.
3.  **Tier Execution**: The `tier: X` field tells the engine where the command fits into the **13-Tier Taxonomy (Tiers 0-12)**. Regulated commands (like APRA or SOCI) run at Tier 10.

## 3. The Autonomous Agents (`agents/`)
The `agents/` sub-directory defines specific sub-agents that are triggered automatically based on events, rather than manual user commands.
