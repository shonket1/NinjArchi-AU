/**
 * NinjArchi Audit Report — XLSX Generator
 * Run: node scripts/generate-audit-xlsx.js
 * Output: ninjarchi-audit-report.xlsx (repo root)
 */

import XLSX from 'xlsx';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, '..', 'ninjarchi-audit-report.xlsx');

// ── Sheet 1: Full Findings Log ────────────────────────────────────────────────
const findings = [
  ['#','Category','Finding','File','Line','Severity','Raised In','Status','Fixed In'],
  [1,'Security','exec() used instead of execFile() for hook runner — command injection surface','ninjarchi-showcase-app/backend/server.js','167','Critical','Audit 1','Fixed','Post-Audit 1'],
  [2,'Security','Hook crash = silent allow (fail-open) — broken hook lets PII through to Gemini','ninjarchi-showcase-app/backend/server.js','162','Critical','Audit 1','Fixed','Post-Audit 1'],
  [3,'OSS','No Dependabot config — npm and pip deps never auto-updated','.github/dependabot.yml','-','High','Audit 1','Fixed','Post-Audit 1'],
  [4,'OSS','No Docker / deployment artifacts — no Dockerfile or docker-compose.yml','docker-compose.yml','-','High','Audit 1','Fixed','Post-Audit 1'],
  [5,'Docs','SECURITY.md version mismatch — said 4.x.x, all other files say 1.3.0','SECURITY.md','11','High','Audit 1','Fixed','Post-Audit 1'],
  [6,'Logic','TEMPLATE_ALIASES hardcoded — new command without alias silently falls to casual mode','ninjarchi-showcase-app/backend/server.js','87','Medium','Audit 1','Fixed','Post-Audit 1'],
  [7,'Logic','Gemini model hardcoded — no GEMINI_MODEL env var override','ninjarchi-showcase-app/backend/server.js','32','Medium','Audit 1','Open','Post-release issue #007'],
  [8,'Logic','Multi-turn memory uses string concat into first user message instead of systemInstruction','ninjarchi-showcase-app/backend/server.js','336','Medium','Audit 1','Open','Post-release issue #008'],
  [9,'Performance','No file I/O cache — .md files re-read from disk on every request','ninjarchi-showcase-app/backend/server.js','252','Low','Audit 1','Open','Post-release issue #009'],
  [10,'Security','DATA_COMMABS_API_KEY typo in gemini-extension.json — Data Commons MCP unauthenticated','ninjarchi-gemini/gemini-extension.json','24','High','Agent Audit','Fixed','Post-Agent Audit'],
  [11,'Security','DATA_COMMABS_API_KEY typo in plugin.json — Claude side still used old name','ninjarchi-claude/.claude-plugin/plugin.json','27','High','Agent Audit','Fixed','Post-Agent Audit'],
  [12,'Security','DATA_COMMABS_API_KEY typo in .mcp.json — actual HTTP header still used misspelled key','ninjarchi-claude/.mcp.json','22','High','Recheck 1','Fixed','Post-Recheck 2'],
  [13,'Agent','Copilot install broken — .github/prompts/ never created, README pointed to wrong source dir','ninjarchi-copilot/copilot-instructions.md','4','High','Agent Audit','Fixed','Post-Agent Audit'],
  [14,'Agent','agent.sentry.md claimed file_changed trigger — Claude Code has no filesystem watch API','ninjarchi-claude/agents/agent.sentry.md','7','Medium','Agent Audit','Fixed','Post-Agent Audit'],
  [15,'Docs','Showcase App not labelled as demo — LLM Council looked like a real shipped feature','README.md','90','Medium','Agent Audit','Fixed','Post-Agent Audit'],
  [16,'Docs','Amazon Q in IDE list despite EOL May 2026','README.md','35','Medium','Agent Audit','Fixed','Post-Agent Audit'],
  [17,'Docs','DTA DSS has 10 criteria not 14 — aus-user-guide stated 14 points','guides/aus-user-guide.md','51','High','Docs Audit','Fixed','Post-Docs Audit'],
  [18,'Docs','README Copilot section referenced commands/ dir — does not exist','README.md','105','High','Docs Audit','Fixed','Post-Docs Audit'],
  [19,'Docs','Invented Kiro CLI commands (kiro apply, kiro implement) — Kiro is GUI-first','guides/how-to-use-platforms.md','22','High','Docs Audit','Fixed','Post-Docs Audit'],
  [20,'Docs','Node.js version discrepancy — README said v18+, CONTRIBUTING and Dockerfile say v20+','README.md','56','Medium','Docs Audit','Fixed','Post-Docs Audit'],
  [21,'Docs','USER_JOURNEY.md had two Step 2 sections — HLD should be Step 3','docs/USER_JOURNEY.md','-','Low','Docs Audit','Fixed','Post-Docs Audit'],
  [22,'Docs','No which-path-is-yours entry fork — all users sent through Showcase App setup regardless','README.md','54','Medium','Docs Audit','Fixed','Post-Docs Audit'],
  [23,'Docs','Amazon Q still in quick-start-cheat-sheet and platform-troubleshooting after README cleanup','guides/quick-start-cheat-sheet.md','6','Medium','Docs Audit','Fixed','Post-Docs Audit'],
  [24,'Docs','agent-sentry.prompt.md (Copilot) still claimed file_changed trigger after Claude fix','ninjarchi-copilot/agents/agent-sentry.prompt.md','6','Medium','Docs Audit','Fixed','Post-Docs Audit'],
  [25,'Docs','CONTRIBUTING.md broken link to docs/guides/Adding_New_Frameworks.md','CONTRIBUTING.md','37','Medium','Docs Audit','Fixed','Post-Docs Audit'],
  [26,'MkDocs','mkdocs.yml repo_url pointed to presira/ninjarchi — should be shonket1/ninjarchi','mkdocs.yml','5','High','MkDocs Audit','Fixed','Post-MkDocs Audit'],
  [27,'MkDocs','../SECURITY.md parent traversal in nav — MkDocs cannot resolve parent paths','mkdocs.yml','51','High','MkDocs Audit','Fixed','Post-MkDocs Audit'],
  [28,'MkDocs','git-revision-date-localized plugin not in pyproject.toml — CI build would fail','mkdocs.yml','62','High','MkDocs Audit','Fixed','Post-MkDocs Audit'],
  [29,'MkDocs','docs/index.md described a different product (CLI, Apache-2.0, local LLM) vs actual repo','docs/index.md','-','Critical','MkDocs Audit','Fixed','Post-MkDocs Audit'],
  [30,'MkDocs','docs/security.md in nav but file did not exist — dead link on build','mkdocs.yml','51','High','MkDocs Audit','Fixed','Post-MkDocs 2 (removed from nav)'],
  [31,'MkDocs','docs/about/presira.md in nav but file did not exist — dead link on build','mkdocs.yml','58','Medium','MkDocs Audit','Fixed','Post-MkDocs 2 (removed from nav)'],
];

