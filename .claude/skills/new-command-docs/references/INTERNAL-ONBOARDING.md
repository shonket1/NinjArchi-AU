# NinjArchi Framework Onboarding Guide – INTERNAL (Team Only)

This is the detailed, technical playbook for core team members. It contains exact file paths, Python compilation scripts, and the mandatory regulatory compliance gates.

> [!CAUTION]
> **Regulatory Gate**: Any new command that touches regulated domains (SOCI, TGA-SaMD, APRA CPS 230/234, CDR, TDIF, Privacy Act, etc.) **must** go through the Regulatory Accuracy Review Gate (Step 0) before merging.

---

## Step 0: Regulatory Accuracy Review Gate (Mandatory for AU Regulated Commands)

Before starting development:
*   Confirm the latest version of the relevant legislation/guidance (e.g., SOCI Act amendments, TGA SaMD guidance, CPS 230 supervisory letters).
*   Identify all overlapping frameworks (e.g., SOCI + ISM + Essential Eight + HCF).
*   Document the regulatory sources used.

---

## Step 1: Create the Brain (System Prompt)

**Location**: `ninjarchi-claude/commands/[name].md`

Must contain:
*   Clear Principal-level persona.
*   Full NinjArchi ecosystem linkage section.
*   2026 regulatory currency statement.
*   Explicit instruction to use the matching template.

---

## Step 2: Create the Skeleton (Template)

**Location**: `ninjarchi-claude/templates/[name]-template.md`

Requirements:
*   Standard NinjArchi Document Control Header.
*   Legal & Compliance Disclaimer at the very top.
*   Executive Summary with RAG rating.
*   NinjArchi Traceability table.
*   Gap Register / Compliance Matrix.
*   Board / Accountable Authority sign-off section (for regulated frameworks).

---

## Step 3: Wire the Blackboard (Schema & Dependencies)

**Location**: `src/schemas/commands/na.[name].yaml`

Define:
*   `id`: The unique command name.
*   `tier`: Place it in the correct 2026 Taxonomy (e.g., `tier: 10` for Regulated Industry commands).
*   `dependencies`: Array of upstream artifact IDs. This is critical for automatic context injection.

---

## Step 4: Inject Execution Hooks

**Claude Engine**:
*   `ninjarchi-claude/config/doc-types.mjs`

**Python Engines** (Gemini, Copilot, Amazon Q):
*   `ninjarchi-[platform]/hooks/scripts/hook_utils.py`

Update:
*   `DOC_TYPES`
*   `MULTI_INSTANCE_TYPES` (if applicable)

---

## Step 5: Update the Dependency Structure Matrix (DSM)

Do NOT manually edit the markdown tables. Use the automation scripts to ensure perfect synchronization between the schemas and the visual documentation.

1.  **Format File**: Log the change in the changelog at `.claude/skills/new-command-docs/references/dependency-matrix-format.md`.
2.  **Sync Tiers**: Run the downstream synchronizer to map all schemas to the 2026 Taxonomy.
    ```bash
    python scripts/sync_tiers.py
    ```
3.  **Rebuild Matrix**: Run the matrix rebuilder. This parses your new schema and auto-sorts it into the correct execution tier in `docs/DEPENDENCY-MATRIX.md`.
    ```bash
    python scripts/rebuild_matrix.py
    ```

---

## Step 6: Regenerate Ecosystem Visuals

Run the dependency auditor to auto-update the Mermaid.js graph (`docs/guides/ECOSYSTEM_LINKAGES.md`):
```bash
python scratch_dependency_audit.py
```

---

## Step 7: Compile & Synchronize

You must compile your changes so they propagate out to the Gemini, Copilot, and Amazon Q extensions.
From root:
```bash
python scripts/converter.py
```

---

## Step 8: Documentation & Testing

Create `docs/guides/[name].md` with usage examples and regulatory context.
Run the full test suite:
```bash
python -m pytest tests/ -v -p no:asyncio
```
**For regulated commands**: Perform a manual regulatory accuracy check against the latest official guidance before submitting your Pull Request.

---

## Regulatory Compliance Examples

### Example 1: Adding a SOCI Command
*   Must map to `tier: 10` in the schema.
*   Must link to `na.au-irap`, `na.au-essential8`, `na.au-data-sovereignty`, `na.cps-230`.
*   Must include CIRMP pillars and 12-hour reporting readiness in the template.
*   Must flag foreign ownership / supply-chain risks.

### Example 2: Adding a TGA-SaMD Command
*   Must map to `tier: 10` in the schema.
*   Must classify SaMD risk class (I–III).
*   Must enforce ISO 13485 QMS and clinical evidence requirements.
*   Must link to `na.au-ai-ethics` for AI/ML-enabled devices.

### Example 3: Adding a CDR Command
*   Must map to `tier: 10` in the schema.
*   Must enforce FAPI 1.0 Advanced + CDS.
*   Must include consent engine and data portability checks.
*   Must cross-reference `na.pia` for APP compliance.
