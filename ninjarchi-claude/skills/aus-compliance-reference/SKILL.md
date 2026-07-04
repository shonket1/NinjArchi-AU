---
name: aus-compliance-reference
description: "This skill should be used when the user asks about ACSC Essential Eight maturity levels, DTA Digital Service Standard criteria, ISM classification levels, IRAP assessment stages, or when they are working on an Essential Eight, IRAP, security, or service assessment artifact."
paths:
  - "**/NRC-*-E8-*.md"
  - "**/NRC-*-SECD-*.md"
  - "**/NRC-*-SVCASS-*.md"
  - "**/NRC-*-IRAP-*.md"
---

# Australian Compliance Reference

Quick-lookup reference for the core Australian Government compliance frameworks used by NinjArchi.
Auto-activates when working on Essential Eight, IRAP, service assessment, or security artifacts.

---

## ACSC Essential Eight — Maturity Levels

| Strategy | ML0 | ML1 | ML2 | ML3 |
|----------|-----|-----|-----|-----|
| **Application Control** | Not implemented | Allowlisting on workstations | Allowlisting on servers + workstations | Allowlisting managed centrally |
| **Patch Applications** | Not implemented | Within 2 weeks (non-critical), 48hrs (critical) | Within 2 weeks, automated scanning | Within 48hrs all, automated patching |
| **Configure Microsoft Office Macro Settings** | Not implemented | Disabled or signed macros only | Centrally managed policy | Antivirus scanning + centrally managed |
| **User Application Hardening** | Not implemented | IE/Flash/ads blocked | Web browser hardened | Browser hardened + logging |
| **Restrict Admin Privileges** | Not implemented | Admin accounts per role, no email/web browsing | Just-in-time admin, privileged access workstations | Privileged access workstations + MFA |
| **Patch Operating Systems** | Not implemented | Within 1 month (non-critical), 48hrs (critical) | Within 2 weeks, automated scanning | Within 48hrs, automated patching |
| **Multi-Factor Authentication** | Not implemented | MFA for remote access + admin accounts | MFA for all users on internet-facing services | MFA phishing-resistant (FIDO2/smartcard) |
| **Regular Backups** | Not implemented | Daily backups, tested annually | Daily backups, tested quarterly, offline copy | Daily backups, tested monthly, immutable copy |

> **Source**: [ACSC Essential Eight Maturity Model](https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model)

---

## DTA Digital Service Standard v2.0 — 10 Criteria

| # | Criterion | Assessment Gate |
|---|-----------|-----------------|
| 1 | Have a clear intent | Alpha |
| 2 | Know your user | Alpha |
| 3 | Leave no one behind | Beta |
| 4 | Connect services | Beta |
| 5 | Build trust in design | Beta |
| 6 | Don’t reinvent the wheel | All |
| 7 | Do no harm | Beta/Live |
| 8 | Innovate with purpose | Beta |
| 9 | Monitor your service | Alpha |
| 10 | Keep it relevant | Beta |

> **Source**: [DTA Digital Service Standard](https://www.dta.gov.au/help-and-advice/digital-service-standard)

---

## ISM Classification Levels

| Classification | Description | Storage | Transmission |
|---------------|-------------|---------|--------------|
| **UNOFFICIAL** | Personal or low-sensitivity | Unclassified systems | Unclassified |
| **OFFICIAL** | General government business | OFFICIAL systems | Protected |
| **OFFICIAL:Sensitive** | Sensitive but not classified | OFFICIAL:Sensitive systems | Encrypted |
| **PROTECTED** | Significant damage if released | PROTECTED systems (HCF Strategic) | IRAP-approved encryption |
| **SECRET** | Serious damage if released | SECRET enclave | Point-to-point encrypted |
| **TOP SECRET** | Exceptionally grave damage | TS enclave | Dedicated circuits |

> HCF Certified Strategic zones: `ap-southeast-2` (Sydney), `ap-southeast-4` (Melbourne)

---

## IRAP Assessment Stages

| Stage | Description | NinjArchi Command |
|-------|-------------|------------------|
| **System Categorisation** | Determine data classification and system type | `/ninjarchi.ism` |
| **Threat Assessment** | Identify applicable threat actors and vectors | `/ninjarchi.risk` |
| **Control Mapping** | Map controls to ISM control families | `/ninjarchi.ism` |
| **Gap Analysis** | Identify missing or partial controls | `/ninjarchi.ism`, `/ninjarchi.secure` |
| **Security Assessment Report** | IRAP assessor documents findings | `/ninjarchi.ism` |
| **Plan of Action** | Remediation roadmap | `/ninjarchi.roadmap` |

---

## ISM Control Families (Key Ones)

| Family | Code | Focus |
|--------|------|-------|
| Guidelines for Cyber Security Roles | GCS | Security role definitions |
| Guidelines for Security Documentation | GSD | Policy and procedure documentation |
| Guidelines for Physical Security | GPS | Physical access controls |
| Guidelines for Personnel Security | GPeS | Staff vetting and clearances |
| Guidelines for ICT Supply Chain | GSC | Vendor and supply chain risk |
| Guidelines for System Hardening | GSH | OS and application hardening |
| Guidelines for Authentication | GA | MFA and credential management |
| Guidelines for Monitoring | GM | SIEM, logging, alerting |
| Guidelines for Cryptography | GC | Encryption standards |
| Guidelines for Networking | GN | Network segmentation |

> **Source**: [Australian ISM](https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/ism)

---

## NinjArchi Integration

- `/ninjarchi.au-essential8` — Full Essential Eight maturity assessment artifact
- `/ninjarchi.ism` — ISM/IRAP assessment preparation artifact
- `/ninjarchi.secure` — Sovereignty, HCF, and Secure by Design audit
- `/ninjarchi.au-dta` — DTA Digital Service Standard 10-point assessment
