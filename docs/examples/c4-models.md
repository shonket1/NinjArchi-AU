# C4 Model & Architecture Diagrams

**Commands:** `/ninjarchi.diagram` · `/ninjarchi.dfd` · `/ninjarchi.hld-review`

NinjArchi generates C4 architecture diagrams, data flow diagrams, and deployment views as **Mermaid markdown** embedded directly in your NRC artefact files. Diagrams render natively in GitHub, Claude Code, Copilot, and any Mermaid-compatible viewer — no external tool required.

---

## How It Works

Invoke `/ninjarchi.diagram` (for C4 Context, Container, Component, Deployment views) or `/ninjarchi.dfd` (for data flow diagrams). NinjArchi reads your project's requirements, HLD artefacts, and platform design files, then generates Mermaid diagram code with Australian sovereignty and security annotations baked in.

**Output file:** `NRC-{PID}-DIAG-{SEQ}-v1.0.md`

---

## Example: C4 Context Diagram (Health Tech Platform)

The following is representative of the Mermaid output from `/ninjarchi.diagram` for an Australian Government health platform.

````markdown
## C4 Context Diagram — Health Tech Platform

```mermaid
C4Context
    title Health Tech Platform — System Context (IRAP PROTECTED)

    Person(clinician, "Clinician / Patient", "Uses mobile app for clinical workflows")
    Person(admin, "Agency Administrator", "Manages platform configuration and access")

    System(platform, "Health Tech Platform", "Clinical decision support and patient management. Hosted in AWS ap-southeast-2 (IRAP PROTECTED).")

    System_Ext(mygovid, "myGovID / AGDIS", "Australian Government Digital ID System — IP3 identity proofing")
    System_Ext(tga, "TGA / ARTG", "Therapeutic Goods Administration — SaMD registration and post-market surveillance")
    System_Ext(oaic, "OAIC / NDB Portal", "Notifiable Data Breach reporting")
    System_Ext(irap, "Registered IRAP Assessor", "Independent security assessment for ATO")

    Rel(clinician, platform, "Uses", "HTTPS / myGovID SSO")
    Rel(admin, platform, "Manages", "HTTPS / Privileged Access")
    Rel(platform, mygovid, "Identity verification", "AGDIS API / FAPI 1.0")
    Rel(platform, tga, "Post-market reporting", "TGA API")
    Rel(platform, oaic, "NDB breach notification", "HTTPS")
    Rel(platform, irap, "Provides evidence pack", "Secure document exchange")

    UpdateRelStyle(platform, irap, $lineColor="orange", $textColor="orange")
```
````

---

## Example: C4 Container Diagram

````markdown
```mermaid
C4Container
    title Health Tech Platform — Container Diagram

    Person(user, "Clinician", "Mobile or web access")

    Container_Boundary(sovereign, "AWS ap-southeast-2 — HCF Strategic Tier") {
        Container(app, "Mobile / Web App", "React Native / React", "Patient and clinician interface")
        Container(api, "API Gateway + Lambda", "Node.js", "Business logic, auth, routing")
        Container(db, "Clinical Database", "PostgreSQL on RDS (encrypted)", "PHI and audit data — ap-southeast-2 only")
        Container(cache, "Session Cache", "ElastiCache Redis", "Session tokens — 15-min TTL")
        Container(audit, "Audit Log Store", "CloudWatch + S3", "Immutable audit trail for IRAP evidence")
    }

    System_Ext(mygovid, "myGovID / AGDIS", "Identity")
    System_Ext(hiit, "HI Service / NASH PKI", "Healthcare identifiers")

    Rel(user, app, "Uses", "HTTPS")
    Rel(app, api, "Calls", "HTTPS + JWT (FAPI 1.0)")
    Rel(api, db, "Reads/writes PHI", "TLS 1.3 / AES-256")
    Rel(api, cache, "Session", "TLS")
    Rel(api, audit, "All actions logged", "CloudWatch agent")
    Rel(api, mygovid, "Identity verification", "AGDIS API")
    Rel(api, hiit, "IHI lookup", "HI Service API / NASH PKI")
```
````

---

## Sovereignty & Compliance Annotations

NinjArchi automatically tags diagram elements with their compliance posture when generating for Australian regulated environments:

| Element Type | What NinjArchi Annotates |
|-------------|--------------------------|
| Data stores | Classification label (OFFICIAL / OFFICIAL:Sensitive / PROTECTED) |
| External connections | Cross-border risk flag if endpoint leaves AU jurisdiction |
| Identity services | TDIF/Digital ID Act accreditation level |
| Cloud regions | HCF tier (Strategic / Assured) and IRAP assessment status |

---

## Ecosystem Linkage

- **`/ninjarchi.hld-review`** — HLD Review reads the DIAG artefacts and produces an ARB verdict (Approved / Approved with Conditions / Rejected)
- **`/ninjarchi.dfd`** — Dedicated Data Flow Diagram command for privacy and threat modelling purposes
- **`/ninjarchi.au-data-sovereignty`** — References DIAG artefacts to assess cross-border data flow risks
- **`/ninjarchi.au-irap`** — Uses DIAG artefacts as primary evidence for ISM control mapping
