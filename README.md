# NinjArchi 🥷 🏗️

![Build Status](https://img.shields.io/badge/build-passing-success)
![License](https://img.shields.io/badge/license-MIT-blue)

**NinjArchi** is a localized, hyper-specialized Enterprise Architecture and Governance Copilot designed specifically for the Australian Government and highly regulated enterprises (APRA, DoHAC, TfNSW, etc.). 

By leveraging advanced LLMs (such as Gemini, Claude, and Copilot) equipped with strict, localized prompt engineering, NinjArchi guides architects through complex regulatory frameworks while minimizing the risk of the AI referencing foreign (UK/US) regulations.

## 🌟 Key Features

- **2026 Australian Standard Compliance**: 
  - **DTA**: Digital Service Standard v2.0 (10 points), BuyICT Cloud Marketplace, Hosting Certification Framework (HCF).
  - **Security**: ACSC Information Security Manual (ISM) & Essential Eight.
  - **Privacy**: Australian Privacy Principles (APPs) / Privacy Act 1988.
  - **Resilience**: APRA CPS 230 & CPS 234.
  - **AI Governance**: NSW AI Assurance Framework (AIAF) & OAIC Guidelines.
- **Full-Stack Showcase App**: A premium React UI and Node.js backend simulating a full enterprise integration.
- **Cross-Platform Synchronization**: Write prompts once, deploy everywhere. NinjArchi automatically synchronizes its core `.md` templates across extensions for Gemini, Copilot, Claude, and Kiro.

> [!WARNING]
> **Regulatory Disclaimer:** NinjArchi is an open-source tool for drafting architectures against known frameworks. It does NOT constitute legal or professional compliance advice. You are solely responsible for verifying the output against official sources (e.g., cyber.gov.au). Always consult certified IRAP assessors and legal counsel before deploying architectures.

> [!IMPORTANT]
> **Public Good & Employer Disclaimer:** NinjArchi is a personal, community-driven, open-source project released for the public good. It is provided 'as-is' without enterprise SLAs, warranties, or commercial support. It is entirely independent of my employer.

---

## 🧭 Quick Links & Onboarding

If you want to skip the reading and jump straight in, here is your frictionless map to the NinjArchi ecosystem.

### 🔌 IDE Integrations & Agents (Download)
NinjArchi synchronizes its intelligence across multiple agents. Click the folder for your preferred agent to see specific setup instructions:
* [GitHub Copilot](./ninjarchi-copilot/)
* [Cursor & Claude Code](./ninjarchi-claude/)
* [Google Gemini](./ninjarchi-gemini/)
* [Kiro](./ninjarchi-kiro/)

### 🚀 Quick Starts & Guides
* **[Quick Start Guide](./docs/guides/start.md)**: The fastest way to get the local Showcase App running.
* **[End-to-End Architect Workflow](./docs/guides/end-to-end-architect-workflow.md)**: How to use NinjArchi continuously on a project using Docs-as-Code.
* **[User Journey & Walkthrough](./docs/USER_JOURNEY.md)**: An end-to-end demonstration script for a PROTECTED government project.

### 🏛️ Architecture & Deep Dives
* **[Product Requirements Document (PRD)](./docs/PRODUCT_REQUIREMENTS.md)**: High-level requirements and features.
* **[Future Roadmap](./ROADMAP.md)**: Upcoming features including LiteLLM, multi-agent orchestration, and UI enhancements.
* **[Ecosystem Architecture](./docs/ECOSYSTEM_ARCHITECTURE.md)**: How the "Bring Your Own Agent" engine synchronizes across platforms.
* **[Chat App Architecture](./docs/CHAT_APP_ARCHITECTURE.md)**: Deep dive into how Strict Framework Mode and the LLM Council operate under the hood.
* **[Detailed Logic Flow](./docs/DETAILED_LOGIC.md)**: The lifecycle execution methodology matching the DTA Discovery -> Live phases.

---

## 🚀 Getting Started

### Which Path is Yours?
- **Architects & Engineers:** If you just want to use NinjArchi in your IDE (Claude Code, Copilot, Gemini CLI), you do **not** need Node.js or API keys. Skip down to [IDE Integration](#ide-integration-bring-your-own-agent).
- **Stakeholders & Demoing:** If you want to run the full-stack visual React UI (Showcase App), follow the local setup instructions below.

### 1. Prerequisites (For Showcase App)
- **Node.js**: v20+ 
- **Google Gemini API Key**: Access to the `gemini-3.5-flash` model endpoint.

### 2. Environment Setup
Create a `.env` file at the root of the `ninjarchi` folder:
```env
GEMINI_API_KEY=your_api_key_here
PORT=3001
```

### 3. Running the Showcase Application
NinjArchi comes with a fully-featured frontend UI and backend API.

> [!NOTE]
> **Showcase Limitations:** The Showcase App is designed as a demonstration environment for stakeholders. It does not write files to disk, and operates only 1 of the 23 background security hooks. The "LLM Council" toggle is a UI mockup of the aspirational multi-model architecture. For the full production experience, please use the native CLI or IDE extensions (Claude Code, Copilot, Gemini CLI).

You can launch both simultaneously using the provided startup script:
```powershell
.\start-ninjarchi.ps1
```
*(This script will check dependencies, validate your `.env`, and concurrently start the React frontend and Node.js backend in separate windows).*

---

## 🧠 The Showcase UI

The hybrid premium UI allows you to interact with the NinjArchi engine in multiple ways:

1. **Custom Project Builder**: Upload existing JSON configurations or manually define your agency, classification level (e.g., PROTECTED), and specific regulatory challenges.
2. **Lifecycle Workflow**: A step-by-step gate execution matching the DTA Discovery -> Live phases.
3. **Command Library**: Directly execute localized prompts (e.g., `/ninjarchi.au-privacy`, `/ninjarchi.buyict`).
4. **Dependency Map**: Visualizes the logical order of executing architectural documentation.
5. **Ultimate Chat Assistant**: 
   - **11 Specialized Personas**: Chat directly with DTA Assessors, Privacy Architects, IRAP Auditors, Cloud Procurement Officers, FinOps Analysts, and utilize the new **NinjArchi Navigator** and **Project Scaffolder** for magical onboarding.
   - **True Multi-Turn Memory**: The LLM remembers the entire conversation history, allowing for deep, contextual follow-up questions.
   - **Strict Framework Mode**: Toggle this to dynamically force the LLM to read and strictly enforce the rigid, localized `.md` rulesets from the master repository.
   - **LLM Council (Mock)**: An aspirational UI showcase element demonstrating future multi-LLM consensus architectures for fact-checking (slated for implementation in a later release).
   - **Export to Word**: Instantly download your entire multi-turn compliance transcript as a formal `.doc` file.

---

## 🔌 IDE Integration (Bring Your Own Agent)

NinjArchi does **not** require you to install a published VS Code extension. Instead, it uses a "Bring Your Own Agent" pattern. Because all logic is written in plain Markdown, you can inject it directly into your existing enterprise coding agents:

### 1. GitHub Copilot
GitHub Copilot natively supports custom instructions and custom prompts.
1. Copy the `ninjarchi-copilot/copilot-instructions.md` file into your repository as `.github/copilot-instructions.md`.
2. Copy the contents of the `ninjarchi-copilot/prompts/` directory into your `.github/prompts/` folder.
3. You can now type `/ninjarchi.start` in Copilot Chat to trigger the magical onboarding guide, or directly invoke any specific command like `/ninjarchi.au-privacy` to load the strict Australian compliance logic natively.

### 2. Cursor / Claude Code
Cursor and Claude support powerful workspace indexing.
1. Simply clone this repository into a sub-folder of your enterprise architecture project (e.g., `lib/ninjarchi`).
2. In Cursor Chat, type `@ninjarchi-claude/commands` to force the agent to read the localized prompts before generating your architecture. 
3. Alternatively, copy the master rules into your `.cursorrules` or `.clauderc` file.

### 3. IBM Consulting Advantage (ICA) & IBM BoB
For IBM practitioners, NinjArchi acts as the logic engine for your agentic workflows.
1. Create an Orchestrator Agent in ICA.
2. Upload the `DEPENDENCY-MATRIX.md` as the core system prompt to enforce execution order.
3. Upload specific `.md` files (like `au-privacy.md` and its template) as custom Guardrails for IBM BoB.


---

## 🐳 Docker Deployment

For enterprise deployments or community contributors who prefer containerized environments, NinjArchi includes a fully configured `docker-compose` setup.

To run the Showcase App using Docker:

1. Copy `.env.example` to `.env` and add your `GEMINI_API_KEY`.
2. Run the following command from the root of the repository:
   ```bash
   docker-compose up --build
   ```
3. The React Frontend will be available at [http://localhost:5173](http://localhost:5173).
4. The Node.js Backend API will be available at [http://localhost:3001](http://localhost:3001).

---

## 🏗️ Architecture & Maintenance



### Backend Validation (Dogfooding)
To verify that the engine is generating physically compliant structures, run the Proof of Concept test:
```powershell
cd ninjarchi-showcase-app/backend
node poc_compliance_test.js
```
This script sends a dummy architecture to Gemini 3.5, validates the response against strict Regex assertions (e.g., ensuring exactly 10 DTA points and zero UK acronyms), and outputs a physical `MOCK-DTA-REPORT.md` file.

### End-to-End Chat Implementation Flow
The Chat Assistant operates on a highly optimized full-stack data flow:
1. **The Frontend (React UI)**: When a persona (e.g., **Privacy Architect**) is selected and a message is sent, `App.jsx` intercepts it via `handleChatSubmit`. It captures the `activeChatAgent` ID and the raw `chatInput`, packaging them into a JSON payload sent to the backend.
2. **The Backend Routing (`server.js`)**: The Node.js Express backend receives the payload at `/api/execute`. It intercepts the command ID and dynamically loads the exact markdown logic from `ninjarchi-claude/commands/`. In Strict Mode, it automatically injects the matching output schema from `ninjarchi-claude/templates/` (e.g. `au-pia-template.md`). It then cleanly formats the user's raw chat message into a `Project Context` block.
3. **The LLM Execution**: The massively constructed prompt is sent securely to the `@google/generative-ai` SDK (`gemini-3.5-flash`), which synthesizes the architecture details against the strict parameters of the prompt and the injected template without hallucinating legacy logic.
4. **Rendering the Output**: The generated Markdown string is returned to the React UI, which pushes the text into the `chatMessages` array and renders a clean, readable message bubble using `react-markdown`.

---

## 📄 Documentation

- **[USER_JOURNEY.md](./USER_JOURNEY.md)**: A detailed demonstration script showing an end-to-end workflow for a PROTECTED government project.

---

## ⚠️ Disclaimer & Terms of Use (Created: July 2026)

This is an independent, community-driven project and does not reflect the views, policies, or endorsements of any current or former employers.

* **Provided As-Is**: This tool is provided without warranties or enterprise guarantees of any kind. Use it entirely at your own risk.
* **Not Compliance Advice**: NinjArchi-AU is a supplementary reasoning tool. Its outputs do not constitute formal legal, regulatory, security, or certified architecture compliance advice.
* **AI Limitations**: Generative AI can hallucinate or produce incomplete mapping. All outputs must be manually reviewed, validated against official regulatory sources, and passed through your organization's official stage-gate processes.
* **Data Privacy**: Users are strictly responsible for their own data governance. Do not input classified, highly sensitive, or Personally Identifiable Information (PII) into unapproved LLM endpoints.

---
*NinjArchi was architected to make compliance an accelerator, rather than a blocker, for Australian digital transformation.*

