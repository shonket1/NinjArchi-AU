# Dependency Matrix & Workflow Diagram Format

## DSM Header Row Format

The header row is a pipe-delimited markdown table. Commands are listed as column headers:

```markdown
| PRODUCES -> | plan | principles | stakeholders | risk | sbc | requirements | ... | pages |
|------------|------|------|------|------|------|------|------|------|
```

### Adding a New Column

1. Find the alphabetical position for the new command name in the header row
2. Insert `| {name}` at that position in the header row
3. Insert `|------` at the same position in the separator row (line 21)
4. Insert `|` (empty cell) at the same column position in **every** existing data row (lines 22-69)

**Important**: The column position must be consistent across all rows. Count pipes from the left to ensure alignment.

## Command Row Format

Each command has a row showing what it produces and which other commands depend on it:

```markdown
| **{name}** |  |  | R |  | M |  |  |  | O |  |  |  |  |  |  | - |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
```

### Dependency Codes

| Code | Meaning | Description |
|------|---------|-------------|
| `M` | Mandatory | Command will fail or produce poor results without this input |
| `R` | Recommended | Command works better with this input but can function without |
| `O` | Optional | Command can use this input if available |
| `-` | Self | Diagonal (command references itself) |
<!-- markdownlint-disable-next-line MD038 -->
| ` ` | None | No dependency relationship |

### Reading the Matrix

- **Rows** = Commands that PRODUCE outputs
- **Columns** = Commands that CONSUME those outputs
- Example: Row "principles" with "M" in column "stakeholders" means stakeholders MANDATORILY depends on principles

### Row Insertion Position

Insert the new row alphabetically among existing command rows (lines 22-67). The row for `**HLD (external)**` and `**DLD (external)**` always go at the end (lines 68-69).

---

## Engine Architecture: How the Dependency Matrix Executes

The Dependency Structure Matrix (DSM) is not just documentation; it is the fundamental blueprint that controls the **NinjArchi Core Engine** via the Blackboard Pattern.

### 1. The Blackboard Pattern (`dependencies` array)
When the engine boots, it reads the `src/schemas/commands/*.yaml` files. Each YAML file contains a `dependencies: []` array. 
Before a command (e.g., `na.soci`) is allowed to execute, the engine halts and performs a "Context Injection." It physically searches the active workspace for the artifacts produced by the upstream dependencies (e.g., `na.risk`, `na.au-irap`). If found, the raw markdown from those files is injected into the AI's system prompt. This ensures the AI never hallucinates and is tightly bound to the strategic baseline.

### 2. The Role of Tiers (`tier` field)
The taxonomy tiers defined in this DSM are hardcoded into the YAML schemas as the `tier: X` field. 
During execution, the platform adapters (`gemini.py`, `claude.py`) read this tier field and pass it to the LLM. The AI uses this metadata to establish its contextual awareness (e.g., knowing it is executing a "Tier 10: Regulated Industry" command instructs it to elevate its scrutiny and apply zero-trust principles).

**Therefore, it is critical that the `tier` field in the YAML files perfectly matches the 2026 Taxonomy defined in this document.**

---

## Tier Groupings Format

Commands are organized into tiers based on dependency depth. Each tier has a heading and bullet list:

```markdown
### Tier {N}: {Tier Name} ({Dependency Description})
{Optional description}
- **{command}** -> Depends on: {dep1} (M), {dep2} (R), {dep3} (O)
  - Note: {Additional context about when/why to use this command}
```

### Current Tiers (2026 Taxonomy)

| Tier | Name | Description |
|------|------|-------------|
| **0** | Foundation | No mandatory dependencies (`na.plan`, `na.principles`, `na.stakeholders`) |
| **1** | Strategic Context | Depends on Foundation (`na.sbc`, `na.wardley`, `na.risk`) |
| **2** | Business Justification & Benefits | Strategic logic and benefits realisation |
| **3** | Requirements & Architecture Vision | Defining what must be built |
| **4** | Detailed Design & Research | Technical topology (`na.hld`, `na.dld`, cloud research agents) |
| **5** | Compliance & Sovereignty | Essential controls (`na.au-irap`, `na.au-essential8`) |
| **6** | Procurement & Sourcing | (`na.au-cpr`, `na.buyict`, `na.austender-search`) |
| **7** | Delivery Planning | (`na.roadmap`, `na.plan`, `na.backlog`) |
| **8** | Implementation & Operations | (`na.devops`, `na.mlops`, `na.operationalize`) |
| **9** | Quality Assurance & Governance | Iterative auditing (`na.analyze`, `na.conformance`) |
| **10** | Regulated Industry | AU Tier-14 Enterprise Mandates (`na.soci`, `na.tga-samd`, `na.cps-230`, `na.cdr`, `na.tdif`) |
| **11** | Documentation & Communication | (`na.deck`, `na.narrative`, `na.docs-site`, `na.glossary`) |
| **12** | Utilities & Export | System tools (`na.board-export`, `na.cmdb-export`) |

*(Note: "Tier 14" mandates are structurally classified as **Tier 10** in the dependency execution order.)*

### Choosing the Right Tier

Place the new command in the tier that matches its highest mandatory dependency:

- If it depends on nothing mandatory: Tier 0
- If it depends on principles/plan: Tier 1
- If it depends on requirements: Tier 3-5 (depending on other dependencies)
- If it depends on design outputs: Tier 6-8
- If it assesses compliance: Tier 10
- If it's a utility or publishing tool: Tier 12

