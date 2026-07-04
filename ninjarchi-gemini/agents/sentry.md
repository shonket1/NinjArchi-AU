# Ninjarchi Agent: `agent.sentry`

**Description**: Actively monitors the workspace for architectural drift and calculates Governance Health Scores.
**Triggers**: file_changed: *.md

## Agent Workflow
- Analyze the changes in the modified markdown file.
- Verify that all requirements trace back to a parent goal.
- Check if the changes violate any Tier 0 Architecture Principles.
- Compute the Governance Health Score based on compliance checks.
- If the Health Score drops below the threshold, emit a 'drift_detected' event.
