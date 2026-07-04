---
description: 'Analyze stakeholder drivers, goals, and measurable outcomes'
agent: 'agent'
tools: ['readFile', 'editFiles', 'runCommand', 'codebase', 'search']
---

${input:topic:Enter project name or topic}


# Context: NinjArchi Command `na.stakeholders`

**Description**: Analyze stakeholder drivers, goals, and measurable outcomes
**Tier**: 14
**Region**: AU/Global

## Execution Requirements
- Use NinjArchi Project Context to find the project or create a new one
- Read stakeholder-drivers-template.md
- Read existing PRIN and REQ artifacts from project context
- Read external org charts or governance structures
- Identify stakeholders, map drivers to goals, goals to outcomes, and create traceability matrix
- Define engagement plan, messaging, and governance
- Populate document control fields, revision history, and metadata footer
- Provide a summary of identified stakeholders, goals, conflicts, and next steps

## Output Generation
Format output as markdown named `NRC-[PROJECT_ID]-STKE-v[VERSION].md`.
