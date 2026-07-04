#!/usr/bin/env python3
"""Create the ninjarchi-test-project-v46-sdg mono-repo.

Scaffolds a single GitHub repo containing all 17 UN SDGs as self-contained
NinjArchi workspaces, with 78 pre-created Australian Government technology projects.

Uses Python stdlib only (pathlib, subprocess, json, shutil, datetime).
"""

import json
import os
import shutil
import subprocess
import sys
from datetime import date
from pathlib import Path

# ---------------------------------------------------------------------------
# Constants
# ---------------------------------------------------------------------------

NINJARCHI_ROOT = Path(__file__).resolve().parent.parent
VERSION = (NINJARCHI_ROOT / "VERSION").read_text().strip()
TODAY = date.today().isoformat()

REPO_NAME = "ninjarchi-test-project-v46-sdg"
REPO_FULL = f"shonket1/{REPO_NAME}"
CLONE_BASE = Path("/tmp/ninjarchi-test-setup")
REPO_DIR = CLONE_BASE / REPO_NAME

# ---------------------------------------------------------------------------
# SDG Data (Australian Government Context)
# ---------------------------------------------------------------------------

SDGS = [
    {
        "number": 1,
        "name": "No Poverty",
        "slug": "no-poverty",
        "projects": [
            ("Social Security System Modernisation", "social-security-modernisation", "Services Australia digital platform for payments (Centrelink) administration"),
            ("Social Housing Allocation Platform", "social-housing-allocation-platform", "State Housing Departments system for fair, transparent social housing allocation"),
            ("Financial Wellbeing Digital Service", "financial-wellbeing-service", "ASIC Moneysmart digital debt advice and financial guidance service"),
            ("Food Relief Coordination System", "food-relief-coordination-system", "Cross-government platform linking food banks with referral agencies"),
            ("Energy Bill Relief Tracker", "energy-bill-relief-tracker", "DCCEEW system to identify and support energy-poor households"),
        ],
    },
    {
        "number": 2,
        "name": "Zero Hunger",
        "slug": "zero-hunger",
        "projects": [
            ("Food Supply Chain Resilience Platform", "food-supply-chain-resilience-platform", "DAFF system for monitoring Australian food supply chain risks"),
            ("School Breakfast Management System", "school-breakfast-management-system", "Department of Education platform for school meal eligibility and delivery"),
            ("Food Waste Reduction Analytics", "food-waste-reduction-analytics", "DCCEEW data platform tracking food waste across the supply chain"),
            ("Agricultural Grant Management", "agricultural-grant-management", "DAFF sustainable farming and biosecurity grant platform"),
            ("National Food Strategy Dashboard", "national-food-strategy-dashboard", "DTA monitoring platform for national food strategy KPIs"),
        ],
    },
    {
        "number": 3,
        "name": "Good Health and Well-Being",
        "slug": "good-health",
        "projects": [
            ("Medicare Appointment Booking Platform", "medicare-appointment-booking-platform", "Department of Health next-generation patient appointment and referral system"),
            ("Mental Health Digital Triage", "mental-health-digital-triage", "Healthdirect Australia AI-assisted mental health assessment and routing"),
            ("Pandemic Preparedness System", "pandemic-preparedness-system", "Australian Centre for Disease Control (ACDC) disease surveillance and early warning platform"),
            ("Health Data Research Platform", "health-data-research-platform", "Department of Health secure research environment for health data analytics"),
            ("myHealthRecord Link Worker System", "myhealthrecord-link-worker-system", "Digital Health Agency platform connecting patients with community support services"),
        ],
    },
    {
        "number": 4,
        "name": "Quality Education",
        "slug": "quality-education",
        "projects": [
            ("National Digital Learning Platform", "national-digital-learning-platform", "Department of Education unified learning platform for schools"),
            ("School Performance Analytics", "school-performance-analytics", "ACARA data platform for school performance and NAPLAN"),
            ("Inclusive Education Case Management", "inclusive-education-case-management", "Department of Education platform for students with disabilities support"),
            ("VET Apprenticeship Matching Service", "apprenticeship-matching-service", "Department of Employment platform connecting apprentices with employers"),
            ("Teacher Training & Recruitment Portal", "teacher-recruitment-portal", "Department of Education digital service for teacher certification and recruitment"),
        ],
    },
    {
        "number": 5,
        "name": "Gender Equality",
        "slug": "gender-equality",
        "projects": [
            ("Gender Pay Gap Reporting Platform", "gender-pay-gap-reporting-platform", "WGEA automated gender pay gap collection and analytics"),
            ("Domestic Violence Case Management", "domestic-violence-case-management", "Attorney-General's multi-agency case management for DV support"),
            ("Workplace Equality Monitoring", "workplace-equality-monitoring", "AHRC platform for monitoring workplace equality duties"),
            ("Women in STEM Tracking Dashboard", "women-in-stem-tracking-dashboard", "DISR platform tracking gender diversity in science and technology"),
        ],
    },
    {
        "number": 6,
        "name": "Clean Water and Sanitation",
        "slug": "clean-water",
        "projects": [
            ("Water Quality Monitoring Platform", "water-quality-monitoring-platform", "DCCEEW real-time water quality monitoring across Australian waterways"),
            ("National Flood Risk Management System", "flood-risk-management-system", "Bureau of Meteorology (BOM) flood forecasting and warning platform"),
            ("Urban Water Treatment Analytics", "water-treatment-analytics", "State Water Corporations platform for sewage treatment performance monitoring"),
            ("Murray-Darling Water Planning Tool", "water-resource-planning-tool", "MDBA long-term water supply and demand planning system"),
        ],
    },
    {
        "number": 7,
        "name": "Affordable and Clean Energy",
        "slug": "clean-energy",
        "projects": [
            ("National Smart Meter Data Platform", "smart-meter-data-platform", "DCCEEW national smart meter data collection and analytics"),
            ("Renewable Energy Grid Management", "renewable-energy-grid-management", "AEMO platform for renewable energy integration"),
            ("Commercial Building Energy Rating", "energy-rating-system", "DCCEEW digital NABERS rating and building efficiency platform"),
            ("Household Energy Upgrade Portal", "energy-upgrade-portal", "DCCEEW application and management system for home energy grants"),
            ("Community Renewable Fund Tracker", "community-energy-fund-tracker", "DCCEEW platform for community renewable energy project funding"),
        ],
    },
    {
        "number": 8,
        "name": "Decent Work and Economic Growth",
        "slug": "economic-growth",
        "projects": [
            ("Workforce Australia Matching", "job-matching-platform", "Department of Employment AI-powered job matching and career guidance service"),
            ("Skills Passport System", "skills-passport-system", "Department of Education digital skills and qualifications verification platform"),
            ("Labour Market Intelligence", "labour-market-intelligence", "ABS real-time labour market analytics and forecasting"),
            ("Small Business Support Portal", "small-business-support-portal", "DISR integrated support platform for SMEs"),
            ("Modern Slavery Reporting System", "modern-slavery-reporting-system", "Attorney-General's platform for modern slavery transparency compliance"),
        ],
    },
    {
        "number": 9,
        "name": "Industry Innovation and Infrastructure",
        "slug": "innovation",
        "projects": [
            ("Digital Infrastructure Mapping", "digital-infrastructure-mapping", "Department of Infrastructure national broadband and 5G coverage mapping"),
            ("Smart Transport Network", "smart-transport-network", "Department of Infrastructure connected transport infrastructure management"),
            ("Innovation Funding Platform", "innovation-funding-platform", "DISR/ARC grants application and portfolio management system"),
            ("National Underground Asset Register", "national-underground-asset-register", "Geoscience Australia platform for sub-surface infrastructure"),
            ("Research Collaboration Hub", "research-collaboration-hub", "DISR platform connecting Australian research institutions with industry"),
        ],
    },
    {
        "number": 10,
        "name": "Reduced Inequalities",
        "slug": "reduced-inequalities",
        "projects": [
            ("Accessibility Compliance Platform", "accessibility-compliance-platform", "DTA monitoring service for public sector website accessibility"),
            ("Digital Inclusion Tracker", "digital-inclusion-tracker", "DTA platform measuring digital skills and internet access gaps"),
            ("Regional Development Dashboard", "regional-development-dashboard", "Department of Infrastructure regional inequality monitoring and fund tracking"),
            ("Disability Employment Services Portal", "disability-employment-portal", "Department of Social Services platform for disability-inclusive employment"),
        ],
    },
    {
        "number": 11,
        "name": "Sustainable Cities and Communities",
        "slug": "sustainable-cities",
        "projects": [
            ("Smart City IoT Platform", "smart-city-iot-platform", "State Planning Departments connected sensors platform for urban services"),
            ("Urban Planning Analytics", "urban-planning-analytics", "Department of Infrastructure data-driven spatial planning and development system"),
            ("Public Transport Optimisation", "public-transport-optimisation", "State Transport Agencies platform for multi-modal transport planning"),
            ("Heritage Asset Management", "heritage-asset-management", "DCCEEW digital platform for listed buildings and heritage sites"),
            ("Air Quality Monitoring Network", "air-quality-monitoring-network", "State EPAs real-time air pollution monitoring and alerts"),
        ],
    },
    {
        "number": 12,
        "name": "Responsible Consumption and Production",
        "slug": "responsible-consumption",
        "projects": [
            ("National Carbon Footprint Calculator", "carbon-footprint-calculator", "DCCEEW product and service carbon footprint assessment tool"),
            ("Circular Economy Marketplace", "circular-economy-marketplace", "DCCEEW platform connecting waste producers with recyclers"),
            ("Waste Management Analytics", "waste-management-analytics", "DCCEEW national waste tracking and reporting platform"),
            ("Sustainable Procurement Portal", "sustainable-procurement-portal", "Department of Finance green procurement decision support"),
        ],
    },
    {
        "number": 13,
        "name": "Climate Action",
        "slug": "climate-action",
        "projects": [
            ("Net Zero Tracking Dashboard", "net-zero-tracking-dashboard", "DCCEEW national net zero progress monitoring platform"),
            ("Climate Risk Assessment Platform", "climate-risk-assessment-platform", "DCCEEW infrastructure climate risk assessment and adaptation"),
            ("Australian Carbon Credit Registry", "carbon-credit-registry", "Clean Energy Regulator carbon trading scheme registration"),
            ("Climate Adaptation Planning Tool", "climate-adaptation-planning-tool", "State Government local authority climate adaptation planning system"),
            ("Green Finance Taxonomy Platform", "green-finance-taxonomy-platform", "Treasury platform for classifying green investment activities"),
        ],
    },
    {
        "number": 14,
        "name": "Life Below Water",
        "slug": "life-below-water",
        "projects": [
            ("Great Barrier Reef Monitoring", "gbr-monitoring", "GBRMPA surveillance platform for reef conservation"),
            ("Fishing Quota Management", "fishing-quota-management", "AFMA digital catch reporting and quota allocation system"),
            ("Ocean Pollution Tracking", "ocean-pollution-tracking", "DCCEEW platform for monitoring marine litter and pollution"),
            ("Coastal Erosion Monitoring", "coastal-erosion-monitoring", "Geoscience Australia coastal change mapping and prediction"),
        ],
    },
    {
        "number": 15,
        "name": "Life on Land",
        "slug": "life-on-land",
        "projects": [
            ("Biodiversity Net Gain Platform", "biodiversity-net-gain-platform", "DCCEEW platform for biodiversity credits and habitat banking"),
            ("Sustainable Forestry Management", "forestry-management-system", "DAFF woodland creation and management platform"),
            ("National Land Use Planning", "land-use-planning-analytics", "DCCEEW land use change monitoring and environmental impact"),
            ("Wildlife Crime Intelligence", "wildlife-crime-intelligence", "AFP platform for wildlife trafficking intelligence and enforcement"),
        ],
    },
    {
        "number": 16,
        "name": "Peace Justice and Strong Institutions",
        "slug": "peace-justice",
        "projects": [
            ("Federal Court Case Management", "digital-court-case-management", "Federal Court of Australia end-to-end digital case management"),
            ("Legal Aid Digital Service", "legal-aid-digital-service", "State Legal Aid Commissions eligibility and application platform"),
            ("National Open Data Portal", "open-government-data-portal", "DTA/Finance transparency and open data publishing platform"),
            ("Anti-Fraud Analytics Platform", "anti-fraud-analytics-platform", "Department of Finance cross-government fraud detection and prevention"),
            ("Citizen Participation Platform", "citizen-participation-platform", "DTA digital platform for public consultations and engagement"),
        ],
    },
    {
        "number": 17,
        "name": "Partnerships for the Goals",
        "slug": "partnerships",
        "projects": [
            ("International Development Tracking", "international-aid-tracking", "DFAT overseas development assistance tracking and reporting"),
            ("Cross-Government Data Sharing", "cross-government-data-sharing", "DTA platform for secure inter-departmental data exchange"),
            ("SDG Progress Dashboard", "sdg-progress-dashboard", "ABS Australian SDG indicator monitoring and reporting platform"),
            ("Export Trade Platform", "export-trade-platform", "Austrade international trade and partnership management system"),
        ],
    },
]

