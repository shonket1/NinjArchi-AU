# Theme Override Instructions

> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.theme-manager`

## 1. Global Header Override
To apply your corporate branding to all outputs, replace the standard header with:
```markdown
# [Document Title]

![Corporate Logo](logo_url)
**Classification**: [Internal / Confidential]
**Company**: [Your Company Name]
```

## 2. Override Procedure
1. Create a `.ninjarchi/custom-templates/` directory.
2. Copy the desired template.
3. Update the `format` output in the corresponding YAML schema to point to the new path.
