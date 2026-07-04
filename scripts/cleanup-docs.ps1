# Ninjarchi V5.0 - Docs Cleanup Script
# Run from the root of ninjarchi: powershell -ExecutionPolicy Bypass -File scripts/cleanup-docs.ps1

$Root = $PSScriptRoot | Split-Path -Parent
Set-Location $Root

Write-Host "`n[1/4] Creating regional folder structure..." -ForegroundColor Cyan

$dirs = @(
    "docs/guides/regional",
    "docs/guides/regional/eu",
    "docs/guides/regional/fr",
    "docs/guides/regional/uk",
    "docs/archive"
)
foreach ($d in $dirs) {
    New-Item -ItemType Directory -Force -Path $d | Out-Null
}

# ── EU Compliance ──────────────────────────────────────────────
Write-Host "[2/4] Moving EU compliance guides..." -ForegroundColor Cyan
$euFiles = @(
    "docs/guides/eu-ai-act.md",
    "docs/guides/eu-cra.md",
    "docs/guides/eu-data-act.md",
    "docs/guides/eu-dora.md",
    "docs/guides/eu-dsa.md",
    "docs/guides/eu-nis2.md",
    "docs/guides/eu-rgpd.md",
    "docs/guides/dpia.md"
)
foreach ($f in $euFiles) {
    if (Test-Path $f) {
        Move-Item -Path $f -Destination "docs/guides/regional/eu/" -Force
        Write-Host "  Moved: $f"
    }
}

# ── French Compliance ──────────────────────────────────────────
Write-Host "[2/4] Moving French compliance guides..." -ForegroundColor Cyan
$frFiles = @(
    "docs/guides/fr-algorithme-public.md",
    "docs/guides/fr-anssi-carto.md",
    "docs/guides/fr-anssi.md",
    "docs/guides/fr-code-reuse.md",
    "docs/guides/fr-dinum.md",
    "docs/guides/fr-dr.md",
    "docs/guides/fr-ebios.md",
    "docs/guides/fr-irn.md",
    "docs/guides/fr-marche-public.md",
    "docs/guides/fr-pssi.md",
    "docs/guides/fr-rgpd.md",
    "docs/guides/fr-secnumcloud.md"
)
foreach ($f in $frFiles) {
    if (Test-Path $f) {
        Move-Item -Path $f -Destination "docs/guides/regional/fr/" -Force
        Write-Host "  Moved: $f"
    }
}

# ── UK Compliance ──────────────────────────────────────────────
Write-Host "[2/4] Moving UK compliance guides..." -ForegroundColor Cyan
$ukItems = @(

    "docs/guides/mod-secure.md",
    "docs/guides/govs-007-security.md",
    "docs/guides/jsp-936.md"
)
foreach ($f in $ukItems) {
    if (Test-Path $f) {
        Move-Item -Path $f -Destination "docs/guides/regional/uk/" -Force
        Write-Host "  Moved: $f"
    }
}

# ── Archive obsolete files ─────────────────────────────────────
Write-Host "[3/4] Archiving obsolete files..." -ForegroundColor Cyan
$archiveFiles = @(
    "docs/guides/principles-compliance.md",
    "docs/guides/procurement.md",
    "docs/guides/dos.md",
    "docs/guides/atrs.md"
)
foreach ($f in $archiveFiles) {
    if (Test-Path $f) {
        Move-Item -Path $f -Destination "docs/archive/" -Force
        Write-Host "  Archived: $f"
    }
}

Write-Host "[4/4] Writing README files..." -ForegroundColor Cyan

# Regional README
@"
# Regional Compliance Guides

This directory contains compliance and governance guides that are **out of scope for the current V5.0 Australian-focus release** but are retained here for future platform expansion.

## Structure

| Folder | Region | Key Frameworks |
|--------|--------|----------------|
| `au/`  | Australia | Privacy Act, Essential Eight, IRAP, HCF, DTA, CPR, NSW DAF, NSW AI (see main guides/) |
| `eu/`  | European Union | AI Act, GDPR, DORA, NIS2, CRA, DSA, Data Act |
| `fr/`  | France | ANSSI, PSSI, DINUM, RGPD-FR, EBIOS, Marchés Publics |
| `uk/`  | United Kingdom | AU Gov, UK MoD, JSP-936, GOVS-007 |