# ---------------------------------------------------------------------------
# Helper functions
# ---------------------------------------------------------------------------


def run(cmd: list[str], cwd: Path | None = None) -> subprocess.CompletedProcess:
    """Run a subprocess command, printing it first. Exits on failure."""
    print(f"  > {' '.join(cmd)}")
    result = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True)
    if result.returncode != 0:
        print(f"  ERROR: {result.stderr.strip()}", file=sys.stderr)
        sys.exit(result.returncode)
    return result


def write(path: Path, content: str) -> None:
    """Write content to a file, creating parent dirs as needed."""
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content)


def gitkeep(path: Path) -> None:
    """Create a directory with a .gitkeep file."""
    path.mkdir(parents=True, exist_ok=True)
    (path / ".gitkeep").touch()


def fmt_sdg_num(n: int) -> str:
    """Format SDG number as zero-padded two-digit string."""
    return f"{n:02d}"


def fmt_project_num(n: int) -> str:
    """Format project number as zero-padded three-digit string."""
    return f"{n:03d}"


# ---------------------------------------------------------------------------
# Top-level file generators
# ---------------------------------------------------------------------------


def create_claude_settings() -> None:
    """Create .claude/settings.json."""
    settings = {
        "extraKnownMarketplaces": {
            "ninjarchi": {
                "source": {
                    "source": "github",
                    "repo": "shonket1/ninjarchi",
                }
            }
        },
        "enabledPlugins": {
            "ninjarchi@ninjarchi": True,
        },
    }
    write(REPO_DIR / ".claude" / "settings.json", json.dumps(settings, indent=2) + "\n")


