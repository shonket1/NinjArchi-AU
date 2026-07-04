# Australian Defence Secure by Design Playbook

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.ism` (adapted for Australian Defence) generates a Department of Defence Secure by Design assessment aligning with the [Defence Security Principles Framework (DSPF)](https://www.defence.gov.au/security/principles-framework).

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Requirements (`NRC-<id>-REQ-v1.0.md`) | Security requirements and classification (OFFICIAL, PROTECTED, SECRET) |
| Architecture diagrams | System boundaries and data flows |
| Risk register | Security risks identified against DSPF principles |
| Data model | Data classification and handling (PII, Sovereign Cloud) |

---

## Command

```bash
/ninjarchi.ism Create Defence Secure by Design assessment for <system>
```

Output: `projects/<id>/NRC-<id>-SECD-DEF-v1.0.md`

---

## Assessment Structure

| Section | Contents |
|---------|----------|
| System Overview | Name, purpose, classification (OFFICIAL to SECRET) |
| DSPF Principles Assessment | Compliance against Defence Security Principles |
| Continuous Assurance | Ongoing assessment of security maturity |
| Security Classification | Handling requirements for Australian Defence data |
| Threat Assessment | Threat actors, attack vectors (ASD Cyber Threat Report context) |
| Security Controls | Technical (ISM), procedural (DSPF), and physical controls |
| Certification & Accreditation | Path to Authority to Operate (ATO) |
| Risk Acceptance | Residual risks requiring SSE / CISO acceptance |

---

## Australian Defence Secure by Design Principles

| # | Principle | Focus Area |
|---|-----------|------------|
| 1 | Understand the Context | Threat environment and Defence mission context |
| 2 | Layered Defence | Defense in depth, ASD Essential Eight maturity |
| 3 | Resilient by Design | Redundancy, failover, and availability |
| 4 | Visibility and Detection | ASD-compliant logging, monitoring, and alerting |
| 5 | Minimal Impact | Damage containment and segmentation |
| 6 | Secure Lifecycle | Continuous security across SDLC and ops |
| 7 | Verifiable Assurance | Evidence-based compliance with ISM and DSPF |

---

## Security Classifications (Australian Defence)

| Classification | Handling | Examples |
|----------------|----------|----------|
| OFFICIAL | Standard business | Administrative data |
| OFFICIAL-SENSITIVE | Enhanced controls | Personnel files, non-classified commercial |
| PROTECTED | ASD/ISM controls | Sensitive Defence operations |
| SECRET | High-assurance controls | Classified intelligence, mission systems |
| TOP SECRET | Maximum assurance | Highly sensitive compartmentalized data |

---

## One-Page Workflow

| Phase | Key Activities | NinjArchi Commands |
|-------|----------------|-----------------|
| Discovery | Define requirements and classification | `/ninjarchi.requirements`, `/ninjarchi.data-model` |
| Risk | Identify security risks and threats | `/ninjarchi.risk` |
| Assessment | Create Defence SbD assessment | `/ninjarchi.ism` |
| C&A | Progress through Certification & Accreditation | Manual (DSPF aligned) |
| Operations | Continuous ISM compliance monitoring | `/ninjarchi.operationalize` |

---

## Review Checklist

- [ ] System classification correctly determined per DSPF.
- [ ] Security principles assessed with evidence.
- [ ] Threat assessment aligned with latest ASD guidance.
- [ ] ISM controls mapped to identified risks.
- [ ] DSPF physical and personnel security requirements addressed.
- [ ] Residual risks documented for SSE / CISO acceptance.
- [ ] Accreditation pathway and ATO timeline defined.

---

## DSPF Alignment

| DSPF Principle | SbD Principle |
|----------------|---------------|
| Protective Marking | Understand the Context |
| Access Control | Layered Defence |
| Audit and Accountability | Visibility and Detection |
| Incident Response | Minimal Impact |
| Governance | Secure Lifecycle |

---

## Key Principles

1. **Sovereignty**: Data and infrastructure must align with Australian sovereignty requirements.
2. **Continuous Assurance**: Security is a continuous process, not a point-in-time check.
3. **Evidence-Based**: All security claims must be supported by auditable artefacts.
4. **Risk-Informed**: Explicit acceptance of residual risk by the Accountable Officer.
5. **Defense in Depth**: Multiple, diverse layers of technical and procedural controls.