// ── Sheet 2: Post-Release GitHub Issues ───────────────────────────────────────
const postRelease = [
  ['Issue #','Issue File','Title','Type','Milestone','Effort','Status','Roadmap Dependency','Exact Fix'],
  ['007',
   '.github/ISSUE_TEMPLATE/issues/post-release-007-gemini-model-env.md',
   'feat(backend): make Gemini model configurable via GEMINI_MODEL env var',
   'Enhancement / good first issue','v1.4.0','~30 min','Open',
   'Prerequisite for Roadmap Section 1 LiteLLM Integration',
   'process.env.GEMINI_MODEL || "gemini-3.5-flash" in server.js:32 + .env.example + docker-compose.yml'],
  ['008',
   '.github/ISSUE_TEMPLATE/issues/post-release-008-system-instruction-multi-turn.md',
   'fix(backend): use Gemini systemInstruction field instead of string-concat into first user message',
   'Bug / LLM Quality','v1.4.0','~2-3 hours','Open',
   'Prerequisite for Roadmap Section 1 Real Multi-Agent Council',
   'Move systemPrompt to getGenerativeModel({ systemInstruction }) — remove concat at server.js:336'],
  ['009',
   '.github/ISSUE_TEMPLATE/issues/post-release-009-command-file-cache.md',
   'perf(backend): cache command and template .md files in memory to avoid per-request disk I/O',
   'Performance','v1.5.0','~1 hour','Open',
   'Performance baseline for Roadmap Section 1 Enterprise RAG + Section 4 Jira/Azure DevOps Sync',
   'Add module-level Map cache; readFileCached() helper; bypass cache in NODE_ENV=development'],
];

