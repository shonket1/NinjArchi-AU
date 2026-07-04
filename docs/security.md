# Security Policy

NinjArchi is committed to the security of our users and the integrity of the architecture artifacts it generates. As an Enterprise Architecture and Governance toolkit, we understand the sensitivity of the data and designs handled by this application.

## Supported Versions

We only provide security updates for the current major version.

| Version | Supported          |
| ------- | ------------------ |
| 1.x.x   | :white_check_mark: |
| < 1.0.0 | :x:                |

## Reporting a Vulnerability

**If you discover a security vulnerability, please do NOT open a public issue.** Publicly disclosing a vulnerability can put our users at risk.

Please report security vulnerabilities by emailing: **support@presira.ai**

Include the following in your report:
- Type of issue (e.g., credential exposure, code injection, data leakage).
- Location of the vulnerability (file, function, or command).
- Steps to reproduce.
- Potential impact.

We will acknowledge your report within 48 hours and provide a timeline for remediation.

## Our Policy

When a vulnerability is reported:
1. We will verify the vulnerability.
2. We will work on a fix in a private branch.
3. We will notify the reporter when the fix is ready for testing.
4. We will release a patched version and credit the reporter (with their permission).

## Security Guidance for Users

### Credential Protection
NinjArchi is designed to facilitate architecture documentation. **Never** include live secrets, API keys, or production passwords in your prompts or templates. We recommend using placeholders (e.g., `<SECRET_STORE_KEY>`) and managing actual secrets through platform-native tools (e.g., AWS Secrets Manager, Azure Key Vault).

### Data Sovereignty
When using `/ninjarchi.secure`, `/ninjarchi.ism`, or other AU-specific commands, ensure that your underlying LLM provider meets your data residency and classification requirements (e.g., IRAP-certified regions for PROTECTED data).

### Extension Security
Only install NinjArchi extensions from official sources or internal enterprise registries. Be cautious of modified versions that may contain unauthorized hooks or data exfiltration logic.

---

*Thank you for helping keep NinjArchi secure.*
