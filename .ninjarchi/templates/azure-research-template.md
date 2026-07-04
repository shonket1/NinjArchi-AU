# Azure Service Research

> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.azure-research`

## 1. Executive Summary & Architecture Recommendation
**Target Service/Topic**: [Topic]
[Executive summary of the Azure service and its primary use-case in enterprise architectures. Include a clear recommendation on whether it should be adopted.]

---

## 2. NinjArchi Traceability & Ecosystem Linkage
| Artefact | ID / Link | Conformance Status | Notes |
|----------|-----------|--------------------|-------|
| **HLD / DLD** | [Link to na.hld-review] | [Aligned / Deviates] | [Validates if service fulfills technical requirements] |
| **Sovereignty**| [Link to na.au-data-sovereignty]| [Aligned / Deviates] | [Validates sovereign hosting and KMS requirements] |
| **IRAP / ISM** | [Link to na.au-irap] | [Aligned / Deviates] | [Validates formal ISM alignment for PROTECTED workloads] |
| **Procurement**| [Link to na.buyict] | [Aligned / Deviates] | [Validates if service adheres to Digital Marketplace/panel rules] |
| **FinOps** | [Link to na.finops] | [Aligned / Deviates] | [Validates unit economics and 2026 TCO baseline] |
| **Resilience** | [Link to na.aws-resilience] | [Aligned / Deviates] | [Validates multi-cloud or hybrid APRA CPS 230 impact] |

---

## 3. Azure Service Trade-off Analysis
*Comparing the target service against internal Azure alternatives.*

| Comparison Feature | [Target Service] | [Alternative 1] | [Alternative 2] |
|--------------------|------------------|-----------------|-----------------|
| **Primary Use Case** | [Desc] | [Desc] | [Desc] |
| **Scalability Limit**| [Limit] | [Limit] | [Limit] |
| **Operational Overhead** | [High/Med/Low] | [High/Med/Low] | [High/Med/Low] |

**Architectural Recommendation**: [Definitive statement on which to choose]

---

## 4. Security, Sovereignty & IRAP Compliance Profile
| Security Domain | Capability / Constraint |
|-----------------|-------------------------|
| **AU Region Availability** | [Available in Australia East/Central?] |
| **IRAP PROTECTED Status** | [Yes/No - Check 2026 IRAP Cloud Matrix] |
| **HCF Strategic Status** | [Does the service run in HCF Strategic certified zones?] |
| **VNet Integration** | [Does it support Private Endpoints?] |
| **Entra ID Integration** | [Support for Managed Identities & RBAC?] |

---

## 5. Operational Constraints & VNet Limitations
| Feature | Capability | Known Limitations / Hard Quotas |
|---------|------------|---------------------------------|
| **VNet Support**| [Supported/Unsupported] | [Does it require a public endpoint exception?] |
| [Feature] | [Desc] | [e.g., 256KB payload limit] |
| [Feature] | [Desc] | [e.g., Max 10,000 requests per second] |

---

## 6. FinOps Pricing Model (2026 AU Benchmarks & Sovereignty Uplifts)
*Billing drivers and AU-specific cost optimization strategies.*

- **Pricing Model**: [e.g., Pay per GB ingested + per hour active]
- **AU Cost Drivers**: [HCF Strategic Premium (+15-35%), Data Egress across regions]
- **Panel Alignment**: [Is the service covered under the DTA All-of-Government volume discount?]
- **Optimization Strategy**: [e.g., Use Private Endpoints to avoid NAT costs, apply reserved capacity]

---

## 7. Net Zero & Sustainability Impact
*Environmental footprint estimation aligned with the Commonwealth Net Zero Procurement Roadmap.*

- **Cloud Carbon Footprint**: [Estimated kgCO₂e for the architecture]
- **Region Carbon Intensity**: [Compare Australia East vs Central emissions metrics]

---

## 8. BuyICT / Procurement Delegate Assurance Note
**Recommended Value-for-Money Statement for Delegate Sign-off**:
> "I assert that the recommendation to adopt this Azure service aligns with the DTA Digital Sourcing Framework. It leverages the All-of-Government volume sourcing panel, strictly enforces HCF Strategic data sovereignty in [Region], and meets the required IRAP PROTECTED cryptographic standards. The TCO analysis explicitly accounts for sovereign uplifts and Net Zero tracking requirements."
