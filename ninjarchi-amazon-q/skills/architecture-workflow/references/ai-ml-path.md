# AI/ML Project Path Modifier

## When This Modifier Applies

This is not a standalone path. Apply these additions to whichever base path matches the project sector (standard, Australian Government, or Defence).

- Project includes AI or machine learning components
- Algorithmic decision-making systems
- Natural language processing or computer vision
- Predictive analytics or recommendation engines
- Any system requiring model training, serving, or monitoring

## Additional Commands

### Design and Analysis Phase

Add to the base path's Design and Analysis phase:

| Command | Rationale | Insert After |
|---------|-----------|-------------|
| `/ninjarchi.datascout` | Discover training data sources, validate data quality | Before data-model (if not already in base path) |

### Operations Phase

Add to the base path's Operations phase:

| Command | Rationale | Insert After |
|---------|-----------|-------------|
| `/ninjarchi.mlops` | ML model lifecycle: training pipelines, model registry, serving, monitoring, drift detection | After `/ninjarchi.devops` |

### Compliance Phase

Which compliance commands to add depends on the base path:

#### Australian Government Base Path

| Command | Rationale | Insert After |
|---------|-----------|-------------|
| `/ninjarchi.au-ai-ethics` | Australian AI Assurance Framework compliance (8 ethics principles) | After `/ninjarchi.au-dta` |
| `/ninjarchi.atrs` | Algorithmic Transparency Recording Standard (mandatory for public-facing algorithmic systems) | After `/ninjarchi.au-ai-ethics` |

#### Defence Base Path

| Command | Rationale | Insert After |
|---------|-----------|-------------|
| `/ninjarchi.au-ai-ethics` | National AI Assurance Framework (AIAF) — risk classification and approval pathway | After `/ninjarchi.ism` |

#### Standard Base Path

| Command | Rationale | Insert After |
|---------|-----------|-------------|
| `/ninjarchi.au-ai-ethics` | AI Assurance Framework principles are good practice even outside Australian Government | Optional, after quality checks |

## Critical Gates

### Australian Government AI Projects

- AI Assurance Framework compliance required before Beta
- ATRS publication required before Live
- Privacy Impact Assessment (`/ninjarchi.au-privacy`) mandatory if AI processes personal data

### Defence AI Projects

- AIAF risk classification determines approval pathway:
  - **High Risk**: Ministerial or Agency Head approval
  - **Medium Risk**: SES-level / Digital Investment Board approval
  - **Low Risk**: Project Steering Committee approval
- DSPPF and ISM alignment required before Beta
- AIAF approval required before Beta

### Standard AI Projects

- No mandatory compliance gates
- AI Assurance Framework principles recommended as best practice
- Privacy Impact Assessment recommended if processing personal data

## Key Considerations

- **Model governance**: Establish model risk management framework early (during requirements phase)
- **Training data**: Use `/ninjarchi.datascout` to identify and evaluate training data sources
- **Bias and fairness**: Address in requirements (NFR-AI-xxx) and validate in ai-ethics assessment
- **Explainability**: Document explainability approach in ADRs
- **Monitoring**: MLOps must include model drift detection and retraining triggers

## Duration Impact

AI/ML components typically add:

- **2–4 weeks** for mlops planning
- **2–4 weeks** for AI compliance assessments (`au-ai-ethics`, `atrs`, `ism`)
- **Ongoing** model monitoring and retraining cycles post-deployment
