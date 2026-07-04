# NinjArchi Execution Hooks

This directory contains the background JavaScript execution logic that intercepts the AI's output and applies structural governance to the local file system. 

The hooks act as the "Engine" of the NinjArchi toolkit, converting raw LLM markdown into compliant, tracked, and properly routed enterprise artifacts.

## Hook Files & Their Purpose

### Core Execution Hooks
*   **`ninjarchi-session.mjs`**: The primary session manager. It tracks the current project context, parses the `[PROJECT_ID]`, and maintains state.
*   **`ninjarchi-context.mjs`**: The context injector. Before the LLM processes a command, this hook reads the local `projects/[id]/` folder and dynamically injects existing project files into the LLM's memory so it understands the architecture.
*   **`hook-utils.mjs`**: The central utility library containing parsing logic, sequence number calculation (`get_next_sequence`), and output formatting logic.

### Governance & Analysis Hooks
*   **`governance-scan.mjs`**: Automatically triggers when specific reports are generated. It scans the project directory and explicitly calculates Australian Government compliance metrics (DSS, AIAF, ISM, E8 presence) and injects them into the report.
*   **`health-scan.mjs`**: An automated monitor that reads generated code or diagrams and flags architectural anti-patterns, missing security controls, and recommends NinjArchi commands (like `/ninjarchi.ism`) to remediate them.
*   **`impact-scan.mjs`**: Triggers upon architecture changes to calculate downstream impacts (e.g., how changing a database impacts the `DSS` or `PIA` assessments).
*   **`score-validator.mjs`**: A mathematical validation hook that ensures TCO and risk scores calculated by the AI add up correctly and map validly to the 5x5 matrix.

### System Management Hooks
*   **`sync-guides.mjs`**: Automatically synchronizes the documentation and guides into the UI menus based on the allowed command categorizations.
*   **`update-manifest.mjs`**: Maintains the central JSON manifest of all generated files in a project, acting as the local database.

---

## How to Add a New Command & Hook Mapping

If you create a new system prompt (e.g., `/ninjarchi.cps230`), you must explicitly register it so the hooks can track it.

### Step 1: Create the Command
Create your prompt file in `ninjarchi-claude/commands/cps230.md`. 
Ensure the prompt explicitly outputs a standard artifact code, e.g., `NRC-[PROJECT_ID]-CPS-v1.0.md`.

### Step 2: Register the Artifact Code
Open `ninjarchi-claude/config/doc-types.mjs` and add the code to `DOC_TYPES`:
```javascript
export const DOC_TYPES = {
  // ...
  'CPS': { name: 'APRA CPS 230 Assessment', category: 'Compliance' }
};
```

### Step 3: Determine Auto-Increment vs Singleton
If your new artifact is a singleton (only one per project), you are done with the JS config.
If it requires sequence numbers (e.g., `CPS-001`, `CPS-002`), add `'CPS'` to the `MULTI_INSTANCE_TYPES` array in `doc-types.mjs`.

### Step 4: Determine Directory Routing (Optional)
If you want the artifact to save into a specific subfolder (e.g., `projects/[id]/apra/`), add it to `SUBDIR_MAP` in `doc-types.mjs`:
```javascript
export const SUBDIR_MAP = {
  // ...
  'CPS': 'apra'
};
```

### Step 5: Synchronize Python Extensions
Run your synchronization script (or manually edit `ninjarchi-gemini/hooks/scripts/hook_utils.py`) to replicate your `DOC_TYPES`, `MULTI_INSTANCE_TYPES`, and `SUBDIR_MAP` changes in the Python dictionaries so Gemini, Copilot, and Amazon Q have parity.

### Missing Documentation References
*   **`allow-mcp-tools.mjs`**: Auto-allows MCP tool calls from NinjArchi's bundled MCP servers so users don't need to approve each one manually.
*   **`search-scan.mjs`**: Pre-indexes artifact content for the search command.
*   **`validate-wardley-math.mjs`**: Validates that Wardley Map mathematical components correctly sum and align.
*   **`file-protection.mjs`**: Blocks writes to sensitive file paths like environment files and credential stores.
*   **`graph-utils.mjs`**: Dependency graph construction utility for impact analysis.
*   **`version-check.mjs`**: Compares the local plugin version against the latest GitHub release tag and notifies of updates.
*   **`traceability-scan.mjs`**: Pre-extracts requirement IDs from REQ files and computes coverage.
*   **`secret-detection.mjs`**: Scans user prompts for secret patterns (API keys, tokens, etc.) before they are sent.
*   **`secret-file-scanner.mjs`**: Scans the content being written for embedded secret patterns.
*   **`validate-arc-filename.mjs`**: Validates that files written to `projects/` follow the ARC naming convention.
*   **`session-learner.mjs`**: Records session activity to `.ninjarchi/memory/sessions.md` for context in future sessions.
