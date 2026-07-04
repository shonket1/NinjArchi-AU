# NinjArchi Enterprise Architecture Toolkit

This project uses NinjArchi for architecture governance.

## Setup
1. `mkdir -p .github/prompts`
2. `cp -r ninjarchi-copilot/prompts/* .github/prompts/`

Available commands are in `.github/prompts/ninjarchi-*.prompt.md` (type `/` in Copilot Chat).

## Conventions

- All architecture artifacts go in `projects/` directories (e.g., `projects/001-project-name/`)
- Use `bash .ninjarchi/scripts/bash/create-project.sh --json` to create numbered project dirs
- Use `bash .ninjarchi/scripts/bash/generate-document-id.sh` for document IDs (e.g., NRC-001-REQ-v1.0)
- Templates are in `.ninjarchi/templates/` (custom overrides in `.ninjarchi/templates-custom/`)
- Always write large documents to files (avoid output token limits)
- Show only a summary to the user after generating artifacts

## Document ID Format

`NRC-{project}-{type}-v{version}` (e.g., `NRC-001-REQ-v1.0`)

## Requirement ID Prefixes

- BR-xxx: Business Requirements
- FR-xxx: Functional Requirements
- NFR-xxx: Non-Functional Requirements (NFR-P-xxx Performance, NFR-SEC-xxx Security)
- INT-xxx: Integration Requirements
- DR-xxx: Data Requirements

## Project Structure

```text
projects/
├── 000-global/          # Cross-project artifacts (principles, policies)
└── 001-project-name/    # Numbered project directories
    ├── NRC-001-REQ-v1.0.md
    ├── NRC-001-STKE-v1.0.md
    ├── external/        # Reference documents
    └── vendors/         # Vendor evaluations
```
