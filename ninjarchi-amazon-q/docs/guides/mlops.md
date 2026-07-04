# MLOps Strategy Playbook

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.mlops` creates a machine learning operations strategy covering model lifecycle, training pipelines, serving, monitoring, and governance.

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Requirements (`NRC-<id>-REQ-v1.0.md`) | ML-related functional and non-functional requirements |
| Data model (`NRC-<id>-DATA-v1.0.md`) | Training data sources and features |
| AI Assurance Framework assessment | Responsible AI context (Australian Government) |
| Architecture principles | AI/ML technology standards |

---

## Command

```bash
/ninjarchi.mlops Create MLOps strategy for <initiative>
```

Output: `projects/<id>/NRC-<id>-MLOPS-v1.0.md`

---

## Strategy Structure

| Section | Contents |
|---------|----------|
| ML System Overview | Use cases, model types, maturity level, stakeholders |
| Model Inventory | Catalog of models with metadata, dependencies, risk classification |
| Data Pipeline | Training data sources, feature engineering, feature store, data versioning |
| Training Pipeline | Infrastructure, experiment tracking, hyperparameter optimization |
| Model Registry | Storage, versioning, metadata, approval workflow, promotion stages |
| Serving Infrastructure | Deployment patterns, platforms, scaling, A/B testing |
| Model Monitoring | Data drift, concept drift, performance, prediction drift, fairness |
| Retraining Strategy | Triggers, automated vs manual, champion-challenger, rollback |
| LLM/GenAI Operations | Prompt management, guardrails, token monitoring, RAG pipeline |
| CI/CD for ML | Source control, testing, continuous training/deployment |
| Model Governance | Documentation, approval, audit trail, risk assessment, retirement |
| Responsible AI Operations | Bias detection, explainability, human oversight, incident response |
| Australian Government AI Compliance | AI Assurance Framework, ATRS, AIAF, PIA alignment |
| Costs and Resources | Infrastructure costs, licensing, team structure |

---

## MLOps Maturity Levels

| Level | Characteristics | Automation | When to Use |
|-------|-----------------|------------|-------------|
| 0 | Manual, notebooks | None | PoC, exploration |
| 1 | Automated training | Training pipeline | First production model |
| 2 | CI/CD for ML | + Serving pipeline | Multiple models |
| 3 | Automated retraining | + Monitoring triggers | Production at scale |
| 4 | Full automation | + Auto-remediation | Enterprise ML |

---

## Model Types

| Type | Characteristics | MLOps Needs |
|------|-----------------|-------------|
| Custom Trained | Full control, internal data | Full training infrastructure |
| Fine-Tuned | Base model + custom training | Compute for fine-tuning |
| Foundation Model (API) | External API (OpenAI, Anthropic) | Prompt management, cost control |
| Pre-built (SaaS) | Cloud AI services | Configuration management |

---

## Monitoring Requirements

| Monitoring Type | What It Detects |
|-----------------|-----------------|
| Data Drift | Statistical changes in input distributions |
| Concept Drift | Changes in the relationship between inputs and outputs |
| Model Performance | Degradation in accuracy, precision, recall over time |
| Prediction Drift | Changes in output distributions |
| Fairness | Bias across protected groups |

---

## One-Page Workflow

| Phase | Key Activities | NinjArchi Commands |
|-------|----------------|-----------------|
| Discovery | Identify ML use cases, data sources | `/ninjarchi.requirements`, `/ninjarchi.data-model` |
| Governance | Assess AI risks and compliance | `/ninjarchi.au-ai-ethics`, `/ninjarchi.atrs`, `/ninjarchi.au-privacy` |
| Strategy | Create MLOps strategy | `/ninjarchi.mlops` |
| Implementation | Build pipelines, deploy models | `/ninjarchi.backlog`, `/ninjarchi.devops` |
| Operations | Monitor, retrain, govern | `/ninjarchi.operationalize` |

---

## Review Checklist

- All ML requirements have model mapping.
- Monitoring covers data drift, concept drift, and performance.
- Model governance process defined (approval, audit, retirement).
- Responsible AI addressed (fairness, explainability, human oversight).
- Retraining triggers and thresholds defined.
- Australian Government compliance addressed (ATRS, AI Assurance Framework, AIAF if Defence).

---

## Australian Government AI Requirements

| Requirement | Document | When Needed |
|-------------|----------|-------------|
| AI Assurance Framework Compliance | `NRC-<id>-AIPB-v1.0.md` | All AU Gov AI projects |
| Algorithmic Transparency | `NRC-<id>-ATRS-v1.0.md` | Public-facing algorithmic decisions |
| Australian AI Assurance (AIAF) | `NRC-<id>-AIAF-v1.0.md` | Defence AI systems |
| Data Protection Impact | `NRC-<id>-PIA-v1.0.md` | AI processing personal data |

---

## Key Principles

1. **Reproducibility First**: All training must be reproducible (versioned data, code, config).
2. **Monitoring is Essential**: Models degrade over time; monitoring is not optional.
3. **Governance is Built-In**: Governance is part of the pipeline, not an afterthought.
4. **Responsible AI**: Fairness and bias monitoring from day one.
5. **Human Oversight**: Maintain human oversight where required by risk level.
