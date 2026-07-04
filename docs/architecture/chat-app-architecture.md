# NinjArchi Chat App Architecture

The NinjArchi Showcase App operates fundamentally differently than standard LLM chat interfaces (like ChatGPT). It functions as a **prompt compiler and governance proxy**, using the conversational UI to build rigid, compliance-bound payloads.

## 1. The Persona System (Casual Mode)

When a user selects a persona from the left-hand navigation (e.g., *Privacy Architect*, *DTA Assessor*, *FinOps Analyst*), they are essentially selecting an internal NinjArchi **Command ID** (like `au-privacy` or `finops`).

In default (Casual) mode, this Command ID injects a lightweight domain constraint into the System Prompt before the message is sent to Gemini. 
* **Example Payload:** `"You are a Big4 Principal Enterprise Architect... Conduct a Data Protection Impact Assessment (DPIA) against the 13 Australian Privacy Principles (APPs)."`
* **Impact:** The LLM responds observationally. It maintains a conversational tone while framing its answers in the context of the selected Australian regulation.

## 2. Strict Framework Mode

When the **Strict Framework Mode** toggle is engaged, the backend entirely changes its behavior. The chat input is no longer treated as an open conversation; it is treated as raw data input for a compiler.

1. **Command Resolution:** The backend reads the active Command ID (`au-privacy`) and physically loads the 500+ line Markdown prompt from the local filesystem (`ninjarchi-claude/commands/au-privacy.md`).
2. **Template Injection:** It then automatically resolves and loads the corresponding output schema (`ninjarchi-claude/templates/au-pia-template.md`).
3. **Payload Compilation:** It concatenates the Command logic, the Template schema, and the user's raw chat input into a single massive payload.
4. **Impact:** The LLM is forced out of its conversational persona. It behaves strictly as an automated compliance assessor, generating a formal, standardized Markdown document that perfectly matches the template without deviating.

## 3. The LLM Council (Mock Architecture)

NinjArchi natively supports a "Bring Your Own Agent" model (Copilot, Cursor, Claude). In highly regulated government environments, relying on a single LLM (like Gemini 3.5) for compliance scoring carries a high risk of hallucination.

To mitigate this, the UI features an aspirational **LLM Council (Mock)** toggle. In a production state, engaging this mode would:
1. Distribute the generated prompt to a quorum of different foundational models (e.g., Anthropic Claude 3.5 Sonnet, Google Gemini 1.5 Pro, and OpenAI GPT-4o).
2. Each model independently grades the architecture against the local Markdown framework (e.g., ISM controls).
3. The backend calculates the consensus score (e.g., if Claude and GPT-4o flag an S3 bucket as non-compliant, but Gemini does not, the consensus overrides Gemini).
4. **Impact:** The user receives a cryptographically signed "Council Verdict", mathematically reducing the risk of a single model hallucinating compliance approval.

## 4. The Governance Hook (Data Security)

Regardless of the toggles, the Node.js backend intercepts the raw chat input before any network request is made to the LLM. 

It executes the local `secret-detection.mjs` script via `child_process`. If the script detects AWS Access Keys, passwords, or raw PII in the chat input, the backend instantly terminates the process and returns a `400 Bad Request` to the UI. The third-party LLM (Gemini) never sees the sensitive data.
