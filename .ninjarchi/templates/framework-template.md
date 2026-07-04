# Custom Architecture Framework

> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.framework`

## 1. Framework Purpose
**Framework Name**: [Name]
[Executive summary of what this framework governs and why it was created.]

## 2. Guiding Principles
1. **[Principle 1]**: [Description]
2. **[Principle 2]**: [Description]
3. **[Principle 3]**: [Description]

## 3. Mandatory Guardrails (The "Must-Dos")
- [Guardrail 1 - e.g., All APIs must be registered in the API Gateway]
- [Guardrail 2]

## 4. Implementation Guidance & Patterns
### 4.1 Preferred Pattern: [Pattern Name]
[When to use this pattern and how to implement it]

### 4.2 Anti-Patterns
[What not to do, based on the synthesized research]

## 5. Decision Tree
```mermaid
graph TD
    A[Start] --> B{Does it require real-time processing?}
    B -->|Yes| C[Use Event Stream Pattern]
    B -->|No| D[Use Batch Pattern]
```
