# DevSecOps & Supply Chain Strategy

> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.devops`
> **Frameworks**: ASD ISM | Essential 8 | DORA | GitOps

## Document Control

| Field | Value |
|-------|-------|
| **Document ID** | NRC-[PROJECT_ID]-DEVOPS-v[VERSION] |
| **Date** | [DATE] |
| **Target Architecture**| [Aligned with na.hld-review] |
| **SRE Lead** | [Name] |

---

## 1. Executive Summary
[High-level overview of the DevSecOps strategy, bridging DORA velocity with strict ASD ISM software supply chain security.]

## 2. NinjArchi Traceability & Ecosystem Linkage
| Artefact | ID / Link | Conformance Status | Notes |
|----------|-----------|--------------------|-------|
| **HLD / DLD** | [Link to na.hld-review] | [Aligned / Deviates] | [Verify target environment matches pipeline targets] |
| **Data Contract**| [Link] | [Aligned / Deviates] | [Verify database migrations via CI/CD align with ODCS] |
| **Wardley Map**| [Link to na.wardley] | [Aligned / Deviates] | [Platform vs Commodity capability match] |
| **ADR** | [Link to na.adr] | [Aligned / Deviates] | [Decisions supporting GitOps patterns] |

## 3. DORA Metrics & SOCI SLAs Target State
| Metric | Current State | Target State | Measurement Approach | SOCI / Essential 8 SLA Mapping |
|--------|---------------|--------------|----------------------|--------------------------------|
| **Deployment Frequency** | [Frequency] | [Target] | [Tooling] | E8: Patch App/OS within 48hrs |
| **Lead Time for Changes**| [Time] | [Target] | [Tooling] | E8: Rapid rollout of mitigation |
| **MTTR (Recovery)** | [Time] | [Target] | [Tooling] | SOCI: Operational Resilience |
| **Change Failure Rate** | [%] | [Target] | [Tooling] | ISO27001: Change Management |

## 4. Pipeline Architecture (GitOps)

### 4.1 Visual Architecture
```mermaid
graph LR
    A[Code Commit / Signed] --> B(Build & Unit Test)
    B --> C{Security Scans: SAST/SCA}
    C -->|Pass| D[Generate SBOM & Sign Artifact]
    C -->|Fail| E[Reject Build]
    D --> F(Deploy to Staging/QA via ArgoCD)
    F --> G(DAST & Integration Tests)
    G --> H(Approval Gate: Prod Deploy)
```

### 4.2 Pipeline Stages & Tooling (2026 Standard)
| Stage | Tooling Standard | SLA / Execution Time | Break Build Condition |
|-------|------------------|----------------------|-----------------------|
| **Source** | Git / GitHub Enterprise | N/A | Unsigned commit |
| **SCA** | Dependabot / Snyk | < 2 mins | Critical/High CVE |
| **SAST**| Veracode / CodeQL | < 5 mins | OWASP Top 10 violation|
| **SBOM**| Syft (CycloneDX) | < 1 min | Generation failure |
| **Sign**| Cosign / Sigstore | < 1 min | Key rotation failure |
| **CD** | ArgoCD / Flux | < 3 mins | OPA/Kyverno policy deny|

## 5. Security Gates & Supply Chain (ASD ISM)
### 5.1 Shift-Left Security Scans
- **SCA (Dependencies)**: [Tool] - *Breaks build on High/Critical CVEs*
- **SAST (Static Code)**: [Tool] - *Checks for OWASP Top 10 vulnerabilities*
- **DAST (Dynamic Analysis)**: [Tool] - *Automated pen-test against Staging*
- **Secrets Scanning**: [Tool] - *Prevents hardcoded credentials in source control*

### 5.2 Software Supply Chain (SLSA v1.1)
- **Target SLSA Level**: [e.g., Level 3+]
- **Artifact Signing**: [e.g., Cosign + Rekor transparency log] - *Images signed before pushing to registry*
- **SBOM Generation**: [e.g., Syft] - *CycloneDX format generated and stored per release*
- **Reproducible Builds**: [Yes / Partially] - *Build process generates identical hashes*
- **Essential 8 Application Control**: [How the pipeline updates allowed binary hashes]

## 6. Deployment Strategy & Resilience
**Pattern**: [Blue-Green / Canary / Rolling]
**Rationale**: [Why this pattern meets the business MTTR and Risk requirements]
**Rollback Plan**: [Immediate reversion of GitOps manifest state]
**Observability**: [OpenTelemetry integration for golden signals (Latency, Traffic, Errors, Saturation)]
**Chaos Engineering**: [Fault injection gates in staging prior to prod deployment]

## 7. TCO, Team & Sustainability
- **Platform Team Sizing**: [e.g., 2 SREs, 1 SecOps per product domain]
- **Carbon Impact (CI/CD)**: [Estimated kgCO2e per deployment lifecycle]
- **Sovereign CI Runners**: [HCF Certified Strategic Azure / AWS zones only]

---
**Sign-off**:

| Role | Name | Signature | Date |
|------|------|-----------|------|
| SRE Lead | | | |
| CISO / Security Arch| | | |
