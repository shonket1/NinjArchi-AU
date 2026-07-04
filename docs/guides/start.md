# Getting Started with NinjArchi

NinjArchi is a highly specialized prompt-compilation framework designed for Australian Government architecture. Because it relies heavily on local Markdown rulesets rather than hardcoded backend logic, you have two distinct ways to get started: **The Full-Stack Showcase App** or **Bring Your Own Agent (IDE Integrations)**.

---

## 🚀 Option 1: The Full-Stack Showcase App

The easiest way to experience NinjArchi is through the premium React UI. This provides a Chat Assistant, persona switching, and strict framework testing without needing a specialized IDE.

### 1. Get a Google Gemini API Key
NinjArchi's backend is hardwired to use Google's `gemini-3.5-flash` model for compliance assessments. 
* Go to [Google AI Studio](https://aistudio.google.com/) and generate a free API Key.

### 2. Configure Your Environment
Create a `.env` file at the absolute root of the `ninjarchi` repository and paste your key:
```env
GEMINI_API_KEY=your_api_key_here
PORT=3001
```

### 3. Launch the Application
NinjArchi ships with an automated PowerShell boot script that installs all Node.js dependencies and concurrently starts both the frontend and backend servers.

Open your terminal in the root directory and run:
```powershell
.\start-ninjarchi.ps1
```

* **Frontend UI:** `http://localhost:5173`
* **Backend API:** `http://localhost:3001`

### 4. Test It Out
Once the UI is running, click on the **Chat** tab. Select the **Privacy Architect** persona from the dropdown, toggle **"Strict Framework Mode"** ON, and ask it to write a Privacy Impact Assessment for a new project. You will immediately see the rigid Markdown compiler in action.

---

## 🔌 Option 2: Bring Your Own Agent (IDE Integration)

If you are a developer or architect who prefers working natively within an IDE (like VS Code or Cursor), NinjArchi does not require you to install a published extension.

Instead, NinjArchi leverages a **"Bring Your Own Agent"** pattern. You can inject the strict Australian compliance logic directly into your existing enterprise agent.

### GitHub Copilot
1. Navigate to the `ninjarchi-copilot/` directory.
2. Copy `copilot-instructions.md` into your own repository under `.github/copilot-instructions.md`.
3. Copy the contents of the `ninjarchi-copilot/prompts/` directory into your `.github/prompts/` folder.
4. Open Copilot Chat and type `/ninjarchi.au-privacy` to trigger the localized prompts natively.

### Cursor & Claude Code
1. Clone the `ninjarchi-claude/` directory into a sub-folder of your enterprise architecture project (e.g., `lib/ninjarchi`).
2. In Cursor Chat, type `@ninjarchi-claude/commands/au-privacy.md` to force the agent to read the localized prompt before generating your architecture. 

### Kiro
Please see the `ninjarchi-kiro/` directory for detailed injection methods specific to that enterprise agent.

---

## ? The Magical Onboarding Experience

To help you navigate the massive NinjArchi ecosystem, we built two special commands that act as friendly onboarding guides: **NinjArchi Navigator** and **Project Scaffolder**.

### The NinjArchi Navigator (\/start\)
If you don't know where to begin, trigger the Navigator:
* **In the Showcase App:** Select **NinjArchi Navigator** from the persona dropdown and say *'Hello'*.
* **In Copilot/Cursor:** Type \/ninjarchi.start\ or \@start.md\.

The LLM will output a beautiful ASCII decision tree of all available frameworks and ask you questions about your current architecture project to guide you to the right compliance command.

### The Project Scaffolder (\/init\)
Enterprise architecture requires standardized folders to store your Markdown artifacts.
* **In the Showcase App:** Select **Project Scaffolder** from the persona dropdown.
* **In Copilot/Cursor:** Type \/ninjarchi.init\ or \@init.md\.

The LLM will output a visual folder structure alongside a safe, cross-platform terminal script that you can manually copy and paste to instantiate the \projects/001-global/\ folders on your local hard drive.

---

## 🏗️ The Continuous Architecture Workflow (Next Steps)
Now that you have NinjArchi running, you might be wondering how to use it for an end-to-end, multi-month project without it feeling like a one-off text generator.

Please read our strategic guide on the **"Docs-as-Code"** methodology:
👉 **[The End-to-End Architect Workflow](end-to-end-architect-workflow.md)**

This guide will teach you how to start a design in the web UI, save it to your local workspace, and continuously evolve it over time using your IDE's AI agents.
