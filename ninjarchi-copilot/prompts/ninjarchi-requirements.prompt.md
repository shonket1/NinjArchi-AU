---
description: 'Create comprehensive business and technical requirements'
agent: 'agent'
tools: ['readFile', 'editFiles', 'runCommand', 'codebase', 'search']
---

${input:topic:Enter project name or topic}


# Context: NinjArchi Command `na.requirements`

**Description**: Create comprehensive business and technical requirements
**Tier**: 14
**Region**: AU/Global

## Execution Requirements
- Find the project or create a new one using NinjArchi Project Context
- Read mandatory STKE artifact and optional PRIN, RISK, SBC, PLAN artifacts
- Read external documents and global policies
- Read requirements-template.md file
- Generate Business, Functional, Non-Functional, Integration, and Data requirements
- Ensure each requirement has ID, statement, acceptance criteria, priority, and rationale
- Align requirements with stakeholder goals and architecture principles
- Identify and resolve conflicting requirements based on stakeholder conflict analysis
- Check for existing NRC-[PROJECT_ID]-REQ-v*.md and determine version increment
- Populate document control fields, revision history, and metadata footer
- Output only a concise summary and write the full document to file to save token limits

## Output Generation
Format output as markdown named `NRC-[PROJECT_ID]-REQ-v[VERSION].md`.
