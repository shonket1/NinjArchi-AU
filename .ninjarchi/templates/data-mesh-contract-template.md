# Federated Data Product Contract

> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.data-mesh-contract`
> **Frameworks**: ODCS | AU Data Quality Framework | APPs | Data Mesh

## Document Control

| Field | Value |
|-------|-------|
| **Contract ID** | NRC-[PROJECT_ID]-DATA-CONTRACT-v[VERSION] |
| **Date** | [DATE] |
| **Data Product**| [Data Product Name] |
| **Domain Owner** | [Business Domain Owner] |
| **Data Steward** | [Data Steward Name] |
| **Data Custodian**| [Technical Custodian Name] |

---

## 1. Executive Summary
[Provide a concise 3-4 sentence summary of the data product, its core value proposition to the enterprise, and the target consumer domains.]

## 2. NinjArchi Traceability & Ecosystem Linkage
| Artefact | ID / Link | Conformance Status | Notes |
|----------|-----------|--------------------|-------|
| **Data Model** | [Link to na.data-model] | [Aligned / Deviates] | [Verify schema matches Enterprise model] |
| **HLD / DLD** | [Link to na.hld-review] | [Aligned / Deviates] | [Technical implementation of this mesh node] |
| **ADR** | [Link to na.adr] | [Aligned / Deviates] | [Decisions supporting this product] |
| **Wardley Map**| [Link to na.wardley] | [Aligned / Deviates] | [Commodity vs Custom data capability match] |
| **SBC** | [Link to na.sbc] | [Aligned / Deviates] | [TCO and business benefits mapping] |

## 3. Terms of Service & Data Quality SLAs
*Aligned with AU Government Data Quality Framework*

| Dimension | Metric | Commitment SLA | Monitoring Mechanism |
|-----------|--------|----------------|----------------------|
| **Timeliness** | Data Freshness | [e.g., Updated Daily by 02:00 AEST] | Automated pipeline alerts |
| **Reliability** | Uptime / Availability | [e.g., 99.9% API uptime] | Synthetic monitoring |
| **Completeness**| Null Tolerance | [e.g., <0.1% nulls in critical fields] | Pre-publish data quality checks |
| **Validity** | Schema Conformance | [e.g., 100% adherence to ODCS] | Schema registry validation |

## 4. Schema Definition & ODCS Integration

### 4.1 Logical Schema (Human Readable)
| Column Name | Data Type | Classification | PII Flag | ADM Input | Description & Business Rules |
|-------------|-----------|----------------|----------|-----------|------------------------------|
| [Col 1] | [Type] | [OFFICIAL] | [No] | [No] | [Desc] |
| [Col 2] | [Type] | [OFFICIAL:Sensitive] | [Yes] | [YES] | [Desc] |

### 4.2 Machine-Readable Contract (ODCS YAML)
```yaml
# Open Data Contract Standard (ODCS) Format
apiVersion: 2.1.0
kind: DataContract
metadata:
  name: [Data Product Name]
  version: [1.0.0]
  owner: [Domain Owner]
dataset:
  - table: [table_name]
    schema:
      - column: [Col 1]
        type: [Type]
        tags: ["classification:OFFICIAL"]
      - column: [Col 2]
        type: [Type]
        tags: ["classification:OFFICIAL:Sensitive", "pii:true", "adm:true"]
servicelevels:
  availability: [99.9%]
  freshness: [e.g., "0 2 * * *"]
```

## 5. Access Policies & Sovereignty
### 5.1 Authentication & Authorization
- **AuthN Method**: [e.g., OAuth2 Machine-to-Machine Token, AWS IAM]
- **AuthZ Model**: [Role-Based Access Control / Attribute-Based Access Control]
- **Approval Workflow**: [Who approves consumer access requests?]

### 5.2 Privacy (APPs), Masking & ADM Transparency
- **Automated Decision-Making (ADM)**: [YES / NO] - If YES, explainability mechanism provided via `[/api/adm-explain]`. Subject to APP 1 disclosure.
- **Permitted Use Cases (APP 6)**: [What are consumers legally allowed to do with this data? e.g., "Operational reporting only. No secondary AI training permitted."]
- **Data Subject Rights**: Automated fulfillment of Access/Erasure via `[/api/dsar]`.
- **Data Masking Rules**: [e.g., "PII columns are hashed/masked for all consumers except Domain X via dynamic view"]

### 5.3 Data Sovereignty & IRAP Compliance
- **Data Residency**: [e.g., AWS ap-southeast-2 (Sydney)]
- **Sovereignty**: [Subject strictly to Australian jurisdiction. No foreign legal access.]
- **Hosting Certification**: [HCF Certified Strategic / Commercial]
- **IRAP Status**: [Aligned with 2026 Cloud Consumer Responsibilities Matrix]

## 6. Versioning, Lineage & Deprecation
- **Product Version**: [v1.0.0]
- **Deprecation Policy**: [e.g., 6 months notice prior to major version deprecation]
- **Data Lineage (OpenLineage)**: [URI to OpenLineage catalog / Apache Atlas]
- **GenAI / ML Provenance**: [If applicable: Link to training data manifest and bias/fairness metrics]

---
**Contract Sign-off**:

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Domain Data Owner | | | |
| Data Mesh Architect| | | |
