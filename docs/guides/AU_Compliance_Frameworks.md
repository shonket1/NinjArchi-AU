# NinjArchi: Australian Compliance Frameworks (2026)

**Current as of 25 April 2026**

> [!WARNING]
> **Legal & Compliance Disclaimer**
> NinjArchi is an AI-assisted acceleration tool, not a substitute for certified legal or architectural compliance. All AI-generated outputs must be thoroughly reviewed by human experts. Regulatory standards (IRAP, APRA, SOCI, TGA) evolve constantly; users are responsible for verifying outputs against the latest official policy dates and frameworks from the authoritative government portals linked below.

This is the authoritative reference for all Australian Government and regulated-industry compliance frameworks embedded in NinjArchi. By replacing the legacy international frameworks (UK/EU) with these precise Australian counterparts, NinjArchi guarantees that the generated architecture documentation aligns with the mandatory policies of the **Digital Transformation Agency (DTA)**, the **Australian Cyber Security Centre (ACSC)**, and the **Department of Finance**.

---

## 1. Procurement: Commonwealth Procurement Rules (CPR)
*Replaces: Digital Marketplace, BuyICT*

**Command**: `/ninjarchi.au-cpr`
**Artifact Code**: `CPR`

The CPR module governs how Australian Government entities acquire goods and services. The NinjArchi CPR template enforces the **April 2026 CPR amendments**, explicitly targeting:
*   **Net Zero Procurement Roadmap**: Mandatory Scope 3 emissions reporting and sustainability assessments.
*   **Ethical Sourcing**: Mandatory Modern Slavery assessments.
*   **Economic Benefit**: Strict assessment criteria for procurements >$4M.
*   **SME Targets**: Validation of the 20%/35% SME participation rules.

*Why this matters: Prevents ANAO findings and Delegate rejection. Critical for enterprises winning government tenders.*

## 2. Digital Services: DTA Digital Service Standard v2.0
*Replaces: UK Technology Code of Practice (DSS)*

**Command**: `/ninjarchi.au-dta`
**Artifact Code**: `DTA`

Any public-facing digital service built by the Australian Government must pass a DTA Gateway Review. The DTA module forces the architecture to align with the **DSS v2.0 (10 criteria)**, explicitly linking to:
*   **Digital Experience Policy**: Ensuring unified, predictable user experiences.
*   **Digital Inclusion Standard Phase 2**: Mandatory from January 2026 (WCAG 2.2 and cohort testing).
*   **Open Standards**: API-first and decoupled architectures.

*Why this matters: Mandatory for Digital Restart Fund (DRF) funding and Gateway Review progression.*

## 3. Defence & Security: ISM, Essential Eight, and PSPF
*Replaces: UK DoD DSPF 440, UK DoD DSPF 936, EU NIS2*

**Commands**: `/ninjarchi.ism`, `/ninjarchi.au-essential8`, `/ninjarchi.au-irap`
**Artifact Codes**: `ISM`, `E8`, `IRAP`

For classified or highly sensitive workloads, generic security is insufficient. NinjArchi defaults to the **March 2026 ISM** updates, enforcing:
*   **ACSC Essential Eight**: Mandatory baseline cyber security maturity modeling.
*   **Information Security Manual (ISM)**: Specific control ID mapping for system design (including new 2026 AI governance and secure-by-design supply-chain controls).
*   **Protective Security Policy Framework (PSPF)**: Enforcing PROTECTED controls for civilian government.
*   **Defence Security Principles Framework (DSPPF)**: Mapped specifically for Department of Defence workloads.

*Why this matters: The real "gates" that stop projects are Authority to Operate (ATO) assessments. This maps directly to SOCI critical infrastructure requirements.*

## 4. Privacy & Data: APP and PIA
*Replaces: Privacy Act 1988, UK PIA*

**Commands**: `/ninjarchi.pia`, `/ninjarchi.data-mesh-contract`
**Artifact Codes**: `PIA`, `DMC`

Australia's *Privacy Act 1988* operates differently from Australian law. NinjArchi maps architectures to the **October 2025 OAIC APP Guidelines**, explicitly covering:
*   **Automated Decision-Making (ADM)**: Enforcement of the **December 2026 ADM transparency rules**.
*   **The 13 Australian Privacy Principles (APPs)**: Auditing data collection, use, disclosure, and cross-border data flows.
*   **Privacy Impact Assessments (PIA)**: Generating formal PIAs tailored to the OAIC.

*Why this matters: Prevents OAIC fines and Notifiable Data Breaches. Essential for any project handling government or health data.*

## 5. Sovereign Cloud: Hosting Certification Framework (HCF)
*Replaces: French SecNumCloud*

**Command**: `/ninjarchi.au-data-sovereignty`
**Artifact Code**: `SOV`

