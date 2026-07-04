# NinjArchi Plugin & AI Tool Usage Guide

Welcome to the comprehensive guide for using NinjArchi across various AI assistants. NinjArchi supports Claude Code, Gemini CLI, GitHub Copilot, and Kiro, providing a structured approach to enterprise architecture governance workflows. This guide covers installation, initialization, and usage of NinjArchi's commands, skills, and templates across all supported platforms.

## Overview: The "Brain + Skeleton" Model
NinjArchi separates its execution into two main components:
*   **The Brain (Prompts):** Commands like `/ninjarchi.plan`, `/ninjarchi.risk`, etc.
*   **The Skeleton (Templates):** Pure Markdown structures detailing how outputs should be formatted.

All AI tools tap into this decoupled system to generate standardized architectural artifacts.

---

## 1. Claude Code Plugin (Premier Experience)
Claude Code is the primary development platform for NinjArchi, offering the most complete feature set including 68 commands, 10 autonomous research agents, automation hooks, and bundled MCP servers.

### Installation
Install the plugin directly via the Claude Code plugin marketplace (requires v2.1.112+):

```bash
/plugin marketplace add shonket1/ninjarchi
```
Then install it from the Discover tab.

### Initialization
No initialization is needed! The plugin automatically detects project contexts and provides everything out of the box.

### Usage
Run commands directly in Claude Code. The hooks will ensure proper context is loaded and filenames are standardized.

*   **Initialize a new project:**
    ```bash
    /ninjarchi.init
    ```
*   **Generate an architecture plan:**
    ```bash
    /ninjarchi.plan
    ```
*   **Run an autonomous research agent:**
    ```bash
    /ninjarchi.research
    ```
*   **Customize templates:**
    ```bash
    /ninjarchi.customize all
    ```

---

## 2. Gemini CLI Extension
The Gemini CLI provides a zero-config setup to access NinjArchi's commands, templates, scripts, and bundled MCP servers (AWS Knowledge, Microsoft Learn).

### Installation
Install the extension via the Gemini CLI:

```bash
gemini extensions install https://github.com/shonket1/ninjarchi
```

### Usage
Commands are available directly without extra configuration.

*   **Execute a command:**
    ```bash
    gemini extensions run ninjarchi.plan
    ```
    *(Note: Refer to Gemini CLI specific documentation for precise command execution syntax if it differs slightly).*

*   **Update the extension:**
    ```bash
    gemini extensions update ninjarchi
    ```

---

## 3. GitHub Copilot (VS Code)
For users integrated into the GitHub ecosystem and VS Code, NinjArchi commands can be installed as prompt files and custom agents.

### Installation & Initialization
You will need to install the NinjArchi Python CLI and use it to scaffold your project:

```bash
# Install the NinjArchi CLI via pip
pip install git+https://github.com/shonket1/ninjarchi.git

# Scaffold a new project with Copilot prompts
ninjarchi init my-project --ai copilot

# Navigate into your project and open VS Code
cd my-project && code .
```
This process creates `.github/prompts/ninjarchi-*.prompt.md` files, `.github/agents/ninjarchi-*.agent.md` files, and repo-wide context instructions in `.github/copilot-instructions.md`.

### Usage
In VS Code's Copilot Chat, you can invoke the scaffolded commands:

*   **Draft architecture principles:**
    ```text
    /ninjarchi-principles Create principles for a financial services company
    ```
*   **Build a requirements document:**
    ```text
    /ninjarchi-requirements Build a payment processing system
    ```
*   **Update configurations:** Re-run `ninjarchi init --here --ai copilot` to fetch the latest prompts.

---

## 4. Kiro Agentic Environment
Kiro provides native support for NinjArchi's spec-driven agentic environment, allowing deep-dive autonomous subagents to operate seamlessly.

### Installation & Initialization
Apply the steering files and specs natively into your Kiro environment:

```bash
kiro apply steering .ninjarchi-kiro/steering/
kiro apply powers .ninjarchi-kiro/powers/
```

### Usage
Once applied, Kiro's zero-config environment gives you access to the 68 structured specs and 10 deep-dive autonomous subagents, complete with automated validation hooks on file save.

*   **Start a project planning session:**
    Instruct the Kiro agent to begin using the NinjArchi planning specs. The agent will autonomously utilize the provided templates to generate the project structure and timeline.

---

## Using Templates (The Skeleton)
All generated artifacts rely on templates stored in `.ninjarchi/templates/`. These act as the skeleton for AI outputs.

*   **Customizing Templates:**
    To modify a template (e.g., adding an organization-specific header), use the customization command (if using Claude Code):
    ```bash
    /ninjarchi.customize requirements
    ```
    This copies the default template to `.ninjarchi/templates-custom/`, which takes precedence during generation and is preserved across version updates.

## Common Workflows
Regardless of the AI tool used, NinjArchi follows a structured sequence:
1.  **Phase 0:** `/ninjarchi.plan` (Create a project plan)
2.  **Phase 1:** `/ninjarchi.principles` (Establish Governance)
3.  **Phase 2:** `/ninjarchi.stakeholders` (Analyze Stakeholders)
4.  **Phase 3:** `/ninjarchi.risk` (Assess Risk)
5.  ...and so forth through Procurement and Design Reviews.

By adhering to the "Brain + Skeleton" model and executing the commands in sequence, your preferred AI assistant will leverage shared project context (via the Blackboard pattern) to compound knowledge and produce highly consistent, compliant architectural artifacts.
