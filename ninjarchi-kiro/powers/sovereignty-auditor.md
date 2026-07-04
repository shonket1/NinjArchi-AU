# Power: Sovereignty Auditor

**Invoke when**: You want to check an architecture description, diagram, or artifact for
Australian data sovereignty compliance issues.

---

## What This Power Does

Scans the provided content for sovereignty violations and outputs a finding list
with severity ratings: `BLOCKER | WARNING | INFO`

---

## Audit Checklist

### Data Residency
- Identify all data stores, databases, caches, and backups mentioned
- For each: confirm physical region is stated and is HCF-compliant
- **HCF Certified Strategic regions**: `ap-southeast-2` (Sydney), `ap-southeast-4` (Melbourne)
- **BLOCKER**: Any PROTECTED data in non-HCF region
- **WARNING**: OFFICIAL:Sensitive data without stated region
- **INFO**: Region stated but not HCF Strategic (e.g., Singapore, US)

### Offshore Processing
- Identify any mentions of: US-East, EU, Singapore, Asia-Pacific (non-AU) regions
- Identify any third-party SaaS processing personal or sensitive data
- **BLOCKER**: PROTECTED data processed offshore
- **WARNING**: OFFICIAL:Sensitive data processed offshore without documented exemption
- **INFO**: Analytics or telemetry sent offshore

### Sovereign Jurisdiction vs Data Residency
- These are different concepts — both must be addressed separately
- Jurisdiction: Where is the entity legally obligated to comply?
- Residency: Where does the data physically sit?
- **WARNING**: If document conflates these two concepts

### Encryption & Key Management
- **BLOCKER**: PROTECTED data without customer-managed keys (BYOK/EKM)
- **WARNING**: Encryption at rest not specified for OFFICIAL:Sensitive data
- **INFO**: Key management provider not named

### Third-Party & Cloud Provider Risk
- Identify all named cloud providers and SaaS tools
- Check if they are on the [ASD Certified Cloud Services List](https://www.cyber.gov.au/resources-business-and-government/assessments-and-certifications/certified-cloud-services)
- **BLOCKER**: Non-certified provider for PROTECTED workloads
- **WARNING**: Non-certified provider for OFFICIAL:Sensitive workloads

---

## Output Format

```
Sovereignty Audit — {Artifact/Description Title}
=================================================
Data Residency:        {findings}
Offshore Processing:   {findings}
Jurisdiction:          {findings}
Encryption/Keys:       {findings}
Cloud Providers:       {findings}

Blockers: {count}  |  Warnings: {count}  |  Info: {count}

BLOCKER findings (must fix before proceeding):
  1. {finding} — {recommendation}

WARNING findings (should fix):
  1. {finding} — {recommendation}
```