To protect government data from foreign extra-territorial laws, NinjArchi enforces the **February 2026 HCF reforms** (strengthened sovereignty criteria), validating whether workloads are deployed in **Certified Strategic** or **Certified Assured** hosting facilities. It explicitly references the **2026 IRAP Cloud Consumer Responsibilities Matrix**.

*Why this matters: Prevents ATO blocks and acts as a key differentiator in tenders.*

## 6. Financial Sector Operational Resilience (APRA)
*Replaces: UK PRA SS1/21, EU DORA*

**Command**: `/ninjarchi.cps-230`
**Artifact Code**: `CPS230`

NinjArchi enforces APRA's new **CPS 230 Operational Risk Management** standard (effective 2026), directly addressing:
*   **Critical Operations**: Mapping MTD (Maximum Tolerable Disruption) and MADL (Maximum Acceptable Data Loss) tolerances.
*   **Service Provider Concentration Risk**: Deep 4th-party supply chain analysis.
*   **Scenario Testing**: Integration with CPS 234 for cyber-attack resilience modeling.

## 7. Critical Infrastructure & Regulated Industries
NinjArchi supports Tier 10 (Regulated Industry) structural enforcement for Australia's most heavily regulated domains:

*   **SOCI Act**: `/ninjarchi.soci` enforces the Critical Infrastructure Risk Management Program (CIRMP) and the mandatory 12-hour ASD cyber incident reporting rules.
*   **CDR (Open Banking)**: `/ninjarchi.cdr` audits APIs against FAPI 1.0 Advanced and 2026 Action Initiation (write-access) rules.
*   **TDIF (Digital ID)**: `/ninjarchi.tdif` maps Identity Proofing (IP1-IP4) and enforces AGVS / myGovID integrations.
*   **TGA SaMD (HealthTech)**: `/ninjarchi.tga-samd` classifies Software as a Medical Device and enforces ISO 13485 QMS validation and algorithmic drift telemetry.

---

## Authoritative Reference Table

| Framework | Command | Official Source | Key 2026 Requirements |
|-----------|---------|-----------------|-----------------------|
| **Commonwealth Procurement Rules (CPR)** | `/ninjarchi.au-cpr` | [finance.gov.au](https://www.finance.gov.au/government/procurement/commonwealth-procurement-rules) | VfM, SME 20%/35%, Net Zero, modern slavery |
| **DTA Digital Service Standard v2.0** | `/ninjarchi.au-dta` | [dta.gov.au](https://www.dta.gov.au/help-and-advice/about-digital-service-standard) | 10 criteria + Digital Inclusion |
| **ISM + Essential Eight + PSPF** | `/ninjarchi.au-irap` | [cyber.gov.au](https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/ism) | March 2026 ISM, PROTECTED controls |
| **Hosting Certification Framework (HCF)** | `/ninjarchi.au-data-sovereignty` | [hostingcertification.gov.au](https://www.hostingcertification.gov.au/) | Feb 2026 reforms, Strategic zones |
| **Australian Privacy Principles (APP)** | `/ninjarchi.pia` | [oaic.gov.au](https://www.oaic.gov.au/privacy/australian-privacy-principles) | Dec 2026 ADM transparency |
| **APRA Operational Resilience** | `/ninjarchi.cps-230` | [apra.gov.au](https://www.apra.gov.au/cross-industry-prudential-standard-cps-230-operational-risk-management) | CPS 230 Tolerance limits |
| **SOCI Act Compliance** | `/ninjarchi.soci` | [cisc.gov.au](https://www.cisc.gov.au/laws-and-regulatory-frameworks/security-of-critical-infrastructure-act-2018) | CIRMP, 12-hour ASD reporting |
| **Consumer Data Right (CDR)** | `/ninjarchi.cdr` | [cdr.gov.au](https://www.cdr.gov.au/) | FAPI 1.0 Advanced, Action Initiation |
| **Trusted Digital Identity (TDIF)** | `/ninjarchi.tdif` | [digitalidentity.gov.au](https://www.digitalidentity.gov.au/trusted-digital-identity-framework) | AGVS, myGovID integration |
| **TGA SaMD (HealthTech)** | `/ninjarchi.tga-samd` | [tga.gov.au](https://www.tga.gov.au/how-we-regulate/software-medical-device-samd) | ISO 13485, Algorithmic drift |
| **NSW AI Assurance Framework (AIAF)** | `/ninjarchi.au-nsw-ai` | [digital.nsw.gov.au](https://www.digital.nsw.gov.au/policy/artificial-intelligence/ai-assurance-framework) | Feb 2026 modernisation |
| **NSW Digital Assurance Framework (DAF)** | `/ninjarchi.au-nsw-daf` | [digital.nsw.gov.au](https://www.digital.nsw.gov.au/delivery/digital-assurance-framework) | DAF Tier & DRF funding |