## Changelog Entry Format

Add new entries at the **top** of the Changelog section (below the `## Changelog` heading, before existing entries).

### Standard Entry

```markdown
### YYYY-MM-DD - Added {Command Display Name} Command
- **Added**: `/ninjarchi.{name}` command ({N}th NinjArchi command) for {brief description}
- **Added**: {name} row and column to dependency matrix
- **Updated**: Tier {X} {Tier Name} to include {name} command
- **Dependencies**: {dep1} (M), {dep2} (R), {dep3} (O)
- **Consumed by**: {consumer1} (M/R/O), {consumer2} (M/R/O)
- **Note**: {Any special requirements like MCP servers, API keys, or unusual behavior}
```

### Utility Command Entry (no matrix row)

```markdown
### YYYY-MM-DD - Added {Command Display Name} Command
- **Added**: `/ninjarchi.{name}` command ({N}th NinjArchi command) for {brief description}
- **Not in matrix**: Utility command with no dependencies and no outputs consumed by other commands
- **Purpose**: {What the command does}
```

### Ordinal Suffixes

Use correct English ordinals: 1st, 2nd, 3rd, 4th, 5th, ..., 21st, 22nd, 23rd, 24th, ..., 41st, 42nd, 43rd, 44th, ..., 49th, 50th, 51st, etc.

## Version Section Format

```markdown
## Version

- **NinjArchi Version**: {version}
- **Matrix Date**: YYYY-MM-DD
- **Commands Documented**: {N}
- **Matrix Rows**: {N} ({N-2} document-generating commands + 2 external documents)
- **Note**: `/ninjarchi.customize` is a utility command not in the matrix -- it has no dependencies and produces no outputs consumed by other commands
```

Update:

- `Commands Documented` to new count
- `Matrix Rows` to new count (if command is in the matrix; utility commands don't add rows)
- `Matrix Date` to today's date

## WORKFLOW-DIAGRAMS.md Mermaid Format

### Node Definition

```mermaid
{ID}[{command-name}]
```

Where `{ID}` is a short unique identifier (e.g., A, B, C, or descriptive like `WD` for wardley).

### Arrow Types

```mermaid
A --> B       %% Mandatory (solid arrow)
A -.-> B      %% Recommended/Optional (dotted arrow)
```

### Style Colors by Tier (Legend)

*Ensure this visual legend is included in the Mermaid documentation so readers can parse the graphs easily.*

```mermaid
style {ID} fill:#87CEEB    %% Blue - Foundation (Tier 0-1)
style {ID} fill:#90EE90    %% Green - Core workflow (Tier 2-5)
style {ID} fill:#FFA500    %% Orange - Design & Implementation (Tier 6-7)
style {ID} fill:#9370DB    %% Purple - Quality & Operations (Tier 8-9)
style {ID} fill:#FF6B6B    %% Red - Regulated Industry (Tier 10)
style {ID} fill:#FFD700    %% Gold - Project Story & Reporting (Tier 11)
```

### Adding a Node

1. Choose a unique ID (check existing IDs in the diagram)
2. Define the node: `{ID}[{command-name}]`
3. Add arrows from/to dependent commands
4. Add style definition with appropriate tier color
5. Place the node in the correct position in the diagram flow

### Example: Adding a New Tier 4 Command

```mermaid
%% In the Tier 4 section of a diagram:
NEW[new-command]
F --> NEW          %% requirements -> new-command (mandatory)
B -.-> NEW         %% principles -> new-command (recommended)
NEW -.-> Q         %% new-command -> hld-review (recommended)

%% In the style section:
style NEW fill:#90EE90    %% Green - Core workflow
```

### Australian Regulatory Paths (2026)

There are 5 core workflow paths designed around the Drip Release strategy in WORKFLOW-DIAGRAMS.md:

1. **GovTech Core Path** – DTA, IRAP, Essential Eight, HCF
2. **Financial Services Path** – APRA CPS-230/234, CDR Open Banking
3. **Critical Infrastructure Path** – SOCI Act (CIRMP mapping + 12-hour reporting)
4. **HealthTech Path** – TGA SaMD, ISO 13485, clinical safety
5. **Digital Identity Path** – TDIF / myGovID

Not every command appears in every path. Choose which paths are relevant based on the command's purpose:
- GovTech commands (`na.au-dta`, `na.au-irap`) appear in the GovTech paths.
- Enterprise commands (`na.cps-230`, `na.soci`, `na.tga-samd`) appear in their respective regulated paths.

---

## Quick Checklist for Adding a New Command
When introducing a new command to the ecosystem (e.g., `na.soci`), developers **must** update this DSM to ensure execution order is maintained.

1. **Header Row**: Add the new column alphabetically in the header matrix.
2. **Data Row**: Add the command's production row and map its dependencies (`M`/`R`/`O`).
3. **Tier Placement**: Place the row in the correct Tier block (e.g., Tier 10 for `na.soci`).
4. **Changelog**: Record the new addition at the top of the Changelog.
5. **Mermaid Flow**: Update `WORKFLOW-DIAGRAMS.md` with the new node.

> [!WARNING]
> **Mandatory Reference Rule**: All **Tier 10** commands (Regulated Industry) must explicitly reference the relevant authoritative Australian legislation in their prompt matrices (e.g., SOCI Act 2018, Privacy Act 1988, APRA Prudential Standards).
