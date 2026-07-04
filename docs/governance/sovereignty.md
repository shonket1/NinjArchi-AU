# Data Sovereignty

NinjArchi was designed from the ground up for Australian data sovereignty. Understanding how it works — and where data actually flows — is important for organisations operating under IRAP, PSPF, or APRA requirements.

---

## How NinjArchi handles your data

NinjArchi is a collection of **prompt files and templates** that run inside your existing AI IDE (Claude Code, GitHub Copilot, Amazon Q, Kiro) or the local showcase app. There is no NinjArchi cloud service, no central server, and no telemetry.

| Integration | Where processing happens | Data destination |
|-------------|------------------------|-----------------|
| Claude Code | Anthropic's Claude API (your account) | Subject to your Anthropic data processing agreement |
| GitHub Copilot | Microsoft's Copilot API (your account) | Subject to your GitHub/Microsoft DPA |
| Amazon Q | AWS Bedrock (your account) | Subject to your AWS DPA; ap-southeast-2 available |
| Kiro | Your configured Kiro backend | Stays within your Kiro environment |
| Gemini CLI / Showcase App | Google Gemini API (your account) | Subject to your Google Cloud DPA |

**The key principle:** NinjArchi adds no additional data routing. Your data goes exactly where it would go if you typed a prompt directly into the LLM. NinjArchi's contribution is the prompt engineering — not a data pipeline.

---

## What "sovereignty" means in the Australian context

When assessing a cloud architecture for Australian Government use, NinjArchi applies the **DTA Hosting Certification Framework (HCF)** definition of sovereignty — which distinguishes between:

- **Data residency** — data physically stored on Australian soil
- **True sovereignty** — data stored in Australia AND administrative access/support remain under Australian jurisdiction (no foreign government access under instruments like the US CLOUD Act)

The `/ninjarchi.au-data-sovereignty` command performs this assessment on your architecture. It evaluates HCF Strategic vs Assured tier eligibility, CLOUD Act risk, personnel clearance requirements, and pseudo-sovereign arrangements.

---

## Recommended configurations for sensitive workloads

| Classification | Recommended LLM | Notes |
|---------------|----------------|-------|
| UNOFFICIAL / OFFICIAL | Any configured IDE LLM | Standard DPA protections apply |
| OFFICIAL: Sensitive | Amazon Q on AWS Bedrock ap-southeast-2, or Claude Code with Anthropic's AU enterprise DPA | Verify data residency commitments |
| PROTECTED | Consult your IRAP assessor | Must be assessed case by case; current IRAP-assessed LLM options are limited |

> **Important:** NinjArchi itself does not hold an IRAP assessment. Using NinjArchi to *generate* IRAP evidence artefacts is not the same as the LLM service holding an IRAP assessment. Your information security team must assess the appropriateness of the LLM provider for your classification level.

---

## The `/ninjarchi.au-data-sovereignty` command

For Australian Government and regulated industry workloads, this command produces a formal Data Sovereignty Assessment artefact (`NRC-{PID}-SOV-v1.0.md`) that evaluates:

- **HCF tier determination** — Strategic or Assured
- **True sovereignty vs pseudo-sovereignty** analysis
- **CLOUD Act and extraterritorial risk** assessment
- **Personnel clearance and support model** requirements (NV1/NV2)
- **ap-southeast-2 / ap-southeast-4** region availability for your proposed services

→ [Command guide: au-data-sovereignty](../guides/au-data-sovereignty.md)

---

## Related commands

- `/ninjarchi.au-irap` — ISM control mapping and IRAP readiness
- `/ninjarchi.au-essential8` — Essential Eight assessment
- `/ninjarchi.aws-research` / `/ninjarchi.azure-research` / `/ninjarchi.gcp-research` — region availability, IRAP status, and HCF compliance per cloud provider
