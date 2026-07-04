# NinjArchi Plugin for Claude Code

Enterprise Architecture Governance & Vendor Procurement Toolkit - a Claude Code plugin providing 68 slash commands for generating architecture artifacts.

## Installation

### Step 1: Add the marketplace

In Claude Code, run:

```bash
/plugin marketplace add shonket1/ninjarchi
```

### Step 2: Install the plugin

```text
/plugin
```

Go to the **Discover** tab, find **ninjarchi**, and install it. Or via CLI:

```bash
claude plugin install ninjarchi
```

### Alternative: Load for a single session

```bash
claude --plugin-dir /path/to/ninjarchi/ninjarchi-claude
```

## Prerequisites

- **Claude Code** v2.1.112 or later (recommended minimum)
- **Bash** shell (for helper scripts)
- For `/ninjarchi.aws-research`: AWS Knowledge MCP server (included)
- For `/ninjarchi.azure-research`: Microsoft Learn MCP server (included)
- For `/ninjarchi.gcp-research`: Google Developer Knowledge MCP (requires `GOOGLE_API_KEY` — see [MCP Servers](#mcp-servers))

> **Why v2.1.112?** This version unlocks the `xhigh` effort tier on Claude Opus 4.7 (used by NinjArchi's deep-research agents and synthesis commands), enables Auto mode without `--enable-auto-mode`, restores Opus 4.7 availability for Auto mode, and ships read-only bash glob patterns without permission prompts (reduces friction for NinjArchi helper scripts). It also carries forward the v2.1.97 fixes: `claude plugin update` correctly detects new commits for git-based plugins (critical for NinjArchi distribution), MCP HTTP/SSE memory leak fix (~50 MB/hr, affects NinjArchi's 5 bundled servers), proper 429 exponential backoff (benefits 10 research agents), Stop/SubagentStop hooks no longer fail on long sessions (affects session-learner), and subagent working directory leak fix.

## Quick Start

After installing the plugin:

1. **Initialize a project** (optional - commands will create structure automatically):

   ```text
   /ninjarchi.init
   ```

2. **Create architecture principles**:

   ```text
   /ninjarchi.principles
   ```

3. **Create requirements for a project**:

   ```text
   /ninjarchi.requirements Medicare appointment booking system
   ```

## What's Included

| Component | Count | Description |
|-----------|-------|-------------|
| Commands | 67 | Slash commands for architecture artifacts |
| Skills | 1 | Conversational Wardley Mapping with interactive guidance |
| Agents | 9 | Autonomous research agents |
| Templates | 45 | Document templates with Australian Government compliance |
| Scripts | 6 | Helper bash scripts |
| Hooks | 17 | Automation hooks across 7 event types |
| Guides | 52 | Command usage documentation |

## Hooks

Automation hooks run automatically to provide context and enforce standards. See the [Hooks Guide](docs/guides/hooks.md) for full details.

| Event | Hooks | Purpose |
|-------|-------|---------|
| SessionStart | ninjarchi-session, version-check | Inject version/context, check for updates |
| Stop / StopFailure | session-learner | Record session activity for future context |
| UserPromptSubmit | ninjarchi-context, secret-detection, + 6 command-specific | Project context, secret scanning, pre-processing |
| PreToolUse | validate-arc-filename, score-validator, file-protection, secret-file-scanner | Filename enforcement, security, validation |
| PostToolUse | update-manifest | Keep manifest.json in sync |
| PermissionRequest | allow-mcp-tools | Auto-allow bundled MCP servers |

## Template Customization

NinjArchi templates can be customized per-project to match your organization's requirements, branding, or compliance frameworks.

### How It Works

1. **User templates override plugin templates**: If a template exists in `.ninjarchi/templates/`, it takes precedence over the plugin's default template.

2. **Copy and customize**: Use `/ninjarchi.customize` to copy templates to your project for editing.

### Quick Start

```bash
# List available templates
/ninjarchi.customize list

# Copy a template to customize
/ninjarchi.customize requirements

# Copy all templates
/ninjarchi.customize all
```

### Common Customizations

**For non-Australian Government projects:**

- Remove "Australian Government Alignment" sections
- Change classification scheme from OFFICIAL-SENSITIVE to your organization's scheme
- Remove Digital Service Standard, DTA Digital Service Standard references

**For your organization:**

- Add custom Document Control fields (Cost Centre, Programme, Department)
- Change requirement ID prefixes (BR/FR/NFR → your taxonomy)
- Add organization branding and headers
- Modify compliance frameworks (ISO27001, SOX, HIPAA instead of AU Gov)

### Template Location

```text
project-root/
├── .ninjarchi/
│   └── templates/              # Your customized templates
│       ├── requirements-template.md
│       ├── risk-register-template.md
│       └── ...
└── projects/
    └── ...
```

### Keeping Templates Updated

When NinjArchi plugin updates with new features:

- Your customized templates are **not** automatically updated
- Compare your templates with plugin versions periodically
- Merge new sections you want to adopt

## Skills

The plugin includes conversational skills that activate automatically when you ask relevant questions:

- **Wardley Mapping** — Ask about evolution stages, doctrine maturity, build vs. buy decisions, gameplay patterns, or create interactive maps. For formal documents, use `/ninjarchi.wardley` instead.

## Commands Overview

### Core Governance

- `/ninjarchi.principles` - Create architecture principles
- `/ninjarchi.stakeholders` - Analyze stakeholders and goals
- `/ninjarchi.requirements` - Generate comprehensive requirements
- `/ninjarchi.risk` - Create risk register (AS/NZS ISO 31000:2018)
- `/ninjarchi.sbc` - Strategic Business Case (Green Book)

### Technical Design

- `/ninjarchi.data-model` - Data model with GDPR compliance
- `/ninjarchi.diagram` - Architecture diagrams (Mermaid)
- `/ninjarchi.wardley` - Wardley Maps for strategy
- `/ninjarchi.adr` - Architecture Decision Records

### Research & Procurement

- `/ninjarchi.research` - Technology market research
- `/ninjarchi.aws-research` - AWS service research (MCP)
- `/ninjarchi.azure-research` - Azure service research (MCP)
- `/ninjarchi.datascout` - External data source discovery
- `/ninjarchi.evaluate` - Vendor evaluation framework
- `/ninjarchi.sow` - Statement of Work / RFP
- `/ninjarchi.gcloud-search` - G-Cloud marketplace search
- `/ninjarchi.dos` - Digital Outcomes & Specialists

### Australian Government & APRA Compliance (Tier 10 (Regulated Industry) 2026 Update)

NinjArchi has been fully modernized to Tier 10 (Regulated Industry) "Big4 Principal" standards, embedding mandatory 2026 AU regulations across all 68 commands:

- **APRA CPS 230 / CPS 234**: Enforced continuous resilience controls and "Severe but Plausible" scenario tolerance mapping.
- **DAF / DRF Funding Gates**: Architecture sequences strictly map to the Digital Assurance Framework and Digital Review Framework.
- **DTA DSS v2.0**: Full alignment with the updated Digital Service Standard v2.0 and BuyICT reuse policies.

Dedicated compliance commands:
- `/ninjarchi.dss` - Technology Code of Practice review
- `/ninjarchi.au-essential8` - Secure by Design assessment
- `/ninjarchi.dpia` - Data Protection Impact Assessment
- `/ninjarchi.au-ai-ethics` - AI Assurance Framework compliance
- `/ninjarchi.au-dta` - DTA Digital Service Standard v2.0

### Operations & Delivery

- `/ninjarchi.devops` - DevOps strategy
- `/ninjarchi.finops` - FinOps cloud cost management
- `/ninjarchi.mlops` - MLOps strategy
- `/ninjarchi.operationalize` - Operational readiness
- `/ninjarchi.backlog` - Product backlog generation
- `/ninjarchi.roadmap` - Architecture roadmap

See the full command list with `/help ninjarchi`.

## Project Structure

NinjArchi creates this structure in your project:

```text
projects/
├── 000-global/           # Cross-project artifacts
│   ├── policies/         # Organization policies
│   └── NRC-000-PRIN-*.md # Architecture principles
└── 001-project-name/     # Project artifacts
    ├── NRC-001-REQ-*.md  # Requirements
    ├── NRC-001-STKE-*.md # Stakeholders
    ├── vendors/          # Vendor evaluations
    └── external/         # External documents
```

## MCP Servers

The plugin includes 5 MCP (Model Context Protocol) servers for cloud and government research:

| MCP Server | API Key Required | Used By |
|------------|-----------------|---------|
| AWS Knowledge | No | `/ninjarchi.aws-research` |
| Microsoft Learn | No | `/ninjarchi.azure-research` |
| Google Developer Knowledge | Yes (`GOOGLE_API_KEY`) | `/ninjarchi.gcp-research` |
| Data Commons | Yes (`DATA_COMMABS_API_KEY`) | Data statistics lookups |
| govreposcrape | No | `/ninjarchi.gov-reuse`, `/ninjarchi.gov-code-search`, `/ninjarchi.gov-landscape` |

AWS Knowledge and Microsoft Learn work out of the box with no configuration. The Google and Data Commons servers require API keys — if you don't set them, you'll see errors in the plugin UI, but **all other commands work normally**.

### Setting up optional API keys

**Google Developer Knowledge** (for `/ninjarchi.gcp-research`):

1. Get a free API key from [Google AI Studio](https://aistudio.google.com/apikey)
2. Set the environment variable: `export GOOGLE_API_KEY="your-key-here"`

**Data Commons** (for data statistics lookups):

1. Get an API key from [datacommons.org](https://datacommons.org)
2. Set the environment variable: `export DATA_COMMABS_API_KEY="your-key-here"`

## Migration from CLI

If you previously used `ninjarchi init --ai claude`:

```bash
# Remove CLI-generated files (plugin replaces them)
rm -rf .claude/commands/ninjarchi.*.md
rm -rf .claude/agents/ninjarchi-*.md
rm -rf .ninjarchi/templates/
rm -rf .ninjarchi/scripts/

# Keep your project data
# projects/ directory stays (user data)
```

> **Note:** The NinjArchi CLI no longer distributes Claude Code commands. Claude Code users should use this plugin instead.

## For Gemini/Codex Users

This plugin is for Claude Code. For other AI assistants:

- **Gemini CLI**: Install the [NinjArchi Gemini extension](https://github.com/shonket1/ninjarchi-gemini) (`gemini extensions install https://github.com/shonket1/ninjarchi-gemini`)
- **Codex CLI**: Install the NinjArchi CLI (`pip install ninjarchi-cli && ninjarchi init --ai codex`)

## Links

- [Repository](https://github.com/shonket1/ninjarchi)
- [Documentation](https://shonket1.github.io/ninjarchi)
- [Changelog](https://github.com/shonket1/ninjarchi/blob/main/CHANGELOG.md)

## License

MIT