// ── Sheet 3: Agent Compatibility Matrix ───────────────────────────────────────
const agents = [
  ['Agent','Model','Commands Load?','Hooks Work?','Agents Work?','MCP Works?','File Write?','Verdict','Key Risk / Note'],
  ['Claude Code (plugin)','Claude 3.5/4',
   'YES — native plugin, 70 commands',
   'YES — 17 hooks across 7 event types',
   'PARTIAL — 2 of 9 documented agents exist (sentry + strike)',
   'YES — 5 MCP servers (3 no-auth)',
   'YES','WORKS — Best implementation',
   'govreposcrape MCP is a single external Cloud Run URL with no SLA'],
  ['Gemini CLI','Gemini 2.0+',
   'YES — 67 TOML command files',
   'PARTIAL — hooks documented but Gemini CLI has no hook event API',
   'NO — only sentry + strike in agents/ dir',
   'PARTIAL — 3 of 5 MCP no-auth; DATA_COMMONS typo now fixed',
   'YES','MOSTLY WORKS',
   'Hooks section in GEMINI.md describes events that do not exist in the platform'],
  ['GitHub Copilot','GPT-4o / Claude',
   'YES — after manual cp ninjarchi-copilot/prompts/* .github/prompts/',
   'NO — Copilot has no hook/event system',
   'PARTIAL — sentry + strike only',
   'NO — Copilot has no MCP support',
   'LIMITED','PARTIAL — content good, no lifecycle automation',
   'No hooks means no secret detection on Copilot path; runCommand tool is security surface'],
  ['Kiro','Claude 3.5/4',
   'YES — 67 .spec.md files',
   'YES — Kiro has native hook API',
   'YES — 3 subagents with file-write capability',
   'N/A','YES','WORKS — Best architectural fit',
   'New platform (Apr 2026); no ninjarchi init --ai kiro; manual file copy to .kiro/'],
  ['Amazon Q','Amazon Nova / Claude',
   'MANUAL — @workspace file references only',
   'NO','NO','NO','LIMITED',
   'DEPRECATED — EOL Apr 2027; removed from docs',
   'New Q Developer signups blocked May 2026; replaced by Kiro'],
  ['Showcase App (React + Express)','Gemini 3.5 Flash',
   'YES — via Express /api/execute',
   'PARTIAL — secret-detection.mjs only (1 of 23 hooks)',
   'NO — LLM Council is a UI mock',
   'NO','NO — browser only; no disk write',
   'DEMO ONLY — not a production agent',
   'No auth; no persistence; system prompt via string concat (Finding #8)'],
];