def create_devcontainer() -> None:
    """Create .devcontainer/devcontainer.json."""
    devcontainer = {
        "postCreateCommand": "curl -fsSL https://claude.ai/install.sh | bash",
        "remoteEnv": {
            "CLAUDE_CODE_MAX_OUTPUT_TOKENS": "64000",
        },
    }
    write(REPO_DIR / ".devcontainer" / "devcontainer.json", json.dumps(devcontainer, indent=2) + "\n")


def create_mcp_json() -> None:
    """Create .mcp.json with MCP server configs."""
    mcp = {
        "mcpServers": {
            "aws-knowledge": {
                "type": "http",
                "url": "https://knowledge-mcp.global.api.aws",
            },
            "microsoft-learn": {
                "type": "http",
                "url": "https://learn.microsoft.com/api/mcp",
            },
            "google-developer-knowledge": {
                "type": "http",
                "url": "https://developerknowledge.googleapis.com/mcp",
                "headers": {
                    "X-Goog-Api-Key": "${GOOGLE_API_KEY}",
                },
            },
            "datacommons-mcp": {
                "type": "http",
                "url": "https://api.datacommons.org/mcp",
                "headers": {
                    "X-API-Key": "${DATA_COMMABS_API_KEY}",
                },
            },
        }
    }
    write(REPO_DIR / ".mcp.json", json.dumps(mcp, indent=2) + "\n")


