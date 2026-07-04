# TGA Software as a Medical Device (SaMD) Assessment

**Command:** `/ninjarchi.au-tga-samd`

NinjArchi generates a Principal-level TGA SaMD governance assessment for health tech architectures, AI diagnostic systems, clinical decision support tools, and digital health platforms. It evaluates against the TGA SaMD Framework, IMDRF risk categorisation, ISO 13485:2016, and Australian cybersecurity requirements.

This command is **fully available** — there is no pilot restriction. It is designed for architects and engineers preparing for TGA submission, not as a substitute for a registered TGA consultant.

---

## How It Works

Invoke `/ninjarchi.au-tga-samd` inside Claude Code, Copilot, or Kiro. NinjArchi reads your architecture diagrams, platform design, data model, and requirements artefacts, then produces a structured assessment with a clear risk classification, ARTG pathway recommendation, and gap register.

**Output file:** `NRC-{PID}-TGA-SAMD-v1.0.md`

---

## SaMD Risk Classification Framework

NinjArchi maps your system to the IMDRF / TGA risk classes based on the intended purpose and level of clinical autonomy.

| Class | Risk Level | Intended Purpose Examples | ARTG Pathway |
|-------|-----------|--------------------------|-------------|
| **Class I** | Low | Administrative / workflow tools; no clinical decision-making | Self-assessment; ARTG notification |
| **Class IIa** | Low–Medium | Clinical calculators; informational support (clinician makes final call) | Conformity assessment (self-declared) |
| **Class IIb** | Medium–High | AI that diagnoses or recommends treatment for serious conditions | Third-party conformity assessment |
| **Class III** | High | Autonomous clinical decision-making for life-threatening conditions | Pre-market approval; full TGA review |

---

## Example: AI Clinical Decision Support Assessment

The following illustrates representative output from `/ninjarchi.au-tga-samd` for a Class IIa AI-assisted radiology platform.

```markdown
# TGA SaMD Assessment — NRC-2026-042
**TGA SaMD Framework | ISO 13485:2016 | IMDRF N10 Aligned**

---

## Classification Determination

**Assessed Class: IIa — Moderate Risk**

**Rationale:**
- Intended purpose: Assists radiologists in identifying potential anomalies in chest X-rays
- Clinical decision: Final diagnosis remains with the treating clinician (human-in-the-loop)
- Patient population: Adults, non-life-threatening screening context
- Level of autonomy: AI provides a ranked list of findings; clinician confirms or overrides

**ARTG Pathway:** Conformity assessment against Essential Principles (self-declared for Class IIa)

---

## Essential Principles Compliance Matrix

| Essential Principle | Status | Gap | Action |
|--------------------|--------|-----|--------|
| EP3 — Clinical performance | ⚠️ Partial | Clinical validation dataset <1,000 images; diversity not demonstrated | Expand validation to 5,000+ images across 3 demographic cohorts |
| EP4 — Design and construction | ✅ Met | ISO 13485 QMS in place | — |
| EP13 — Cybersecurity | ⚠️ Partial | IRAP assessment not commenced | Engage registered IRAP assessor; target OFFICIAL:Sensitive baseline |
| EP14 — Post-market surveillance | ❌ Not demonstrated | No PMCF plan or algorithmic drift monitoring | Design PMS plan; implement model performance dashboard |

---

## Cybersecurity & Data Sovereignty Profile

| Requirement | Assessment |
|-------------|-----------|
| Patient data hosting | AWS ap-southeast-2 ✅ — onshore, IRAP PROTECTED capable |
| PHI encryption at rest | AES-256 (RDS + S3) ✅ |
| PHI encryption in transit | TLS 1.3 ✅ |
| Access to PHI | MFA enforced; NV1 cleared staff for PROTECTED ⚠️ — verify support model |
| NDB breach response | NDB plan documented ✅; 30-day notification test overdue ⚠️ |
| AI Ethics (OAIC ADM) | Explainability mechanism not yet implemented ❌ |

---

## Gap Register & Remediation Roadmap

| Priority | Gap | Regulatory Risk | Recommended Action | Timeline |
|----------|-----|----------------|-------------------|----------|
| HIGH | No PMCF plan | EP14 non-compliance; ARTG suspension risk | Design PMCF protocol; appoint clinical safety officer | M+2 |
| HIGH | AI explainability absent | OAIC ADM transparency obligations (proposed Dec 2026) | Implement SHAP/LIME explanation API; link to UI | M+4 |
| MEDIUM | IRAP assessment not commenced | Cannot claim IRAP alignment in TGA cybersecurity evidence | Engage IRAP assessor; target OFFICIAL:Sensitive | M+3 |
| MEDIUM | Validation dataset diversity | EP3 clinical performance risk | Expand dataset with HREC-approved study | M+6 |
```

---

## Ecosystem Linkage

- **`/ninjarchi.au-ai-ethics`** — AI Ethics Principles assessment (OAIC ADM transparency, bias, explainability) feeds the TGA cybersecurity and EP3 evidence
- **`/ninjarchi.au-pia`** — Privacy Impact Assessment for PHI handling, APP 3/6/8/11 compliance, NDB risk
- **`/ninjarchi.au-irap`** — ISM/IRAP readiness report provides the cybersecurity evidence pack for TGA EP13
- **`/ninjarchi.au-data-sovereignty`** — Confirms hosting sovereignty for PHI (required for ARTG submission)
- **`/ninjarchi.risk`** — Clinical safety risks and cybersecurity risks consolidated into the project risk register
