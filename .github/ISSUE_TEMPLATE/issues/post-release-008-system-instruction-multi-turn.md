---
title: "fix(backend): use Gemini systemInstruction field instead of prompt string-concatenation for multi-turn memory"
labels: ["bug", "backend", "llm-quality"]
milestone: "v1.4.0"
---

## Summary

The system prompt (command content + template + formatting instructions) is currently injected into the **first user message** via string concatenation in `server.js:332–344`. The Gemini SDK provides a dedicated `systemInstruction` field specifically designed to carry this context separately from the user/model turn history. Using the wrong mechanism degrades model behaviour on longer conversations and is architecturally incorrect.

## Problem / Use Case

**Current behaviour** (`server.js:336–338`):

```js
if (isFirstUserMsg && msg.role === 'user') {
  textToSend = `${fullPromptText}\n\nUser Message:\n${msg.content}`;
  isFirstUserMsg = false;
}
```

Problems with this approach:
1. **Semantic incorrectness** — the system context appears as a user utterance. The model treats it differently to a true system instruction, especially on turn 3+.
2. **Context window pollution** — the full command markdown (can be 500+ lines) is carried in the `contents[]` array as a user message on every multi-turn call, consuming tokens unnecessarily.
3. **Fragility** — if `chatHistory` is empty (single-shot mode, line 345), the system prompt is prepended to `fullPromptText` which is then wrapped again. The injection path is different per branch.
4. **Blocks multi-agent roadmap** — the planned Real Multi-Agent Council (Roadmap §1) requires clean, predictable system instruction separation per agent. String concatenation cannot support this.

## Proposed Solution

Use the `systemInstruction` parameter on `getGenerativeModel()`:

```js
// server.js — build system prompt BEFORE model instantiation
// Move model creation inside the request handler (or use getGenerativeModel per-request)

const model = genAI.getGenerativeModel({
  model: process.env.GEMINI_MODEL || "gemini-3.5-flash",
  systemInstruction: systemPrompt   // ← clean separation
});

// contents[] now contains ONLY the actual conversation turns, clean
const contents = chatHistory.map(msg => ({
  role: msg.role === 'ai' ? 'model' : 'user',
  parts: [{ text: msg.content }]
}));

// Single-shot (no history): wrap the project context as the one user turn
if (contents.length === 0) {
  contents.push({ role: 'user', parts: [{ text: projectContextText }] });
}
```

> **Note:** `getGenerativeModel()` is cheap — it does not make a network call. Creating it per-request with the dynamic system prompt is the correct pattern here.

## Acceptance Criteria

- [ ] `systemInstruction` is used for all system context (command content, template, formatting rules)
- [ ] `contents[]` contains only actual user/model conversation turns — no system text injected into user messages
- [ ] Single-shot mode (no `chatHistory`) behaves identically to before
- [ ] Multi-turn mode tested with 3+ turns; model retains context correctly
- [ ] No regression on existing Strict Mode and Casual Mode outputs
- [ ] `test_server_security.py` and `server.test.js` updated to cover the new path

## Alternatives Considered

- **Keep current approach, add a separator marker**: Does not fix the semantic problem; still pollutes the user turn.
- **Use a separate `/v1beta/cachedContents` API for large system prompts**: Valid for very large command files (500+ lines) to reduce token cost, but is a separate optimisation. Track as a follow-up.

## Roadmap Alignment

Direct prerequisite for **Roadmap §1 — Real Multi-Agent Council (CrewAI / LangGraph)**. Each agent in the council needs a clean, independently-scoped system instruction. This fix establishes the correct pattern before that work begins.

## Effort Estimate

~2–3 hours including test updates.
