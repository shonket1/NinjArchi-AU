<!-- NinjArchi Copilot Agent: Remediation Strike -->

# Remediation Strike
Generates non-blocking correction plans when governance drift is detected.

**Trigger Events**: drift_detected

<agent_logic>
1. review_drift: Review the gap analysis provided by the Sentry agent.
1. research_mitigation: Use MCP tools to find compliance mitigation strategies.
1. generate_correction_plan: Draft a non-blocking Markdown correction plan proposing specific edits to the user.
</agent_logic>
