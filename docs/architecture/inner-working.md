# NinjArchi: Inner Workings & Technical Architecture

This document serves as a technical guide for the engineering and architecture teams to understand how NinjArchi functions under the hood. It explains the core mechanisms that drive the AI agents, enforce quality, and maintain compliance.

## 1. The Core Brain: `DEPENDENCY-MATRIX.md`

The `DEPENDENCY-MATRIX.md` file is not just documentation—it is the operational "brain" of the NinjArchi workflow.

- **How it works:** When an AI agent (Claude, Copilot, or Gemini) is asked "What should I do next?", it does not rely on its foundational training. Instead, the agent is explicitly instructed via its system prompt (`SKILL.md`) to read the `DEPENDENCY-MATRIX.md` file located in the user's project root.
- **Why this matters:** This matrix defines the strict sequence of operations. For example, it dictates that an `au-irap` assessment cannot be performed until the `risk` and `data-model` artifacts exist. By controlling this matrix, we strictly control the AI's behavior and recommendations, ensuring users are forced down the correct Australian Tier 10 (Regulated Industry) compliance pathways.

## 2. Project Initialization (`ninjarchi init`)

When a user runs the initialization command (e.g., `/ninjarchi.init`), the system performs several critical scaffolding steps:

1. **Scaffolding:** It creates the standard `.ninjarchi/` directory structure in the user's workspace.
2. **Matrix Injection:** The `ninjarchi_cli` Python script (`src/ninjarchi_cli/__init__.py`) actively copies the master `DEPENDENCY-MATRIX.md` from the global repository into the local project's `docs/` folder. This local copy is what the AI agent reads.
3. **Template Injection:** It copies all the required Markdown templates (e.g., `au-irap-template.md`) into `.ninjarchi/templates/`.

## 3. The Quality Gate: `quality-checklist.md`

NinjArchi enforces strict enterprise quality standards automatically before any file is saved to the disk.

- **The Mechanism:** Every AI extension has a `references/quality-checklist.md` file. 
- **The Enforcement:** The AI's internal system instructions dictate that *before* it generates an artifact (like an Architecture Decision Record or a Risk Register), it must internally run the generated content against the specific criteria listed in `quality-checklist.md`.
- **The Rules:** If the content fails the checklist (e.g., a Data Flow Diagram is missing trust boundaries, or an Essential Eight assessment is missing a threat model), the AI is instructed to revise its own output before presenting it to the user. This acts as a self-correcting "Quality Gate".

## 4. Execution Engine Hooks (`config/doc-types.mjs`)

The `doc-types.mjs` file serves as the internal registry for the system. 

- **Purpose:** It maps the command names (like `au-irap`) to the actual Document Type categories (like `Compliance`). 
- **Downstream Impact:** If a document type is not registered here, the internal workflow engine cannot properly categorize it, leading to generation errors or failures in cross-referencing. The recent modernization purged all legacy Australian/French document types from this registry to ensure a pure Australian ecosystem.

## 5. Multi-Platform Sync Engine (`converter.py`)

NinjArchi supports multiple AI ecosystems (Claude, Gemini, GitHub Copilot). To maintain parity without manual duplication, we use a source-of-truth syncing mechanism.

- **The Claude Source of Truth:** `ninjarchi-claude` is treated as the primary repository for all prompts, commands, and checklists.
- **The Converter Script:** The `scripts/converter.py` script algorithmically parses the Claude implementation and automatically translates the system instructions, templates, and reference materials into the specific formats required by Gemini and Copilot. This ensures that an update to an Australian compliance checklist in Claude is instantly propagated to all other platforms.

