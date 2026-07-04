# HealthTech & TGA SaMD — Kiro Steering File

> Copy this file to `.kiro/steering/` for projects involving:
> - Software as a Medical Device (SaMD) regulated by the TGA
> - My Health Record (ADHA) integrations
> - FHIR-based health data platforms
> - Clinical decision support systems
> Use alongside `ninjarchi-core.md`.

---

## Regulatory Scope

- **TGA SaMD**: Therapeutic Goods Administration — Software as a Medical Device
- **ISO 13485:2016**: Quality Management Systems for medical devices
- **IEC 62304**: Medical device software lifecycle
- **My Health Record Act 2012**: ADHA My Health Record obligations
- **Privacy Act 1988** (Health Records): APPs + Health Records Act
- **FHIR AU**: HL7 FHIR Australian base profiles
- **ISM**: For any health data classified OFFICIAL:Sensitive or higher

---

## TGA SaMD Classification

| Class | Risk Level | Examples | Pre-market pathway |
|-------|-----------|---------|-------------------|
| **Class I** | Low | Administrative apps, wellness tools | Self-assessment |
| **Class IIa** | Medium-low | Diagnostic aids (non-critical) | Conformity assessment |
| **Class IIb** | Medium-high | Clinical decision support (life-impacting) | Conformity + audit |
| **Class III** | High | Implantable device software, life-sustaining | Full pre-market submission |

> **Key rule**: If the software influences a clinical decision that could harm a patient, it is likely Class IIa or higher.

---

## Mandatory Rules for This Project

- **ISO 13485 QMS** must be established before any SaMD submission to TGA.
- **IEC 62304 software lifecycle** documentation must be produced for Class IIa+.
- All health records data (My Health Record, clinical records) must remain in **Australian jurisdiction**.
- **FHIR AU base profiles** must be used for any FHIR implementations.
- **Privacy Impact Assessment (PIA)** is mandatory for any health data processing.
- **Clinical validation** evidence must be maintained in the project artifacts.
- AI/ML clinical decision support must comply with the **Australian AI Assurance Framework (AIAF)**.

---

## Key Health Data Constraints

| Data Type | Classification | Storage | Transmission |
|-----------|---------------|---------|--------------|
| My Health Record data | OFFICIAL:Sensitive | AU sovereign only | Encrypted (TLS 1.3+) |
| Clinical records | OFFICIAL:Sensitive | AU sovereign only | Encrypted |
| De-identified health data | OFFICIAL | AU preferred | Encrypted |
| Genomic data | PROTECTED | AU sovereign only | Encrypted |

---

## NinjArchi Commands — HealthTech Context

| Priority | Command | Purpose |
|----------|---------|---------|
| **1** | `/ninjarchi.au-tga-samd` | TGA SaMD classification and compliance pathway |
| **2** | `/ninjarchi.au-privacy` | Privacy Act / Health Records Act PIA |
| **3** | `/ninjarchi.data-model` | FHIR AU-aligned data architecture |
| **4** | `/ninjarchi.secure` | HCF sovereignty and data residency audit |
| **5** | `/ninjarchi.au-ai-ethics` | AIAF assessment for clinical AI/ML |
| **6** | `/ninjarchi.risk` | Clinical risk register (ISO 14971 aligned) |
| **7** | `/ninjarchi.traceability` | Trace requirements to clinical validation evidence |