def create_version() -> None:
    """Create VERSION file."""
    write(REPO_DIR / "VERSION", VERSION + "\n")


def create_changelog() -> None:
    """Create CHANGELOG.md."""
    content = f"""# Changelog

All notable changes to this project will be documented in this file.

## [{VERSION}] - {TODAY}

### Added

- Initial mono-repo creation with 17 UN SDG workspaces
- 78 Australian Government technology projects across all SDGs
- NinjArchi plugin integration via marketplace
- MCP server configuration (AWS, Azure, GCP, Data Commons)
"""
    write(REPO_DIR / "CHANGELOG.md", content)


def build_sdg_table() -> str:
    """Build a Markdown table of all SDGs with project counts."""
    lines = [
        "| SDG | Name | Workspace | Projects |",
        "|-----|------|-----------|----------|",
    ]
    for sdg in SDGS:
        nn = fmt_sdg_num(sdg["number"])
        slug = sdg["slug"]
        lines.append(
            f"| {sdg['number']} | {sdg['name']} | `sdg-{nn}-{slug}/` | {len(sdg['projects'])} |"
        )
    return "\n".join(lines)


def create_claude_md() -> None:
    """Create top-level CLAUDE.md with navigation context."""
    sdg_listing = ""
    for sdg in SDGS:
        nn = fmt_sdg_num(sdg["number"])
        slug = sdg["slug"]
        sdg_listing += f"- `sdg-{nn}-{slug}/` -- SDG {sdg['number']}: {sdg['name']} ({len(sdg['projects'])} projects)\n"

    content = f"""# CLAUDE.md

## Overview

This is the **NinjArchi SDG Mono-Repo** -- a single repository containing 17 UN Sustainable Development Goal workspaces, each with Australian Government technology projects scaffolded for architecture governance using NinjArchi.

**Total**: 17 SDG workspaces, 78 projects

## Navigation

Each SDG workspace is a self-contained NinjArchi workspace under `sdg-{{NN}}-{{slug}}/`:

{sdg_listing}

## How to Use

1. Navigate to an SDG workspace directory
2. Use NinjArchi slash commands to generate architecture artifacts for any project
3. Each project has its own `projects/{{NNN}}-{{slug}}/` directory with standard NinjArchi structure

## NinjArchi Commands

This repo uses the NinjArchi plugin via the Claude Code marketplace. Commands are available as `/ninjarchi:{{command}}` slash commands.

Key commands for getting started:
- `/ninjarchi.stakeholders` -- Analyze stakeholder drivers and goals
- `/ninjarchi.requirements` -- Define comprehensive requirements
- `/ninjarchi.risk` -- Create risk register
- `/ninjarchi.sbc` -- Create Strategic Business Case
- `/ninjarchi.research` -- Research technology options

## MCP Servers

Four MCP servers are configured for cloud platform research:
- **AWS Knowledge** -- AWS service documentation and recommendations
- **Microsoft Learn** -- Azure documentation and code samples
- **Google Developer Knowledge** -- GCP documentation
- **Data Commons** -- UN SDG indicators and statistical data

## Version

NinjArchi Version: {VERSION}
"""
    write(REPO_DIR / "CLAUDE.md", content)


