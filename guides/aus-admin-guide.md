# NinjArchi Technical & Administration Guide (2026 Taxonomy)

This guide details the internal mechanics of NinjArchi for technical administrators and developers maintaining or extending the system within Australian enterprise, government, and APRA-regulated environments.

## 1. System Architecture & Multi-AI Distribution

NinjArchi operates as a unified enterprise architecture toolkit distributed across major AI platforms: **Claude Code, Gemini CLI, GitHub Copilot, Kiro, and Codex CLI**.

The core source of truth resides in the `ninjarchi-claude/` directory. The automated build system (`scripts/converter.py`) synchronizes these core prompts, autonomous agents, and templates across all other AI platform extensions, ensuring 100% parity.

### Extension Components
- **`commands/`**: Markdown files defining the slash command logic (e.g., `/ninjarchi.au-dta`). Every command is hardcoded to adopt the **Tier 10 Big4 Principal** persona.
- **`agents/`**: Autonomous agent definitions (e.g., `ninjarchi-aws-research`) that leverage the Task tool, `WebSearch`, and `WebFetch` to perform deep-dive research without polluting the main chat context.
- **`skills/`**: Background capabilities that activate naturally (e.g., enforcing mandatory Sovereignty/HCF boundaries when generating Mermaid diagrams).
- **`templates/`**: Base Markdown templates injected during artifact generation, containing mandatory Document Control blocks.

## 2. Tier 10 (Regulated Industry) Governance Guardrails

All commands and prompts have been modernized to strictly enforce the **2026 AU Regulatory Mandates**. As an administrator, you must ensure that any new custom commands inherit these guardrails:

1. **APRA CPS 230 / 234**: Risk and operationalization commands natively map to "Severe but Plausible" scenarios and resilience tolerances.
2. **DAF / DRF Funding Gates**: Project sequence logic is tied to the Digital Assurance Framework and Digital Review Framework.
3. **DTA DSS v2.0**: All outputs strictly align with the Digital Service Standard v2.0, including BuyICT reuse checks.
4. **Sovereignty & HCF/IRAP**: The `mermaid-syntax` skill forces the AI to visually demarcate AU Sovereign Jurisdiction and IRAP PROTECTED zones in all generated diagrams.
5. **Net Zero & Digital Inclusion**: Strategy commands mandate carbon intensity tracking and WCAG 2.2 AA accessibility evaluations.

## 3. Autonomous Agents (The Researchers)

While standard commands natively format existing project data, NinjArchi employs **Autonomous Agents** (located in the `agents/` directory) to gather net-new information. 

An Autonomous Agent is a specialized sub-instance of the LLM designed for deep, multi-step execution.
1. **Trigger**: When a command like `/ninjarchi.research` is executed, an agent is spawned in the background.
2. **Tool Access**: Agents are granted elevated permissions to use `WebSearch`, `WebFetch`, and MCP servers (like AWS Knowledge).
3. **The Handoff**: The Agent aggregates the external research and "hands off" its findings back to the main Command logic, which then formats it into the final template. This keeps the primary chat context clean from messy search queries.

## 4. Skills (The Passive Listeners) & Multi-Platform Deployment

NinjArchi features conversational "Skills" (e.g., `mermaid-syntax`, `architecture-workflow`). Unlike explicit commands, Skills silently intercept natural language questions (e.g., *"How do I draw a C4 diagram?"*) and inject strict governance rules (e.g., *"Enforce AU Sovereignty boundaries"*) into the AI's response.

Deployment mechanics vary by AI platform:
- **Claude Code (Native Support)**: Skills are deployed via `SKILL.md` files in the `skills/` directory. Claude natively monitors chat and triggers the skill dynamically based on file paths and keywords.
- **GitHub Copilot**: Does not support dynamic background skills. Skill logic must be statically compiled into the global `.github/copilot-instructions.md` file.
- **Kiro**: Uses native **Steering Files** instead of global prompts. The compiled Knowledge Items are imported directly into Kiro's project configuration, ensuring the environment permanently remembers the guardrails without relying on `converter.py` payload injection.

## 5. Automation Hooks & Monitors

NinjArchi uses background scripts to maintain governance hygiene automatically.

- **SessionStart**: Injects global project context, ensuring the AI is aware of all existing artifacts (e.g., `NRC-000-PRIN-*.md`).
- **PreToolUse / PostToolUse**: Intercepts file writes to validate mandatory artifact filenames (`NRC-{ID}-{TYPE}-vX.X.md`) and updates the `manifest.json`.
- **stale-artifact-scan (Monitor)**: A background process that scans the `projects/` directory on startup to identify any architecture documents past their "Next Review Date" or stuck in DRAFT status for >14 days.

## 4. MCP Server Integrations

To empower the autonomous agents, NinjArchi bundles several Model Context Protocol (MCP) servers:
- **AWS Knowledge & Microsoft Learn**: Bundled by default, providing authoritative, hallucination-free cloud documentation for `/ninjarchi.aws-research` and `/ninjarchi.azure-research`.
- **Google Developer Knowledge**: Requires `GOOGLE_API_KEY` configuration.
- **govreposcrape**: Allows the AI to assess government code reuse and open-source strategies.

## 5. Customizing for Your Enterprise

Administrators can set up global template overrides tailored to their specific department or corporation:

1. Run `/ninjarchi.customize all` to scaffold the `.ninjarchi/templates/` directory.
2. Modify the templates to include your corporate branding, specific Document Control fields (e.g., Cost Centre, Security Classification), and tailored RACI matrices.
3. Commit the `.ninjarchi/` directory to your centralized architecture repository. Anyone cloning the repository will automatically inherit your corporate templates over the extension defaults.
