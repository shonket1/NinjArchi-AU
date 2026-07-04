# Template Builder Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.template-builder` creates entirely new document templates tailored to your organization's needs through an interactive interview process.

---

## When to Use

| Scenario | Use This | Use `/ninjarchi.customize` Instead |
|----------|----------|-------------------------------|
| Need a completely new document type | Yes | No |
| Want to modify an existing NinjArchi template | No | Yes |
| Creating organization-specific assessments | Yes | No |
| Adjusting AU Gov sections in requirements | No | Yes |

---

## Command

```text
/ninjarchi.template-builder security assessment
/ninjarchi.template-builder vendor scorecard
/ninjarchi.template-builder migration checklist
```

---

## Interview Process

The command conducts a 2-round interview (4 questions total):

### Round 1: Purpose & Structure

1. **Template Category** — Governance, Technical, Procurement, or Strategy
2. **Structural Elements** — Scoring matrix, compliance checklist, approval workflow, risk assessment (multi-select)

### Round 2: Context & Options

1. **Organizational Context** — Australian Government, Enterprise, Regulated Industry, or Startup
2. **Additional Outputs** — Slash command, shareable bundle, minimal template (multi-select)

---

## Output Files

| File | Location | Always? |
|------|----------|---------|
| Document template | `.ninjarchi/templates-custom/{name}-template.md` | Yes |
| Usage guide | `.ninjarchi/guides-custom/{name}.md` | Yes |
| Slash command | `.claude/commands/ninjarchi.community.{name}.md` | If selected |
| Shareable bundle | `.ninjarchi/community/{name}/` | If selected |

---

## Three-Tier Origin Model

Every template and guide in NinjArchi carries an origin banner:

| Tier | Banner | Source |
|------|--------|--------|
| **Official** | `Template Origin: Official` | Shipped with NinjArchi |
| **Custom** | `Template Origin: Custom` | Modified via `/ninjarchi.customize` |
| **Community** | `Template Origin: Community` | Created via `/ninjarchi.template-builder` |

Community templates use the `community.` prefix for commands (e.g., `/ninjarchi.community.security-assessment`), making them instantly recognizable in autocomplete.

---

## Sharing Templates

### Export Bundle

If you selected "Shareable Bundle", find the export at:

```text
.ninjarchi/community/{name}/
  README.md                  # Usage instructions and author info
  {name}-template.md         # The template
  {name}.md                  # Usage guide
  ninjarchi.community.{name}.md  # Slash command (if generated)
```

Share this folder via Git, email, or any file transfer method.

### Promotion to Official

To submit a community template for official NinjArchi inclusion:

1. Fork [shonket1/ninjarchi](https://github.com/shonket1/ninjarchi)
2. Copy template to `.ninjarchi/templates/` and `ninjarchi-claude/templates/`
3. Move command from `.claude/commands/` to `ninjarchi-claude/commands/` and drop the `ninjarchi.community.` prefix
4. Change `Template Origin: Community` to `Template Origin: Official`
5. Change `Guide Origin: Community` to `Guide Origin: Official`
6. Add guide to the category map in `ninjarchi-claude/hooks/sync-guides.mjs`
7. Open a PR describing the template's purpose and use cases

---

## Examples

### Security Assessment Template

```text
/ninjarchi.template-builder security assessment
```

Creates a template with compliance checklist, risk assessment matrix, and approval workflow sections tailored to your organizational context.

### Vendor Scorecard

```text
/ninjarchi.template-builder vendor scorecard
```

Creates a procurement template with weighted scoring matrix, evaluation criteria, and comparison tables.

### Migration Checklist

```text
/ninjarchi.template-builder migration checklist
```

Creates a technical template with phased checklist, rollback procedures, and sign-off gates.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

