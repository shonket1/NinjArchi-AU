# NinjArchi Documentation

**Sovereign AI for Enterprise Architecture & Governance — Built in Australia**

NinjArchi is a fully open-source toolkit that brings Australian Government and regulated-industry compliance knowledge directly into your AI IDE. It ships 67 slash commands — covering ISM/IRAP, Privacy Act 1988, Essential Eight, DTA Digital Service Standard, APRA CPS 230, SOCI Act, TGA SaMD, NSW Treasury, and more — as structured Markdown prompt files that work in Claude Code, GitHub Copilot, Amazon Q Developer, Kiro, and Gemini CLI.

> **No CLI to install. No paid tier. No data leaves your IDE session.**

---

## Quick Links

| Task | Link |
|------|------|
| Set up NinjArchi in your IDE | [Installation](./getting-started/installation.md) |
| Run your first command | [Quickstart](./getting-started/quickstart.md) |
| Full end-to-end project walkthrough | [First Architecture](./getting-started/first-architecture.md) |
| Browse all 67 commands | [Command Reference](./guides/README.md) |
| Australian regulatory frameworks covered | [Regulatory Frameworks](./governance/regulatory.md) |
| Data sovereignty and LLM guidance | [Data Sovereignty](./governance/sovereignty.md) |
| See real output examples | [Examples](./examples/adrs.md) |
| Contribute or report issues | [Contributing](./community/contributing.md) |
| Project roadmap | [Roadmap](./community/roadmap.md) |

---

## What NinjArchi does

Each NinjArchi command encodes the knowledge of a Principal-level consultant for a specific Australian regulatory domain. When you invoke a command, NinjArchi:

1. **Harvests context** — silently reads all relevant `NRC-{PID}-*` artefacts in your project folder
2. **Reasons** — applies a structured evaluation framework against the relevant standard
3. **Formats** — uses a pre-defined output template to produce a consistent, professional artefact
4. **Writes** — saves the output as a versioned Markdown file (`NRC-{PID}-{TYPE}-v1.0.md`)

The result is assessor-ready documentation that normally takes days of manual effort, produced in minutes.

---

## Supported platforms

| Platform | Status | Commands |
|----------|--------|---------|
| Claude Code | ✅ Primary | All 67 commands + hooks + MCP servers |
| GitHub Copilot | ✅ Full | All 67 commands |
| Amazon Q Developer | ✅ Full | All 67 commands |
| Kiro | ✅ Full | All 67 specs + 4 reference skills |
| Gemini CLI | ✅ Full | All 67 commands (auto-generated) |
| Showcase App | ✅ Demo | UI-based access to all commands via Gemini API |

---

## Why NinjArchi exists

Enterprise Architects working in Australian Government and regulated industries spend 15–20 hours per project cycle on manual compliance mapping — translating architecture decisions into IRAP evidence packs, PIA documentation, DTA gateway assessments, and APRA resilience registers.

NinjArchi was built to give that time back — while keeping data sovereignty and regulatory accuracy as the non-negotiable constraints.

---

## ⚠️ Disclaimer & Terms of Use (Created: July 2026)

This is an independent, community-driven project and does not reflect the views, policies, or endorsements of any current or former employers.

* **Provided As-Is**: This tool is provided without warranties or enterprise guarantees of any kind. Use it entirely at your own risk.
* **Not Compliance Advice**: NinjArchi-AU is a supplementary reasoning tool. Its outputs do not constitute formal legal, regulatory, security, or certified architecture compliance advice.
* **AI Limitations**: Generative AI can hallucinate or produce incomplete mapping. All outputs must be manually reviewed, validated against official regulatory sources, and passed through your organization's official stage-gate processes.
* **Data Privacy**: Users are strictly responsible for their own data governance. Do not input classified, highly sensitive, or Personally Identifiable Information (PII) into unapproved LLM endpoints.

---

NinjArchi-AU is released under the [MIT License](../../LICENSE).
