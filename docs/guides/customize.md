# Template Customization Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.customize` copies templates to `.ninjarchi/templates-custom/` for customization, preserving changes across updates.

---

## Command

```bash
# Copy a specific template
/ninjarchi.customize requirements

# Copy all templates
/ninjarchi.customize all

# List available templates
/ninjarchi.customize list

# Show template info
/ninjarchi.customize info requirements
```

---

## How It Works

| Location | Purpose |
|----------|---------|
| `.ninjarchi/templates/` | Default templates (refreshed by `ninjarchi init`) |
| `.ninjarchi/templates-custom/` | Your customizations (preserved across updates) |

Commands automatically check for custom templates first, falling back to defaults.

---

## Common Customizations

| Customization | Example |
|---------------|---------|
| Document Control | Add organization-specific fields |
| Compliance Sections | Include ISO 27001, PCI-DSS, SOC 2 requirements |
| Approval Workflows | Add department-specific sign-off sections |
| Classification Banners | Customize Australian Government classification headers |
| Branding | Add organization logo, footer, contact information |

---

## Workflow

1. **Copy template**: `/ninjarchi.customize requirements`
2. **Edit**: Modify `.ninjarchi/templates-custom/requirements-template.md`
3. **Use**: Run `/ninjarchi.requirements` — automatically uses your custom template
4. **Update NinjArchi**: Run `ninjarchi init` — your customizations preserved

---

## Template Structure

Templates use placeholders that commands replace:

| Placeholder | Replaced With |
|-------------|---------------|
| `[PROJECT_ID]` | Project number (e.g., "001") |
| `[PROJECT_NAME]` | Project name |
| `[VERSION]` | Document version |
| `[DATE]` | Current date |
| `[STATUS]` | Document status (DRAFT, etc.) |

---

## Best Practices

1. **Start minimal**: Copy only templates you need to customize
2. **Document changes**: Add comments explaining customizations
3. **Test first**: Verify custom template works before production use
4. **Version control**: Commit `.ninjarchi/templates-custom/` to git
5. **Review updates**: Check NinjArchi release notes for template changes

---

## Reverting to Defaults

To revert a template to default:

```bash
# Delete the custom template
rm .ninjarchi/templates-custom/requirements-template.md

# Command will now use default from .ninjarchi/templates/
```

---

## Available Templates

| Template | Command |
|----------|---------|
| `requirements-template.md` | `/ninjarchi.requirements` |
| `stakeholder-drivers-template.md` | `/ninjarchi.stakeholders` |
| `risk-register-template.md` | `/ninjarchi.risk` |
| `sbc-template.md` | `/ninjarchi.sbc` |
| `architecture-principles-template.md` | `/ninjarchi.principles` |
| `data-model-template.md` | `/ninjarchi.data-model` |
| `sow-template.md` | `/ninjarchi.sow` |
| `pages-template.html` | `/ninjarchi.pages` |
| ... | (run `/ninjarchi.customize list` for full list) |

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

