# NinjArchi Technical & Administration Guide

This guide details the internal mechanics of NinjArchi for technical administrators and developers maintaining or extending the system.

## Architecture Overview

NinjArchi operates as a multi-platform toolkit (Claude, Copilot, Gemini). It provides architecture-specific prompts, autonomous research agents, and background automation hooks to streamline governance.

The core components reside in the respective extension folders (e.g., `ninjarchi-claude/`):
- `commands/`: Markdown files defining the prompt logic for slash commands (e.g., `/ninjarchi.pia`).
- `agents/`: Autonomous agent definitions that perform multi-step, tool-heavy tasks (e.g., web research).
- `hooks/`: Background scripts that monitor CLI/IDE events.
- `templates/`: Base Markdown templates injected during artifact generation.

## Commands (The Specification Layer)
Each command acts as a specification for the LLM. When a user invokes a command (e.g., `/ninjarchi.requirements`), the LLM receives the prompt defined for that extension.

These files dictate:
1. **Required Context**: What existing files to read first (e.g., read stakeholders before writing requirements).
2. **Template Retrieval**: Instructions to look for a custom template in `.ninjarchi/templates/` before falling back to the extension default.
3. **Reasoning Steps**: Specific analytical steps the LLM must take (e.g., evaluating DTA Digital Service Standard points, or mapping APP compliance for Australian Privacy).

## Autonomous Agents
Agents are invoked when the LLM determines a task requires extensive research or tool usage (e.g., `ninjarchi-aws-research`).
Agents act as specialized sub-instances of the LLM. They have permission to use `WebSearch` and `WebFetch` to read documentation, and MCP tools to gather specific data. For the Australian context, these agents are configured to search for `ap-southeast-2` availability and BuyICT procurement status.

## Automation Hooks
Hooks run in the background during specific lifecycle events.

- **SessionStart**: Injects global project context and alerts the LLM to new external files.
- **BeforeAgent**: Injects project artifact inventory.
- **BeforeTool / AfterTool**: Used for filename validation (`NRC-{ID}-{TYPE}-vX.X.md`) and manifest updates.

## Customizing the Installation

Administrators can set up global template overrides for their organization:
1. Initialize a repository with NinjArchi.
2. Run `/ninjarchi.customize all`.
3. Modify the templates in `.ninjarchi/templates/` with your corporate branding, specific ID schemes, and policy links (e.g., DTA or internal policy).
4. Commit this `.ninjarchi/` directory to your company's architecture repository. Anyone cloning the repo and using NinjArchi will automatically use the corporate templates instead of the extension defaults.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