def create_readme() -> None:
    """Create top-level README.md."""
    sdg_table = build_sdg_table()
    total_projects = sum(len(s["projects"]) for s in SDGS)

    content = f"""# NinjArchi SDG Mono-Repo

Enterprise Architecture Governance for UN Sustainable Development Goals -- Australian Government Technology Projects

## Overview

This repository contains **{total_projects} Australian Government technology projects** organised across all **17 UN Sustainable Development Goals (SDGs)**. Each SDG is a self-contained NinjArchi workspace with pre-scaffolded project directories ready for architecture artifact generation.

## SDG Workspaces

{sdg_table}

**Total: {total_projects} projects across 17 SDGs**

## Getting Started

### Prerequisites

- [Claude Code](https://claude.ai/code) with NinjArchi plugin enabled
- GitHub Codespaces (recommended) or local development environment

### Quick Start

1. Open this repo in GitHub Codespaces (Claude Code auto-installs via devcontainer)
2. Navigate to an SDG workspace: `cd sdg-01-no-poverty/`
3. Run NinjArchi commands to generate architecture artifacts:

```bash
# Stakeholder analysis for a project
/ninjarchi.stakeholders "Social Security System Modernisation"

# Requirements specification
/ninjarchi.requirements "Social Security System Modernisation"

# Risk register
/ninjarchi.risk "Social Security System Modernisation"
```

## Repository Structure

```
{REPO_NAME}/
├── .claude/settings.json          # NinjArchi plugin marketplace config
├── .devcontainer/devcontainer.json # Claude Code auto-install
├── .mcp.json                      # MCP server configuration
├── CLAUDE.md                      # AI assistant context
├── README.md                      # This file
├── CHANGELOG.md                   # Release history
├── VERSION                        # NinjArchi version
├── docs/                          # Documentation
│   ├── README.md
│   ├── guides/
│   ├── DEPENDENCY-MATRIX.md
│   └── WORKFLOW-DIAGRAMS.md
└── sdg-NN-slug/                   # SDG workspaces (x17)
    ├── .ninjarchi/                   # Workspace root marker
    ├── README.md                  # SDG overview with project table
    └── projects/
        ├── 000-global/            # Cross-project artifacts
        │   ├── policies/
        │   └── external/
        └── NNN-project-slug/      # Individual projects
            ├── README.md
            ├── external/
            └── vendors/
```

## NinjArchi

This repository is powered by [NinjArchi](https://github.com/shonket1/ninjarchi) -- an Enterprise Architecture Governance & Vendor Procurement Toolkit providing 68 slash commands for AI coding assistants.

**Version**: {VERSION}
"""
    write(REPO_DIR / "README.md", content)


