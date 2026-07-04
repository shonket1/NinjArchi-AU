# FinOps & Cloud Cost Assessment

**Command:** `/ninjarchi.finops`

NinjArchi generates a **Principal-level FinOps assessment** that combines cloud cost modelling with Australian sovereign cloud economics — including HCF Strategic uplift pricing, All-of-Government (AoG) panel rates, and 3-year TCO across AWS, Azure, and GCP Australian regions.

This is not a spreadsheet template — it reads your architecture artefacts, extracts billed components, and produces a rigorous cost breakdown with unit economics ($ per citizen transaction) and a Carbon Intensity metric aligned to Commonwealth Net Zero targets.

---

## How It Works

Invoke `/ninjarchi.finops` inside Claude Code, Copilot, or Kiro. NinjArchi automatically reads your `NRC-{PID}-SBC-*` and `NRC-{PID}-HLDR-*` artefacts, extracts cloud components, and applies the FinOps Foundation Inform → Optimise → Operate lifecycle framework.

**Output file:** `NRC-{PID}-FINOPS-v1.0.md`

---

## Example: 3-Year TCO Assessment (AWS Sydney)

The following is representative of output from `/ninjarchi.finops` for an IRAP PROTECTED platform in AWS ap-southeast-2.

```markdown
# FinOps Assessment — NRC-2026-042
**FinOps Foundation Framework | Commonwealth Net Zero Aligned**

---

## Executive Summary

| Metric | Value |
|--------|-------|
| Monthly baseline (current state) | AUD $18,240 |
| Monthly optimised (recommended) | AUD $11,860 |
| 3-Year TCO (optimised, inc. HCF uplift) | AUD $426,960 |
| Potential 3-Year Saving | AUD $230,160 (35%) |
| HCF Strategic Premium | ~18% above commercial region pricing |
| Cloud Carbon Intensity | 0.42 kgCO₂e per 1,000 citizen transactions |

---

## Cost Breakdown — Current State

| Component | Service | Monthly (AUD) | HCF Uplift | Notes |
|-----------|---------|--------------|-----------|-------|
| Compute | ECS Fargate (4 tasks, 2 vCPU / 4 GB) | $1,840 | 18% | Over-provisioned — right-size to 1 vCPU |
| Database | RDS PostgreSQL Multi-AZ (db.r6g.large) | $3,120 | 18% | Reserved instance not purchased |
| Storage | S3 Standard (8 TB audit logs) | $1,480 | 18% | Move logs >90 days to S3 Glacier |
| Networking | Data transfer + NAT Gateway | $2,940 | — | Cross-AZ traffic not optimised |
| Security | WAF + GuardDuty + Security Hub | $1,260 | — | Non-negotiable — IRAP mandatory |
| Monitoring | CloudWatch + CloudTrail | $680 | — | Reduce log retention to 13 months (ISM min) |
| **Total** | | **$18,240** | | |

---

## Optimisation Roadmap

| Recommendation | Monthly Saving | Effort | Risk |
|---------------|---------------|--------|------|
| Purchase 1-yr Reserved Instances for RDS | $1,060 | Low | Low |
| Right-size Fargate tasks (1 vCPU) | $920 | Medium | Low — load test first |
| S3 Intelligent-Tiering for audit logs | $740 | Low | Low |
| Eliminate cross-AZ NAT traffic (VPC Endpoints) | $1,280 | Medium | Low |
| Reduce CloudWatch retention to 13 months | $380 | Low | Low |
| **Total Monthly Saving** | **$4,380** | | |

---

## Unit Economics

| Metric | Current | Optimised |
|--------|---------|-----------|
| Cost per citizen transaction | $0.0047 | $0.0031 |
| Cloud Carbon Intensity | 0.42 kgCO₂e / 1K txn | 0.28 kgCO₂e / 1K txn |
| % of contract value spend on HCF uplift | 18% | 18% (unavoidable for PROTECTED) |

---

## BuyICT & Procurement Alignment

- All services procured under **AWS All-of-Government (AoG) panel** — contact DTA for panel rates
- 3-year Reserved Instance term aligns with **DTA maximum 3-year digital contract** requirement
- Data egress costs included — PROTECTED data must not exit ap-southeast-2/ap-southeast-4
```

---

## Ecosystem Linkage

- **`/ninjarchi.sbc`** — SBC 5-Case Model financial case pulls TCO figures from the FinOps assessment
- **`/ninjarchi.aws-research`** / **`/ninjarchi.azure-research`** / **`/ninjarchi.gcp-research`** — Cloud research commands provide region availability and pricing used as inputs
- **`/ninjarchi.au-cpr`** — Procurement compliance assessment references the BuyICT panel mapping
- **`/ninjarchi.au-data-sovereignty`** — HCF uplift calculations depend on the sovereignty tier determination
