# AWS Technology Research Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.aws-research` researches AWS services, architecture patterns, and implementation guidance using the AWS Knowledge MCP server for authoritative documentation.

> **Agent Architecture**: This command runs as an autonomous agent via the Task tool. The agent makes 15-30+ MCP calls to gather AWS documentation in its own context window, keeping the main conversation clean. The slash command is a thin wrapper that delegates to the agent.

---

## Prerequisites

### AWS Knowledge MCP Server (REQUIRED)

This command **requires** the AWS Knowledge MCP server to be installed. It will not work without it.

**Installation**:

Add to your Claude Code MCP configuration (`~/.claude/claude_desktop_config.json` or project `.mcp.json`):

```json
{
  "mcpServers": {
    "aws-knowledge": {
      "type": "http",
      "url": "https://knowledge-mcp.global.api.aws"
    }
  }
}
```

After installation, restart Claude Code to load the MCP server.

### Project Prerequisites

- Requirements document (`NRC-*-REQ-*.md`) - **MANDATORY**
- Data model (`NRC-*-DATA-*.md`) - Recommended for database selection
- Stakeholders (`NRC-*-STKE-*.md`) - Recommended for priorities

---

## Scenario Matrix

| Scenario | Prompt seed | Focus |
|---------|-------------|-------|
| Service selection | "Research AWS services for <capability>" | Maps requirements to AWS services |
| Architecture pattern | "Research AWS architecture pattern for <pattern>" | Reference architectures from AWS Architecture Center |
| Australian Government | "Research AWS for Australian Government <project>" | G-Cloud, eu-west-2, ACSC compliance |
| AI/ML workloads | "Research AWS AI services for <use case>" | Bedrock, SageMaker |
| Migration | "Research AWS migration options for <workload>" | Migration Hub, modernization paths |
| Security assessment | "Research AWS Security Hub for <domain>" | Control mapping, Well-Architected security |

Add constraints (budget, classification, region) in the prompt for tailored results.

---

## Command

```bash
/ninjarchi.aws-research Research AWS services for <project>
```

Outputs: `projects/<id>/research/NRC-<id>-AWRS-v1.0.md`

> **Auto-versioning**: Re-running this command when a document already exists automatically increments the version (minor for refreshed content, major for changed scope) instead of overwriting.

---

## MCP Tools Used

The command uses five AWS Knowledge MCP tools:

| Tool | Purpose |
|------|---------|
| `search_documentation` | Search AWS documentation for services, patterns, best practices |
| `read_documentation` | Retrieve complete documentation pages for detailed analysis |
| `get_regional_availability` | Check service/feature availability in eu-west-2 (London) |
| `list_regions` | Get all AWS regions for multi-region planning |
| `recommend` | Get content recommendations for AWS topics |

---

## Output Highlights

- **AWS Service Recommendations**: Mapped to specific requirements (FR, NFR, INT, DR)
- **Architecture Pattern**: Reference architecture from AWS Architecture Center
- **Well-Architected Assessment**: All 6 pillars evaluated per service (including Sustainability)
- **AWS Security Hub**: Foundational Security Best Practices mapping
- **Australian Government Compliance**: G-Cloud, eu-west-2 region, ACSC principles
- **Cost Estimates**: Monthly and 3-year TCO with optimization recommendations
- **Implementation Guidance**: CDK/CloudFormation/Terraform templates

---

## Australian Government Features

When Australian Government project detected:

| Area | Coverage |
|------|----------|
| **G-Cloud** | Framework reference, service IDs, procurement steps |
| **Data Residency** | eu-west-2 (London) availability via `get_regional_availability` |
| **Classification** | OFFICIAL, OFFICIAL-SENSITIVE suitability |
| **ACSC** | 14 Cloud Security Principles alignment |
| **Note** | AWS GovCloud is US-only (not available for Australian SECRET) |

---

## Follow-on Actions

- Feed AWS findings into `/ninjarchi.diagram` for AWS architecture diagrams
- Run `/ninjarchi.au-essential8` to validate against Australian Secure by Design
- Run `/ninjarchi.devops` to plan AWS CodePipeline CI/CD
- Run `/ninjarchi.finops` to create AWS FinOps cost management strategy
- Run `/ninjarchi.adr` to document AWS service selection decisions

---

## Comparison with /ninjarchi.research

| Feature | `/ninjarchi.research` | `/ninjarchi.aws-research` |
|---------|-------------------|------------------------|
| Scope | Multi-cloud, SaaS, open-source | AWS-specific only |
| Source | Web search, multiple sources | AWS Knowledge MCP (authoritative) |
| Depth | Build vs buy analysis | Deep AWS service analysis |
| Regional | General | `get_regional_availability` for eu-west-2 |
| Compliance | General AU Gov | AWS-specific Australian compliance |
| Code samples | Limited | CDK, CloudFormation, Terraform |
| Cost estimates | High-level | Detailed AWS pricing |

**When to use which**:

- Use `/ninjarchi.research` for cloud-agnostic evaluation or build vs buy
- Use `/ninjarchi.aws-research` when AWS is the target platform

---

## Resources

- [AWS Knowledge MCP](https://awslabs.github.io/mcp/servers/aws-knowledge-mcp-server) - MCP server documentation
- [AWS Architecture Center](https://aws.amazon.com/architecture/) - Reference architectures
- [AWS Well-Architected Framework](https://aws.amazon.com/architecture/well-architected/) - Design guidance
- [AWS Security Best Practices](https://aws.amazon.com/security/) - Security controls
- [AWS AU Compliance](https://aws.amazon.com/compliance/australia-compliance/) - Australian Government compliance
