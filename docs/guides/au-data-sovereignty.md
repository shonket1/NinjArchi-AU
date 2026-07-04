# Data Sovereignty & HCF Assessment

> **Command**: `/ninjarchi.au-data-sovereignty`

Evaluates cloud architectures against the **DTA Hosting Certification Framework (HCF)** and Australian data sovereignty requirements. Focuses on the critical distinction between data physically stored in Australia versus **true sovereignty** — where administrative access and control remain under Australian jurisdiction.

---

## When to Use

- Any project handling OFFICIAL:Sensitive or PROTECTED data in cloud environments
- Before selecting a cloud provider or signing a cloud contract
- When assessing "pseudo-sovereign" arrangements (data onshore, foreign admin access)
- As the dedicated sovereignty deep-dive companion to `/ninjarchi.secure`

---

## Prerequisites

| Artifact | Purpose |
|----------|---------|
| `NRC-{PID}-DATA-*` | Data classification and residency requirements |
| `NRC-{PID}-DIAG-*` | Data flows, storage locations, cross-border transfers |
| `NRC-{PID}-REQ-*` | Platform choices, cloud regions, support arrangements |

---

## What It Produces

Output artifact: `NRC-{PID}-SECD-DoD-v1.0.md`

The assessment covers:

| Area | What Is Evaluated |
|------|------------------|
| **HCF Tiering** | Strategic vs Assured classification based on data sensitivity |
| **True Sovereignty** | Whether admin control remains in Australian jurisdiction |
| **Onshore Residency** | Data at rest/transit within `ap-southeast-2` (Sydney) or `ap-southeast-4` (Melbourne) |
| **Personnel Clearances** | NV1/NV2 requirements for support models |
| **CLOUD Act Exposure** | US CLOUD Act and foreign government access risk assessment |
| **BYOK/EKM** | Customer-managed key requirements for PROTECTED workloads |

Each finding is rated: `BLOCKER | WARNING | INFO`

---

## HCF Tiers (Quick Reference)

| Tier | For | Key Requirement |
|------|-----|----------------|
| **Strategic** | PROTECTED workloads | ASD-certified, AU-sovereign admin, NV1+ support |
| **Assured** | OFFICIAL:Sensitive | Strong sovereignty controls, AU data residency |

---

## Command Sequence

```
/ninjarchi.data-model → /ninjarchi.au-data-sovereignty → /ninjarchi.ism
```

Or use the integrated command which covers sovereignty alongside security:

```
/ninjarchi.secure
```

---

## Related Commands

- `/ninjarchi.secure` — combined HCF sovereignty + Secure by Design audit (recommended starting point)
- `/ninjarchi.ism` — full ISM/IRAP assessment with control mapping
- `/ninjarchi.au-privacy` — Privacy Impact Assessment (APP 8 cross-border complement)
