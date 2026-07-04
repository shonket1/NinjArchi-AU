# The "Continuous Architecture" Workflow
*How a Principal Architect uses NinjArchi for end-to-end project delivery.*

A common misconception is that AI architecture tools are used for "one-off" document generation. However, enterprise architecture is a living, iterative process. 

If you only use the NinjArchi web UI, the experience will feel disconnected and transactional. To use NinjArchi effectively on a multi-month project, you must adopt a **"Docs as Code"** methodology. 

Here is the end-to-end workflow of how a Principal Architect uses NinjArchi to drive a project from inception to governance sign-off.

---

## Phase 1: Project Initialization (The Scaffold)
The architect does not start by randomly chatting with the UI. They start by establishing a version-controlled workspace.

1. **Scaffold the Workspace**: The architect uses the NinjArchi CLI or UI to run the `/ninjarchi.scaffold` command. This generates a standardized, Git-ready directory structure for their new project:
   ```text
   📁 projects/
     └── 📁 sns-smartgrants/
         ├── 📁 01-strategy/     (SBC, Wardley Maps)
         ├── 📁 02-design/       (HLD, DLD, Data Models)
         ├── 📁 03-security/     (IRAP, Privacy, Essential 8)
         └── 📄 context.md       (The living project context)
   ```
2. **Version Control**: The architect runs `git init`. Every architectural decision from this point forward will be tracked, diffed, and peer-reviewed via Pull Requests.

## Phase 2: Iterative Drafting (The UI Sandbox)
The NinjArchi Showcase UI is primarily used for **Zero-to-One generation** and **brainstorming**.

1. **Casual Brainstorming**: The architect turns **Strict Mode OFF**. They use commands like `/ninjarchi.gcp-research` or `/ninjarchi.principles` to rapidly ideate with the LLM. They update their local `context.md` file with the best ideas.
2. **Formal Bootstrapping**: When they are ready to draft a formal artifact, they turn **Strict Mode ON**, paste their `context.md` into the UI, and run `/ninjarchi.hld-review`.
3. **Extraction**: The UI generates a massive, compliant Markdown document. The architect copies this output and saves it locally as `02-design/HLD-v0.1.md`. **They are now done with the web UI for this specific document.**

## Phase 3: Continuous Refinement (The IDE Ecosystem)
*This is where the magic happens.* The web UI is great for starting, but terrible for maintaining. To continuously update the document over weeks or months, the architect moves into their IDE (VS Code, Cursor, or IntelliJ).

Because NinjArchi is an ecosystem, its templates and commands live inside the architect's IDE via the **NinjArchi Copilot/Claude Extensions**.

1. **Inline Editing**: The architect opens `HLD-v0.1.md` in VS Code. Two weeks later, the business requirements change. Instead of going back to the web UI and starting from scratch, the architect highlights a specific paragraph in VS Code, opens the inline AI chat, and says: 
   > *"Update this data flow section to use Google Pub/Sub. Ensure it complies with the `@na.au-privacy` command rules."*
2. **Chaining Commands**: The architect can iteratively layer compliance. They might highlight their finished HLD and ask the IDE:
   > *"Read my HLD. Now execute `@na.au-essential8` and append the mitigation strategies to the security section."*
3. **Living Documents**: The documents evolve organically. The architect commits changes to Git daily (`git commit -m "Update Pub/Sub routing for APP 11 compliance"`).

## Phase 4: Governance & CI/CD (The Pipeline)
In a modern enterprise, Architecture Governance boards don't want to read 50 loose Word documents.

1. **Automated Publishing**: Because the architect kept everything in Markdown (following NinjArchi's strict templates), they can use tools like MkDocs or Hugo (via the `/ninjarchi.docs-site` template). When they push to the `main` branch, a CI/CD pipeline automatically compiles their Markdown files into a beautiful, searchable internal Wiki for the governance board.
2. **Automated Policy Checks**: Before the governance meeting, a CI/CD script scans the Markdown files to ensure the **AI Disclaimer** and **Prompt Version Hashes** are present, proving the architect didn't tamper with the compliance rules.
3. **Sign-off**: The Architecture Review Board (ARB) reviews the HTML site, approves the Pull Request, and the architecture is officially baselined.
