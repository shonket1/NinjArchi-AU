# Enterprise Risk Register & Assurance Report

> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.risk`
> **Frameworks**: AS/NZS ISO 31000:2018 | Commonwealth Risk Management Policy (CRMP 2025) | APRA CPS 230 | NSW DAF

## 1. Executive Risk Summary & Board Assurance
**Project/Architecture**: [Project Name]
[Executive summary of the current risk profile. Highlight any Extreme or High residual risks that require immediate board or delegate attention. State whether the architecture is ready for Gateway Review / production deployment.]

### Gateway / DRF Readiness Statement
**Status**: [✅ Ready / ⚠️ Proceed with Caution / 🔴 STOP - Remediation Required]
[Brief statement justifying the readiness status against Gateway Review criteria.]

### Board / Accountable Authority Summary
> "As the Accountable Authority / Principal Risk Architect, I confirm that material risks associated with this architecture have been identified. [Insert summary of residual risk acceptance or escalation required, e.g., 'One Extreme risk regarding data sovereignty remains and requires Secretary-level acceptance.']"

---

## 2. 5x5 Risk Heatmap (Residual Risk)
*Distribution of post-control residual risks.*

| | Insignificant | Minor | Moderate | Major | Severe |
|---|---|---|---|---|---|
| **Almost Certain** | | | | | |
| **Likely** | | | | | [1 - RSK-02] |
| **Possible** | | | [1 - RSK-01] | | |
| **Unlikely** | | | | | |
| **Rare** | | | | | |

---

## 3. NinjArchi Traceability & Ecosystem Linkage
| Artefact | ID / Link | Conformance Status | Notes |
|----------|-----------|--------------------|-------|
| **Business Case** | [Link to na.sbc] | [Aligned / Deviates] | [Validates financial and strategic risk baselines] |
| **Architecture** | [Link to na.hld-review] | [Aligned / Deviates] | [Validates technical single points of failure (SPOFs)] |
| **Sovereignty** | [Link to na.au-data-sovereignty]| [Aligned / Deviates] | [Validates CLOUD Act exposure and HCF gaps] |
| **Resilience** | [Link to na.aws-resilience] | [Aligned / Deviates] | [Validates RTO/RPO failures] |
| **FinOps** | [Link to na.finops] | [Aligned / Deviates] | [Validates TCO variance risks] |

---

## 4. APRA CPS 230 / Gateway Review Alignment
*Assessment against mandatory external regulatory frameworks.*

- **CPS 230 Materiality**: [Is this a critical operation? Identify severe but plausible scenarios.]
- **Supply Chain Concentration**: [Does the architecture rely on a single dominant vendor (e.g., AWS lock-in)?]
- **Net Zero / Modern Slavery**: [Are there material risks in the supply chain regarding emissions or labour practices?]

---

## 5. Comprehensive Risk Register (with pre/post 4Ts Treatment Plan)

*Aligned with Australian Government 5x5 Risk Matrix.*

| Risk ID | Category | Risk Event & Cause | Traceability Link | Inherent Rating (L x C) | Current Controls & Effectiveness | Residual Rating | Treatment Strategy (4Ts) | Action Plan & Owner | Target Rating | KRI (Monitoring) |
|---------|----------|--------------------|-------------------|-------------------------|----------------------------------|-----------------|--------------------------|---------------------|---------------|------------------|
| `RSK-01`| [Cyber] | **Event**: [What could happen]<br>**Cause**: [Root cause] | [na.hld-review] | **High**<br>(Likely x Major) | [e.g., WAF, MFA]<br>*(Adequate)* | **Med**<br>(Possible x Mod) | [Mitigate] | [Specific action]<br>**Owner**: [CISO] | **Low** | [Blocked requests / min] |
| `RSK-02`| [Sovereign]| **Event**: [Failover to non-AU region]<br>**Cause**: [Misconfigured DR] | [na.aws-resilience]| **Extreme**<br>(Almost Certain x Severe)| [None]<br>*(Inadequate)* | **Extreme**<br>(Likely x Severe) | [Avoid] | [Re-architect DR]<br>**Owner**: [Lead Architect] | **Low** | [Cross-region data transfer metrics] |

*(Populate matrix with highly specific architectural risks, including Net Zero and Modern Slavery if relevant.)*

---

## 6. Key Risk Indicators (KRIs) Thresholds
*Establishing formal thresholds for board escalation.*

| Risk ID | Key Risk Indicator Metric | Threshold for Escalation | Monitoring Frequency |
|---------|---------------------------|--------------------------|----------------------|
| `RSK-01`| [e.g., Blocked malicious requests per minute] | [> 10,000 / min] | [Real-time / SOC] |
| `RSK-02`| [e.g., Cloud egress traffic to offshore regions] | [> 1GB / day] | [Daily FinOps Review] |

---
**Approval & Assurance**
*This risk register has been developed in compliance with AS/NZS ISO 31000:2018.*
