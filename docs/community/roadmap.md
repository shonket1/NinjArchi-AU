# Roadmap

NinjArchi's roadmap is driven by community needs and the evolving Australian regulatory landscape. The focus is always on accuracy, quality, and practical usability for Australian architects and engineers.

---

## Current State (v1.x)

- **67 commands** across governance, compliance, design, procurement, and delivery
- **4 platform integrations**: Claude Code, GitHub Copilot, Amazon Q Developer, Kiro (+ Gemini CLI)
- **90 output templates** — structured artefact schemas for every command
- **148 automated integrity tests** — regulatory accuracy and structural consistency
- **Full open-source** under MIT license — no paid tier, no pilot gating
- Showcase app (React + Node.js) for evaluation and demos

---

## Near-term (Next 3 months)

- **Migrate remaining ~22 legacy commands** to the new 9-section pipeline format (consistent quality guardrails and non-certification disclaimers across all commands)
- **Standardise output filename placeholders** (`{PID}` format across all commands)
- **Add `TestBashScriptDocTypes` test** to guard `generate-document-id.sh` sync with `doc-types.mjs`
- **Multi-agent orchestration** — chain multiple commands automatically for full project bootstrap (e.g., `requirements` → `hld-review` → `au-irap` → `backlog` in a single workflow)

---

## Medium-term (3–6 months)

- **Amazon Q integration deepening** — full spec parity with Claude Code
- **Wardley Doctrine + Gameplay extended commands** — full Wardley Map suite
- **APRA CPG 235 (Data Risk)** command
- **NSW Cyber Security Policy** command
- **ISO 27001** alignment command (ISMS mapping)
- **GCP research parity** — bring `gcp-research.md` to new pipeline format with full HCF/IRAP status
- **Docs site (MkDocs)** — fully updated and deployed to docs.ninjarchi.presira.ai

---

## Community-shaped priorities

The roadmap is open to community influence. If you work at an Australian Government agency or regulated entity and have a framework that should be covered, open a [GitHub Issue](https://github.com/shonket1/ninjarchi/issues) with the label `framework-request`.

Frameworks currently being considered (not yet committed):

- ASIC RG 271 (Internal Dispute Resolution)
- NDIS Quality and Safeguarding requirements
- ISO 42001 (AI Management Systems)
- APS Employment Framework alignment
- DISR Space sector CIRMP obligations

→ **Contribute to the roadmap:** [Contributing Guide](./contributing.md)