def create_docs() -> None:
    """Create docs/ directory with README and copy dependency/workflow files."""
    write(REPO_DIR / "docs" / "README.md", f"""# Documentation

NinjArchi SDG Mono-Repo documentation.

## Guides

See `guides/` for NinjArchi command usage guides.

## References

- [DEPENDENCY-MATRIX.md](DEPENDENCY-MATRIX.md) -- Command dependency matrix
- [WORKFLOW-DIAGRAMS.md](WORKFLOW-DIAGRAMS.md) -- Visual workflow diagrams

## NinjArchi Version

{VERSION}
""")
    gitkeep(REPO_DIR / "docs" / "guides")

    # Copy dependency matrix and workflow diagrams from ninjarchi
    src_dep = NINJARCHI_ROOT / "docs" / "DEPENDENCY-MATRIX.md"
    src_wf = NINJARCHI_ROOT / "docs" / "WORKFLOW-DIAGRAMS.md"
    if src_dep.exists():
        shutil.copy2(src_dep, REPO_DIR / "docs" / "DEPENDENCY-MATRIX.md")
    if src_wf.exists():
        shutil.copy2(src_wf, REPO_DIR / "docs" / "WORKFLOW-DIAGRAMS.md")


# ---------------------------------------------------------------------------
# SDG workspace generators
# ---------------------------------------------------------------------------


