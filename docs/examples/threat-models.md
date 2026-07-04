# Threat Modelling & Gap Analysis

**Commands:** `/ninjarchi.dfd` · `/ninjarchi.au-irap` · `/ninjarchi.au-essential8`

NinjArchi generates STRIDE-based threat models embedded in Data Flow Diagrams, then cross-references findings with ACSC Essential Eight controls and ISM requirements to produce a prioritised gap register — all as Markdown artefacts your team can track in git.

---

## How It Works

1. **`/ninjarchi.dfd`** — Generates a Data Flow Diagram (DFD) with STRIDE threat annotations for each data flow. Output: `NRC-{PID}-DFD-{SEQ}-v1.0.md`
2. **`/ninjarchi.au-essential8`** — Audits the architecture against ACSC Essential Eight Maturity Model (Levels 0–3). Output: `NRC-{PID}-E8-v1.0.md`
3. **`/ninjarchi.au-irap`** — Full ISM readiness assessment with control mapping, gap register, and POA&M. Output: `NRC-{PID}-IRAP-v1.0.md`

Each command reads prior artefacts automatically — the DFD informs the IRAP assessment, which informs the risk register.

---

## Example: STRIDE Threat Model (DFD Excerpt)

The following is representative of the threat annotation output from `/ninjarchi.dfd`.

````markdown
## Data Flow: Clinician Authentication

```mermaid
sequenceDiagram
    participant U as Clinician (Browser)
    participant AG as API Gateway
    participant IDP as myGovID (AGDIS)
    participant APP as Application Server
    participant DB as Clinical DB (RDS)

    U->>AG: POST /auth/login (HTTPS)
    AG->>IDP: FAPI 1.0 PAR Request (mTLS)
    IDP-->>AG: Authorisation code
    AG->>APP: Exchange code for tokens
    APP->>DB: Log authentication event
    APP-->>U: JWT (15-min expiry)
```

### STRIDE Analysis — Authentication Flow

| Flow | Threat | Rating | ISM Control | Mitigation |
|------|--------|--------|-------------|-----------|
| Browser → API Gateway | **S**poofing — credential stuffing | MEDIUM | ISM-1173 | MFA enforced via myGovID IP3; rate limiting on auth endpoint |
| API Gateway → myGovID | **T**ampering — JARM replay | LOW | ISM-1559 | FAPI 1.0 Advanced with PAR + PKCE; nonce required |
| API Gateway → myGovID | **R**epudiation — auth event not logged | MEDIUM | ISM-0580 | CloudTrail + CloudWatch immutable logging enabled |
| JWT → Application | **I**nformation Disclosure — token leakage | HIGH | ISM-1382 | JWT signed RS256; 15-min TTL; stored in httpOnly secure cookie |
| Application → DB | **E**levation of Privilege — SQL injection | MEDIUM | ISM-1231 | Parameterised queries; RDS IAM auth; least privilege role |
````

---

## Example: Essential Eight Gap Register Excerpt

The following is representative of output from `/ninjarchi.au-essential8`.

```markdown
## Essential Eight Assessment — NRC-2026-042

**Overall Maturity Target:** Level 2  
**Current Assessed Level:** Level 1 (3 strategies below target)

| Strategy | Target | Current | Gap | Priority |
|----------|--------|---------|-----|----------|
| Application Control | ML2 | ML1 | ❌ | HIGH — no application allowlisting on workstations |
| Patch Applications | ML2 | ML2 | ✅ | — |
| Configure Microsoft Office Macros | ML2 | ML0 | ❌ | HIGH — macros unrestricted |
| User Application Hardening | ML2 | ML1 | ⚠️ | MEDIUM — browser hardening incomplete |
| Restrict Admin Privileges | ML2 | ML2 | ✅ | — |
| Patch Operating Systems | ML2 | ML2 | ✅ | — |
| Multi-Factor Authentication | ML2 | ML2 | ✅ | — |
| Regular Backups | ML2 | ML1 | ⚠️ | MEDIUM — backup restoration not tested this quarter |

### Remediation Roadmap

| Priority | Action | Effort | Timeline |
|----------|--------|--------|----------|
| HIGH | Deploy application allowlisting (Windows Defender Application Control) | 3 sprints | M+6 |
| HIGH | Block all macro execution via GPO; enable only digitally signed macros | 1 sprint | M+2 |
| MEDIUM | Complete browser hardening checklist (Chrome Enterprise policy) | 1 sprint | M+3 |
| MEDIUM | Complete quarterly backup restoration test and document results | 2 days | M+1 |
```

---

## Ecosystem Linkage

- **`/ninjarchi.risk`** — High-severity threat findings are automatically elevated to the risk register as RISK items
- **`/ninjarchi.au-irap`** — DFD artefacts are the primary evidence source for ISM control mapping in the IRAP assessment
- **`/ninjarchi.hld-review`** — The HLD review ARB verdict references Essential Eight compliance status
- **`/ninjarchi.devops`** — DevOps pipeline command adds SAST/DAST and dependency scanning gates aligned to the gap findings