## When to Use These

When extending Ninjarchi to a new regional market:
1. Start with the relevant folder here.
2. Follow the `docs/guides/framework-integration-guide.md` to create YAML schemas.
3. Add the new commands to `user-guide.md` and `business-guide.md`.
"@ | Set-Content "docs/guides/regional/README.md"

# EU README
@"
# EU Compliance Guides

**Status**: Deferred (V5.0 focuses on AU region)
**Target release**: V6.0 (EU expansion)

## Files

| File | Framework |
|------|-----------|
| `eu-ai-act.md` | EU Artificial Intelligence Act |
| `eu-cra.md` | Cyber Resilience Act |
| `eu-data-act.md` | EU Data Act |
| `eu-dora.md` | Digital Operational Resilience Act (Finance) |
| `eu-dsa.md` | Digital Services Act |
| `eu-nis2.md` | Network & Information Security Directive 2 |
| `eu-rgpd.md` | GDPR (Règlement Général sur la Protection des Données) |
| `dpia.md` | Data Protection Impact Assessment |
"@ | Set-Content "docs/guides/regional/eu/README.md"

# FR README
@"
# French Compliance Guides

**Status**: Deferred (V5.0 focuses on AU region)
**Target release**: V6.0 (EU/FR expansion)

## Files

| File | Framework |
|------|-----------|
| `fr-algorithme-public.md` | Loi pour une République Numérique — algorithmic transparency |
| `fr-anssi.md` | ANSSI cybersecurity standards |
| `fr-anssi-carto.md` | ANSSI cartography guide |
| `fr-code-reuse.md` | French government code reuse policy |
| `fr-dinum.md` | Direction Interministérielle du Numérique |
| `fr-dr.md` | Doctrine du Cloud de l'État |
| `fr-ebios.md` | EBIOS Risk Manager |
| `fr-irn.md` | Interopérabilité & Référentiels Nationaux |
| `fr-marche-public.md` | Marchés Publics (procurement) |
| `fr-pssi.md` | Politique de Sécurité des Systèmes d'Information |
| `fr-rgpd.md` | RGPD implementation (FR perspective) |
| `fr-secnumcloud.md` | SecNumCloud certification |
"@ | Set-Content "docs/guides/regional/fr/README.md"

# UK README
@"
# UK Compliance Guides

**Status**: Deferred (V5.0 focuses on AU region)
**Target release**: Future (AU Gov expansion)

## Files/Folders

| Item | Framework |
|------|-----------|
| `uk-government/` | Australian Government Digital Service (DTA) standards |
| `uk-mod/` | UK Ministry of Defence architecture guides |
| `mod-secure.md` | MoD security architecture |
| `govs-007-security.md` | GOVS-007 security standard |
| `jsp-936.md` | Joint Service Publication 936 |
"@ | Set-Content "docs/guides/regional/uk/README.md"

# Archive README
@"
# Archived Documents

These files have been superseded by newer frameworks or schemas in Ninjarchi V5.0.
They are retained here for historical reference. Do not delete without checking git history.

| File | Superseded By |
|------|--------------|
| `principles-compliance.md` | `docs/guides/principles.md` + AU compliance schemas |
| `procurement.md` | `src/schemas/commands/na.au-cpr.yaml` + `au-cpr-template.md` |
| `dos.md` | Unknown — review before deleting permanently |
| `atrs.md` | `src/schemas/commands/na.adr.yaml` (Architecture Decision Records) |
"@ | Set-Content "docs/archive/README.md"

Write-Host "`n✅ Cleanup complete!" -ForegroundColor Green
Write-Host "   Regional guides → docs/guides/regional/{eu,fr,uk}/"
Write-Host "   Archived files  → docs/archive/"
Write-Host "`nRun 'git status' to review all changes before committing."
