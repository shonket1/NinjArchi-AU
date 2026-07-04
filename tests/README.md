# NinjArchi Automated Testing Framework

This directory contains the automated test suite for NinjArchi. Because NinjArchi is an AI-first framework composed of Markdown prompts, templates, and synchronization scripts, we do not run traditional software UI tests. 

Instead, we run **Structural Integrity Tests**.

## Why Do We Test?
As NinjArchi expands with new Tier 10 (Regulated Industry) Enterprise commands across multiple platforms (Claude, Gemini, Copilot, Amazon Q), the risk of "orphan files" or broken references increases. 
For example, if a developer creates the `soci` command but forgets to create `soci.md` in the documentation folder, users will get a 404 error when trying to learn how to use the command.

This test suite acts as an automated safety net to prevent those errors.

## How to Run Tests Locally

You will need Python and `pytest` installed.

1. Open your terminal in the root `ninjarchi` directory.
2. Install pytest if you haven't already:
   ```bash
   pip install pytest
   ```
3. Run the test suite:
   ```bash
   pytest tests/
   ```
   Or to see verbose output:
   ```bash
   pytest -v tests/
   ```

## Test Suite Components

### 1. `test_integrity.py` (Structural Parity)
This is the core test file. It scans the repository to guarantee that:
*   **Prompt ↔ Template Parity**: Every command prompt in `ninjarchi-claude/commands/` has a corresponding output template in `ninjarchi-claude/templates/`. If a command instructs the AI to use a template that doesn't exist, the test fails.
*   **Command ↔ Documentation Parity**: Every command must have a matching "man page" guide inside `docs/guides/`. If a new command is added without documentation, the test fails.

> [!NOTE]
> **Why are some tests marked as "SKIPPED"?**
> `test_integrity.py` is explicitly programmed to skip documentation checks for system utilities (like `init.md`, `onboard.md`, `theme-manager.md`, and `docs-site.md`). Because these commands execute internal scripts rather than generating complex architectural compliance artifacts, they do not require formal documentation pages.

## Continuous Integration (GitHub Actions)

This repository is configured with a CI/CD pipeline using **GitHub Actions**.

The workflow file is located at `.github/workflows/ci-tests.yml`.

**When does it run?**
* Every time code is pushed to the `main` branch.
* Every time a Pull Request is opened.

**What does it do?**
1. GitHub spins up an Ubuntu server.
2. It checks out the latest NinjArchi code.
3. It installs `pytest`.
4. It executes the Structural Integrity Tests.

If any test fails (e.g., missing documentation), the Pull Request will be blocked and marked with a ❌ until the missing file is added. This guarantees the `main` branch remains pristine.