// ── Sheet 4: Documentation Quality ────────────────────────────────────────────
const docsQ = [
  ['Document','Path','Factually Accurate?','Score','Status','Notes'],
  ['README.md','README.md','YES','9/10','Clean',
   'Which-path fork added; Node v20; Copilot path fixed; Showcase labelled as demo; Amazon Q removed'],
  ['ECOSYSTEM_ARCHITECTURE.md','docs/ECOSYSTEM_ARCHITECTURE.md','YES','9/10','Clean',
   'Accurate to codebase; best internal contributor reference doc'],
  ['CHAT_APP_ARCHITECTURE.md','docs/CHAT_APP_ARCHITECTURE.md','YES','8/10','Clean',
   'Strict mode and hook flow accurate; LLM Council clearly labelled mock'],
  ['USER_JOURNEY.md','docs/USER_JOURNEY.md','YES','8/10','Clean',
   'Step numbering fixed; 6 clean steps; demo script is stakeholder-ready'],
  ['CONTRIBUTING.md','CONTRIBUTING.md','YES','8/10','Clean',
   'Docker-first setup; broken link removed; Node v20 correct'],
  ['SECURITY.md','SECURITY.md','YES','8/10','Clean',
   'Version table now correctly shows 1.x.x supported'],
  ['ROADMAP.md','ROADMAP.md','YES','8/10','Clean',
   'New Section 5 Technical Debt added with 5 items cross-referencing roadmap features'],
  ['aus-user-guide.md','guides/aus-user-guide.md','YES','7/10','Minor gap',
   'DTA 10 criteria now correct; /ninjarchi:dpia command still non-canonical (minor)'],
  ['quick-start-cheat-sheet.md','guides/quick-start-cheat-sheet.md','YES','8/10','Clean',
   'Amazon Q removed; dot notation consistent throughout'],
  ['how-to-use-platforms.md','guides/how-to-use-platforms.md','YES','8/10','Clean',
   'Invented Kiro CLI commands removed; Kiro correctly described as GUI-first'],
  ['platform-troubleshooting.md','guides/platform-troubleshooting.md','YES','8/10','Clean',
   'Amazon Q section removed'],
  ['ninjarchi-gemini/README.md','ninjarchi-gemini/README.md','YES','9/10','Clean',
   'Best per-agent doc; cold-startable; full command table; MCP auth table accurate'],
  ['ninjarchi-claude/README.md','ninjarchi-claude/README.md','YES','8/10','Clean',
   'Plugin system accurate; v2.1.112 requirement documented'],
  ['ninjarchi-kiro/README.md','ninjarchi-kiro/README.md','YES','8/10','Clean',
   'Steering/Powers/Specs/Subagents model correct'],
  ['copilot-instructions.md','ninjarchi-copilot/copilot-instructions.md','YES','9/10','Clean',
   'Install copy command now correct; mkdir -p .github/prompts step explicit'],
  ['agent-sentry.prompt.md','ninjarchi-copilot/agents/agent-sentry.prompt.md','YES','8/10','Clean',
   'Fictional file_changed trigger removed'],
  ['mkdocs.yml','mkdocs.yml','YES','9/10','Clean',
   'repo_url fixed; dead nav entries removed; git-revision plugin removed'],
  ['docs/index.md (MkDocs)','docs/index.md','YES','8/10','Clean',
   'Disambiguation banner added; GitHub links point to shonket1/ninjarchi'],
];

// ── Build workbook ─────────────────────────────────────────────────────────────
const wb = XLSX.utils.book_new();

function appendSheet(wb, data, name, colWidths) {
  const ws = XLSX.utils.aoa_to_sheet(data);
  ws['!cols'] = colWidths.map(w => ({ wch: w }));
  XLSX.utils.book_append_sheet(wb, ws, name);
}

appendSheet(wb, findings,    'Findings Log',          [4,12,80,52,6,10,14,8,32]);
appendSheet(wb, postRelease, 'Post-Release Issues',   [8,60,68,20,10,10,8,52,80]);
appendSheet(wb, agents,      'Agent Compatibility',   [22,16,28,38,36,30,10,28,55]);
appendSheet(wb, docsQ,       'Docs Quality',          [32,42,18,10,12,75]);

XLSX.writeFile(wb, OUT);
console.log('Written:', OUT);
