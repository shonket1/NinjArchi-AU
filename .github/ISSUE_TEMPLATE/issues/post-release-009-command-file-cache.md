---
title: "perf(backend): cache command and template .md files in memory to avoid per-request disk I/O"
labels: ["enhancement", "backend", "performance"]
milestone: "v1.5.0"
---

## Summary

Every `POST /api/execute` and `GET /api/prompt/:commandId` call reads command and template `.md` files from disk via `fs.readFileSync()` inside the request handler. With 70 command files and 97 template files totalling several MB of static content that never changes at runtime, this is unnecessary repeated I/O.

## Problem / Use Case

- **Demo / single-user**: Imperceptible. Not a blocker today.
- **Concurrent users** (e.g., a team using the showcase app simultaneously): Each user request re-reads the same files. Under moderate load this becomes a bottleneck and adds latency per request.
- **RAG integration** (Roadmap §1): The planned Enterprise RAG feature will call `/api/execute` programmatically in batch. Without caching, batch evaluation scenarios will hammer the filesystem.
- **Docker deployment**: The Dockerfile mounts the full repo; file reads cross the container filesystem layer on every call.

**Current hot path** (`server.js:252, 258`):
```js
const commandContent = fs.readFileSync(commandPath, 'utf8');   // every request
const templateContent = fs.readFileSync(templatePath, 'utf8'); // every request
```

## Proposed Solution

Add a module-level lazy cache using a plain `Map`. No new dependencies required.

```js
// server.js — add near the top, after imports

const _fileCache = new Map();

/**
 * Read a file from disk on first access; return cached string on subsequent calls.
 * Pass `bust = true` to force a re-read (useful in development / watch mode).
 */
function readFileCached(filePath, bust = false) {
  if (bust || !_fileCache.has(filePath)) {
    _fileCache.set(filePath, fs.readFileSync(filePath, 'utf8'));
  }
  return _fileCache.get(filePath);
}
```

Replace the two `fs.readFileSync` calls in `/api/execute` and the one in `/api/prompt`:

```js
// In /api/execute
const commandContent = readFileCached(commandPath);
const templateContent = readFileCached(templatePath);

// In /api/prompt
const content = readFileCached(commandPath);
```

### Optional: development watch mode

For contributors editing command files locally, add a `--watch` flag or honour `NODE_ENV=development` to skip the cache so changes are reflected without a server restart:

```js
function readFileCached(filePath) {
  if (process.env.NODE_ENV === 'development') return fs.readFileSync(filePath, 'utf8');
  if (!_fileCache.has(filePath)) _fileCache.set(filePath, fs.readFileSync(filePath, 'utf8'));
  return _fileCache.get(filePath);
}
```

## Acceptance Criteria

- [ ] `readFileCached()` helper added to `server.js`
- [ ] All `fs.readFileSync` calls inside request handlers replaced with `readFileCached()`
- [ ] Cache is bypassed in `NODE_ENV=development` so local edits to `.md` files are reflected without restart
- [ ] `server.test.js` updated: verify that a second request for the same command does not trigger an additional `fs.readFileSync` call (mock `fs` to assert call count)
- [ ] No behaviour change to existing endpoint responses

## Future Consideration

Once the backend serves significant concurrent traffic, consider replacing the `Map` with an LRU cache (`lru-cache` npm package, ~2kB) to bound memory usage. At current scale (70 commands × ~50kB average = ~3.5MB total), a plain `Map` is fine indefinitely.

## Roadmap Alignment

Prerequisite performance baseline for **Roadmap §1 — Enterprise RAG Integration** (batch programmatic calls) and **Roadmap §4 — Jira / Azure DevOps Sync** (automated pipeline calls).

## Effort Estimate

~1 hour including test updates. No new dependencies.
