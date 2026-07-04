# NinjArchi Roadmap 🗺️

NinjArchi is continuously evolving to support more complex enterprise architecture workflows. Below is our strategic roadmap for future releases, capturing planned features across LLM integrations, UI/UX enhancements, and core agent capabilities.

---

## 🧠 1. Model & Orchestration Expansion
Currently, NinjArchi's backend is hardwired to Google Gemini (`gemini-3.5-flash`). The goal is to make the engine fully model-agnostic.

- [ ] **LiteLLM Integration**: Implement LiteLLM proxy support to allow the backend to seamlessly route requests to OpenAI (GPT-4o), Anthropic (Claude 3.5 Sonnet), Azure OpenAI, and local SLMs (e.g., Llama 3) using a single standardized API format.
- [ ] **Real Multi-Agent Council (CrewAI / LangGraph)**: Currently, the "LLM Council" is a mock prompt simulation. We will build a true multi-agent orchestration layer where specialized agents (e.g., Security Architect vs. Data Architect) independently evaluate the architecture and debate trade-offs before returning a final consensus document.
- [ ] **Enterprise RAG Integration**: Connect the backend to a vector database (Pinecone/Milvus) to ingest an organization's historical architecture documents. This will allow the LLM to automatically reference past internal projects during its assessments.

---

## 🖥️ 2. The "Docs-as-Code" UI Experience
To transition the Showcase UI from a "one-off text generator" to a continuous architecture workstation, we need to bridge the gap between the web browser and the local file system.

- [ ] **"Save to Workspace" Action**: Add a one-click button to the UI that automatically saves the generated Markdown output directly into the standardized local directory structure (e.g., `/projects/001-project-name/02-design/HLD.md`), eliminating the need to copy-paste.
- [ ] **Context Persistence (Upload context.md)**: Allow users to upload or map a local `context.md` file into the UI. The UI will watch this file and persist the state across multiple sessions, so the AI always remembers the evolving state of the project.
- [ ] **Document Loading & Iterative Refinement**: Provide the ability to load an *existing* Markdown document back into the UI and issue targeted commands (e.g., *"Refine Section 3 of this document based on the `/ninjarchi.au-irap` command"*).
- [ ] **Live Diagram Rendering**: Currently, the AI generates Mermaid code blocks. We will integrate a live Mermaid/PlantUML rendering engine in the UI so diagrams are visualized instantly.

---

## 🛡️ 3. Advanced Governance & Compliance
As Australian Government regulations evolve, NinjArchi's compliance engine must become more programmatic.

- [ ] **Automated Policy CI/CD Action**: Create an official GitHub Action / GitLab CI pipeline script that automatically parses Pull Requests for NinjArchi compliance hashes and blocks merges if the AI disclaimer or required security sections are missing.
- [ ] **Sovereign Cloud Native Checks**: Add deep programmatic rule mapping for upcoming sovereign cloud announcements from the DTA, ensuring real-time mapping of "Certified Strategic" facilities.
- [ ] **Export to GRC Tools**: Build API hooks to push generated Risk Registers and Control Maps directly into enterprise GRC platforms like ServiceNow IRM or Archer.

---

## 🤝 4. Ecosystem Integrations
- [ ] **Jira / Azure DevOps Sync**: Build on the current `/ninjarchi.board-export` command to automatically push generated epics and user stories directly into Jira or Azure DevOps backlogs.
- [ ] **Enterprise SSO & RBAC**: Add SAML/OIDC support (Entra ID, PingIdentity, Okta) to the Showcase App backend, allowing enterprises to restrict certain high-tier commands to Principal Architects only.

---

## 🔧 5. Technical Debt & Backend Hardening

These items are tracked as post-release engineering work. They are prerequisites for the larger features in sections 1–4 and must be completed before those milestones begin.

- [ ] **Configurable LLM Model via `GEMINI_MODEL` env var** *(v1.4.0 — `good first issue`)*
  The Gemini model is currently hardcoded as `gemini-3.5-flash` in `server.js`. Externalising it to an environment variable is a one-line change and the minimum prerequisite for the LiteLLM integration in §1. See issue `post-release-007`.

- [ ] **Fix multi-turn memory: use `systemInstruction` instead of prompt string-concatenation** *(v1.4.0)*
  The system prompt (command content + template) is injected into the first user message via string concatenation. The Gemini SDK provides a dedicated `systemInstruction` field for this. Using the correct mechanism improves model quality on conversations longer than 2 turns and is a hard prerequisite for the Real Multi-Agent Council in §1. See issue `post-release-008`.

- [ ] **In-memory cache for command and template `.md` files** *(v1.5.0)*
  `fs.readFileSync()` is called inside the request handler on every `/api/execute` call. Adding a module-level `Map` cache eliminates redundant disk I/O and is a performance baseline required before the Enterprise RAG batch-call pattern in §1. See issue `post-release-009`.

- [ ] **Add `.dockerignore` for backend image**
  The backend `Dockerfile.backend` currently copies the entire repo (`COPY . .`), which bakes `private-strategy/`, `scratch/`, and `.git/` into the image. A `.dockerignore` should exclude non-essential paths.

- [ ] **Dependabot: add Python (`pip`) ecosystem coverage**
  The current `dependabot.yml` covers `github-actions` and `npm` but not `pip`. Python dependencies in `pyproject.toml` (typer, rich, jinja2, etc.) will drift without it.

## 📝 6. Pending Command Refactoring (Post-Release)

The following commands and templates remain in their legacy format. Following the initial base software release, each of these will be systematically overhauled (incorporating AU-sovereign context, updated personas, and rigorous templates) via individual PRs or issues:

- [ ] `finops.md`
- [ ] `statement-of-work.md`
- [ ] `start.md`
- [ ] `init.md`
- [ ] `mlops.md`
- [ ] `traceability.md`
- [ ] `theme-manager.md`
- [ ] `stakeholders.md`
- [ ] `roadmap.md`
- [ ] `scaffold-template.md`
- [ ] `research.md`
- [ ] `principles-compliance.md`
- [ ] `platform-design.md`
- [ ] `principles.md`
- [ ] `plan.md`
- [ ] `requirements.md`
- [ ] `operationalize.md`
- [ ] `onboard.md`
- [ ] `narrative.md`
- [ ] `maturity-model.md`
- [ ] `health.md`
- [ ] `glossary.md`
- [ ] `framework-comparison.md`
- [ ] `framework.md`
- [ ] `gcp-research.md`
- [ ] `docs-site.md`
- [ ] `evaluate.md`
- [ ] `dfd.md`
- [ ] `diagram.md`
- [ ] `datascout.md`
- [ ] `deck.md`
- [x] `data-mesh-contract.md`
- [ ] `conformance.md`
- [ ] `cmdb-export.md`
- [ ] `board-export.md`