def create_project_readme(
    project_dir: Path,
    project_name: str,
    project_number: str,
    project_slug: str,
    description: str,
    sdg_name: str,
    sdg_number: int,
) -> None:
    """Create a project README matching create-project.sh output format."""
    dir_name = f"{project_number}-{project_slug}"
    content = f"""# {project_name}

Project ID: {project_number}
Created: {TODAY}

## Overview

{description}

**SDG Alignment**: SDG {sdg_number} -- {sdg_name}

## Workflow

Use NinjArchi commands to generate project artifacts in the recommended order:

### Discovery Phase
1. `/ninjarchi.stakeholders` - Analyze stakeholder drivers and goals
2. `/ninjarchi.risk` - Create risk register
3. `/ninjarchi.sbc` - Create Strategic Business Case

### Alpha Phase
4. `/ninjarchi.requirements` - Define comprehensive requirements
5. `/ninjarchi.data-model` - Design data model and APP compliance
6. `/ninjarchi.wardley` - Create Wardley maps for strategic planning
7. `/ninjarchi.research` - Research technology options (if needed)
8. `/ninjarchi.sow` - Generate Statement of Work for vendor procurement (if needed)
9. `/ninjarchi.evaluate` - Create vendor evaluation framework (if needed)

### Beta Phase
10. `/ninjarchi.hld-review` - Review High-Level Design
11. `/ninjarchi.dld-review` - Review Detailed Design
12. `/ninjarchi.traceability` - Generate requirements traceability matrix

### Compliance (as needed)
- `/ninjarchi.au-essential8` - Australian Government Secure by Design review
- `/ninjarchi.au-dta` - DTA Digital Service Standard assessment
- `/ninjarchi.au-ai-ethics` - AI Assurance Framework compliance (for AI systems)

## Project Structure

Documents use standardized naming: `NRC-{{PROJECT_ID}}-{{TYPE}}-v{{VERSION}}.md`

```
{dir_name}/
├── README.md (this file)
│
├── # Core Documents
├── NRC-{project_number}-STKE-v1.0.md     # Stakeholder drivers (/ninjarchi.stakeholders)
├── NRC-{project_number}-RISK-v1.0.md     # Risk register (/ninjarchi.risk)
├── NRC-{project_number}-SBC-v1.0.md     # Business case (/ninjarchi.sbc)
├── NRC-{project_number}-REQ-v1.0.md      # Requirements (/ninjarchi.requirements)
├── NRC-{project_number}-DATA-v1.0.md     # Data model (/ninjarchi.data-model)
├── NRC-{project_number}-RSCH-v1.0.md     # Research findings (/ninjarchi.research)
├── NRC-{project_number}-TRAC-v1.0.md     # Traceability matrix (/ninjarchi.traceability)
│
├── # Procurement
├── NRC-{project_number}-SOW-v1.0.md      # Statement of Work (/ninjarchi.sow)
├── NRC-{project_number}-EVAL-v1.0.md     # Evaluation criteria (/ninjarchi.evaluate)
│
├── # Multi-instance Documents (subdirectories)
├── decisions/
│   ├── NRC-{project_number}-ADR-001-v1.0.md  # Architecture decisions (/ninjarchi.adr)
│   └── NRC-{project_number}-ADR-002-v1.0.md
├── diagrams/
│   └── NRC-{project_number}-DIAG-001-v1.0.md # Diagrams (/ninjarchi.diagram)
├── wardley-maps/
│   └── NRC-{project_number}-WARD-001-v1.0.md # Wardley maps (/ninjarchi.wardley)
├── reviews/
│   ├── NRC-{project_number}-HLD-v1.0.md      # HLD review (/ninjarchi.hld-review)
│   └── NRC-{project_number}-DLD-v1.0.md      # DLD review (/ninjarchi.dld-review)
│
├── external/                            # External documents (PDFs, specs, reports)
└── vendors/                             # Vendor proposals
```

## Document Type Codes

| Code | Document Type |
|------|---------------|
| REQ | Requirements |
| STKE | Stakeholder Analysis |
| RISK | Risk Register |
| SBC | Strategic Business Case |
| DATA | Data Model |
| ADR | Architecture Decision Record |
| RSCH | Research Findings |
| SOW | Statement of Work |
| EVAL | Evaluation Criteria |
| HLD | High-Level Design Review |
| DLD | Detailed-Level Design Review |
| TRAC | Traceability Matrix |
| DIAG | Architecture Diagram |
| WARD | Wardley Map |
| AU-DTA | DTA Digital Service Standard |
| SECD | Secure by Design (Essential Eight) |

## Status

Track your progress through the workflow:

**Discovery Phase:**
- [ ] Stakeholder analysis complete
- [ ] Risk register created
- [ ] Business case approved

**Alpha Phase:**
- [ ] Requirements defined
- [ ] Data model designed
- [ ] Vendor procurement started (if needed)

**Beta Phase:**
- [ ] HLD reviewed and approved
- [ ] DLD reviewed and approved
- [ ] Traceability matrix validated

**Live Phase:**
- [ ] Implementation complete
- [ ] Production deployment
"""
    write(project_dir / "README.md", content)


