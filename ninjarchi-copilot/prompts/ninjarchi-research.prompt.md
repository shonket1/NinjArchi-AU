---
description: 'Research technology, services, and products to meet requirements with build vs buy analysis'
agent: 'agent'
tools: ['fetch', 'readFile', 'editFiles', 'runCommand', 'codebase', 'search']
---

${input:topic:Enter project name or topic}


# Context: NinjArchi Command `na.research`

**Description**: Research technology, services, and products to meet requirements with build vs buy analysis
**Tier**: 14
**Region**: AU/Global

## Execution Requirements
- Determine the project or identify the most recent project in projects/
- Launch the ninjarchi-research agent in acceptEdits mode with prompt including requirements, build vs buy, TCO comparison
- Check for --no-spawn flag to skip creating standalone files for reusable knowledge (vendor profiles/tech notes)
- Read research-findings-template.md file
- Agent uses WebSearch and WebFetch for categories, pricing, reviews, and open source
- Write full research document to NRC-[PROJECT_ID]-RSCH-v[VERSION].md
- Spawn standalone vendor profiles and tech notes in vendors/ and tech-notes/ directories (unless --no-spawn is used)
- Relay the agent's summary to the user (categories, recommendations, TCO range, shortlists)

## Output Generation
Format output as markdown named `NRC-[PROJECT_ID]-RSCH-v[VERSION].md`.
