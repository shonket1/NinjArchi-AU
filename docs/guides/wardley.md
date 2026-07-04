# Wardley Mapping (`/ninjarchi.wardley`)

The `wardley` command generates a strategic Wardley Map to help determine "Build vs Buy" strategies across a value chain. Due to the complexity of Wardley Mapping (which involves the entire Strategy Cycle: Purpose, Landscape, Climate, Doctrine, Leadership), NinjArchi splits this capability into a **Core Executive UI Command** and a **Conversational Deep-Dive Ecosystem**.

## 1. The Core Executive UI Command
This is the formal command used to generate the final, board-ready strategic artifact that feeds into your Strategic Business Case (SBC). 

### How to use the UI Command:
*   **VS Code / IDE Chat (Copilot / Gemini / Q)**: Type `/ninjarchi.wardley` followed by your request.
    *   *Example*: `/ninjarchi.wardley Create a Wardley map for our new e-commerce fulfillment pipeline`
*   **Command Palette (Ctrl+Shift+P)**: Search for `NinjArchi: Generate Wardley Map`.
*   **Right-Click Context Menu**: Highlight your requirements document (`NRC-[PID]-REQ.md`), right-click, and select `NinjArchi -> Strategic Analysis -> Wardley Map`.

**What it produces**:
*   A visual Mermaid.js quadrant chart and a textual component table.
*   A strict "Build-vs-Buy / Commoditise" recommendation.
*   Monetised Total Cost of Ownership (TCO) avoidance estimates.
*   Automated compliance checks against 2026 AU mandates (AGA, HCF Strategic Cloud, TPG24-29).

## 2. The Conversational Deep-Dive Ecosystem
If you are in the early stages of strategic planning and want to brainstorm or explore the landscape *before* generating the final map, you do not need a specific slash command. NinjArchi uses a dedicated background **Wardley Mapping Skill** equipped with targeted templates.

You can trigger these deep-dives naturally in the IDE chat:

*   **Value Chain Decomposition**: 
    *   *Prompt*: `@ninjarchi Break down the user needs and value chain for our identity platform.` (Triggers `wardley-value-chain-template.md`)
*   **Climatic Forces Analysis**: 
    *   *Prompt*: `@ninjarchi What external market forces (climate) are impacting our current architecture?` (Triggers `wardley-climate-template.md`)
*   **Doctrine Assessment**: 
    *   *Prompt*: `@ninjarchi Assess our team's organisational maturity and doctrine.` (Triggers `wardley-doctrine-template.md`)
*   **Strategic Gameplay**: 
    *   *Prompt*: `@ninjarchi What strategic gameplay moves can we use to outmaneuver competitors or reduce legacy debt?` (Triggers `wardley-gameplay-template.md`)

## When to use Wardley Mapping
Use this capability during **Phase 1 (Discovery)** and **Phase 2 (Alpha)** to decide which components of the architecture should be custom-built (innovated) versus procured as COTS/SaaS/Cloud (commoditised). It is the critical bridge between your architecture and your financial business case.