def create_sdg_workspace(sdg: dict) -> None:
    """Create a complete SDG workspace directory."""
    nn = fmt_sdg_num(sdg["number"])
    slug = sdg["slug"]
    workspace_dir = REPO_DIR / f"sdg-{nn}-{slug}"

    # .ninjarchi workspace root marker
    gitkeep(workspace_dir / ".ninjarchi")

    # Global project directories
    gitkeep(workspace_dir / "projects" / "000-global" / "policies")
    gitkeep(workspace_dir / "projects" / "000-global" / "external")

    # Build project table for SDG README
    project_rows = []
    for idx, (name, proj_slug, desc) in enumerate(sdg["projects"], start=1):
        pid = fmt_project_num(idx)
        project_rows.append(f"| {pid} | {name} | {desc} |")

    project_table = "| ID | Project | Description |\n|-----|---------|-------------|\n" + "\n".join(project_rows)

    # SDG-level README
    sdg_readme = f"""# SDG {sdg['number']}: {sdg['name']}

UN Sustainable Development Goal {sdg['number']} -- Australian Government Technology Projects

## Projects

{project_table}

## Getting Started

Navigate to a project directory and use NinjArchi commands:

```bash
cd projects/{fmt_project_num(1)}-{sdg['projects'][0][1]}/
/ninjarchi.stakeholders "{sdg['projects'][0][0]}"
```

## Workspace Structure

```
sdg-{nn}-{slug}/
├── .ninjarchi/                    # Workspace root marker
├── README.md                   # This file
└── projects/
    ├── 000-global/             # Cross-project artifacts
    │   ├── policies/
    │   └── external/
"""
    for idx, (name, proj_slug, _desc) in enumerate(sdg["projects"], start=1):
        pid = fmt_project_num(idx)
        sdg_readme += f"    ├── {pid}-{proj_slug}/\n"
    sdg_readme += "```\n"

    write(workspace_dir / "README.md", sdg_readme)

    # Create individual projects
    for idx, (name, proj_slug, desc) in enumerate(sdg["projects"], start=1):
        pid = fmt_project_num(idx)
        project_dir = workspace_dir / "projects" / f"{pid}-{proj_slug}"
        project_dir.mkdir(parents=True, exist_ok=True)

        create_project_readme(
            project_dir=project_dir,
            project_name=name,
            project_number=pid,
            project_slug=proj_slug,
            description=desc,
            sdg_name=sdg["name"],
            sdg_number=sdg["number"],
        )
        gitkeep(project_dir / "external")
        gitkeep(project_dir / "vendors")


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------


def main() -> None:
    """Create the SDG mono-repo."""
    total_projects = sum(len(s["projects"]) for s in SDGS)
    print(f"NinjArchi SDG Mono-Repo Creator")
    print(f"Version: {VERSION}")
    print(f"SDGs: {len(SDGS)}, Projects: {total_projects}")
    print()

    # 1. Clean up any previous attempt
    if REPO_DIR.exists():
        print(f"Removing existing {REPO_DIR}...")
        shutil.rmtree(REPO_DIR)
    CLONE_BASE.mkdir(parents=True, exist_ok=True)

    # 2. Create GitHub repo and clone into target dir
    print(f"\nCreating GitHub repo {REPO_FULL}...")
    orig_cwd = os.getcwd()
    os.chdir(CLONE_BASE)
    run([
        "gh", "repo", "create", REPO_FULL,
        "--public",
        "--clone",
        "--description", f"NinjArchi SDG Mono-Repo: 17 UN SDGs, {total_projects} Australian Government technology projects",
    ])
    os.chdir(orig_cwd)

    # 3. Scaffold top-level files
    print("\nCreating top-level files...")
    create_claude_settings()
    create_devcontainer()
    create_mcp_json()
    create_version()
    create_changelog()
    create_claude_md()
    create_readme()
    create_docs()

    # 4. Create SDG workspaces
    print("\nCreating SDG workspaces...")
    for sdg in SDGS:
        nn = fmt_sdg_num(sdg["number"])
        print(f"  SDG {sdg['number']:2d}: {sdg['name']} ({len(sdg['projects'])} projects)")
        create_sdg_workspace(sdg)

    # 5. Git commit and push
    print("\nCommitting and pushing...")
    run(["git", "add", "-A"], cwd=REPO_DIR)
    run([
        "git", "commit", "-m",
        f"feat: initial SDG mono-repo with 17 SDGs and {total_projects} Australian Government projects\n\nNinjArchi Version: {VERSION}\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
    ], cwd=REPO_DIR)
    run(["git", "push", "-u", "origin", "main"], cwd=REPO_DIR)

    # 6. Clean up (only after successful push)
    print("\nCleaning up...")
    shutil.rmtree(CLONE_BASE)

    print(f"\nDone! Repo created at https://github.com/{REPO_FULL}")


if __name__ == "__main__":
    main()
