# Data Platform Path Modifier

## When This Modifier Applies

This is not a standalone path. Apply these additions to whichever base path matches the project sector (standard, Australian Government, or Defence).

- Data platform or data lake/lakehouse projects
- Data mesh architecture implementations
- Analytics or business intelligence platforms
- Data marketplace or data sharing initiatives
- Projects with significant data integration requirements
- Open data publishing platforms

## Additional Commands

### Design and Analysis Phase

Add or promote these commands in the base path's Design and Analysis phase:

| Command | Rationale | Insert After |
|---------|-----------|-------------|
| `/ninjarchi.datascout` | Discover external data sources: APIs, datasets, open data portals, commercial providers | Before data-model |
| `/ninjarchi.data-model` | Comprehensive data architecture with entity relationships, schemas, governance | After datascout (promote to mandatory if not already) |
| `/ninjarchi.au-privacy` | Privacy Impact Assessment — mandatory if processing personal data | After data-model |
| `/ninjarchi.data-mesh-contract` | Federated data product contracts for mesh architectures | After data-model |
| `/ninjarchi.platform-design` | Multi-sided platform strategy using Platform Design Toolkit (PDT) | After requirements, before data-model |

### Cloud-Specific Research

If the data platform targets a specific cloud provider, add the relevant research command:

| Command | When to Use | Rationale |
|---------|-------------|-----------|
| `/ninjarchi.aws-research` | AWS-hosted data platform | S3, Glue, Athena, Redshift, Lake Formation research via AWS Knowledge MCP |
| `/ninjarchi.azure-research` | Azure-hosted data platform | ADLS, Synapse, Fabric, Purview research via Microsoft Learn MCP |
| `/ninjarchi.gcp-research` | GCP-hosted data platform | BigQuery, Dataflow, Dataplex research via Google Developer MCP |

Insert cloud research commands after `/ninjarchi.research` in the Design and Analysis phase. These require their respective MCP servers to be connected.

## Australian Government Data Considerations

For Australian Government data projects, these additional factors apply:

- **Digital Service Standard criterion 6**: Don't reinvent the wheel — `/ninjarchi.datascout` prioritises AU Gov open data sources
- **Privacy Act 1988 (APPs)**: PIA mandatory for personal data processing (`/ninjarchi.au-privacy`)
- **Open Standards**: Use open data formats where possible
- **Cross-government sharing**: Consider API standards and data sharing agreements

## Key Considerations

- **Data governance**: Establish ownership, quality standards, and access controls early (requirements phase)
- **Data lineage**: Use `/ninjarchi.traceability` to map data requirements (DR-xxx) through to implementation
- **Schema evolution**: Document versioning strategy in ADRs
- **Data quality**: Define quality metrics and monitoring in `/ninjarchi.operationalize`
- **Data contracts**: Use `/ninjarchi.data-mesh-contract` for producer-consumer agreements in mesh architectures

## Recommended Sequence for Data-Heavy Projects

When data is the primary focus, reorder the Design and Analysis phase:

1. `/ninjarchi.datascout` — discover what data is available
2. `/ninjarchi.platform-design` — design the platform ecosystem
3. `/ninjarchi.data-model` — model the data architecture
4. `/ninjarchi.data-mesh-contract` — define data product contracts
5. `/ninjarchi.au-privacy` — assess data protection impact
6. `/ninjarchi.research` — research technology options for the data platform
7. Cloud research (`aws-research`, `azure-research`, or `gcp-research`)
8. `/ninjarchi.wardley` — map data component evolution

## Duration Impact

Data platform focus typically adds:

- **1–2 weeks** for datascout and data source evaluation
- **2–3 weeks** for comprehensive data modelling
- **1–2 weeks** for data mesh contracts (if applicable)
- **1 week** for PIA (if personal data)
- **1–2 weeks** for platform design (if multi-sided platform)
