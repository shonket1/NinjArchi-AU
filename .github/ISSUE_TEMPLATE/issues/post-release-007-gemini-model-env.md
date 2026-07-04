---
title: "feat(backend): make Gemini model configurable via GEMINI_MODEL env var"
labels: ["enhancement", "backend", "good first issue"]
milestone: "v1.4.0"
---

## Summary

The Gemini model used by the backend is hardcoded as `"gemini-3.5-flash"` at `server.js:32`. It cannot be changed without editing source code. This blocks the broader roadmap goal of making NinjArchi model-agnostic.

## Problem / Use Case

- Upgrading to a newer Gemini model (e.g., `gemini-2.0-flash`, `gemini-2.5-pro`) requires a code change and a new release.
- Teams running the showcase app locally may want to use a more powerful or cost-efficient model tier without forking the repo.
- This is the **minimum prerequisite** for the planned LiteLLM integration (Roadmap §1), which requires the model binding to be externalised first.

## Proposed Solution

**One-line change** in `server.js`:

```js
// Before (server.js:32)
const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash" });

// After
const model = genAI.getGenerativeModel({
  model: process.env.GEMINI_MODEL || "gemini-3.5-flash"
});
```

Update `.env.example` to document the new variable:

```env
GEMINI_API_KEY=your_google_gemini_api_key_here

# Optional: override the default model (default: gemini-3.5-flash)
# GEMINI_MODEL=gemini-2.0-flash
```

Update `docker-compose.yml` to pass the variable through:

```yaml
environment:
  - NODE_ENV=production
  - GEMINI_API_KEY=${GEMINI_API_KEY}
  - GEMINI_MODEL=${GEMINI_MODEL:-gemini-3.5-flash}
```

## Acceptance Criteria

- [ ] `GEMINI_MODEL` env var is read in `server.js` with `gemini-3.5-flash` as default
- [ ] `.env.example` documents the variable (commented out, showing example value)
- [ ] `docker-compose.yml` passes `GEMINI_MODEL` through to the backend service
- [ ] `README.md` or `ARCHITECTURE.md` notes the variable in the environment setup section
- [ ] Existing behaviour is unchanged when `GEMINI_MODEL` is not set

## Alternatives Considered

- **Per-command model override**: More powerful but out of scope for this issue. Track separately under the LiteLLM roadmap item.
- **Runtime API endpoint to change model**: Unnecessary complexity for a config value.

## Roadmap Alignment

Prerequisite for **Roadmap §1 — LiteLLM Integration**. Completing this issue unblocks the larger model-agnostic work without requiring LiteLLM as a dependency upfront.

## Effort Estimate

~30 minutes. Suitable as a `good first issue`.
