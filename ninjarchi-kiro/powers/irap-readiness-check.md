# Power: IRAP Readiness Check

**Invoke when**: Checking whether an architecture design is ready for IRAP assessment.

---

## Readiness Checklist

### Data Classification
- [ ] Classification level defined (OFFICIAL / OFFICIAL:Sensitive / PROTECTED)
- [ ] All data stores labelled with classification
- **BLOCKER**: Classification not defined

### Network Segmentation
- [ ] Network diagram shows segmentation between zones
- [ ] Internet-facing systems in DMZ
- **BLOCKER**: No network segmentation described

### Encryption
- [ ] Encryption at rest (AES-256 minimum)
- [ ] Encryption in transit (TLS 1.3+)
- [ ] For PROTECTED: BYOK/EKM described
- **BLOCKER**: No encryption for PROTECTED data

### Access Control & Authentication
- [ ] MFA for all remote access
- [ ] Privileged access management (PAM) described
- [ ] RBAC and least privilege documented
- **WARNING**: MFA not described for admin access

### Audit & Logging
- [ ] Centralised logging / SIEM described
- [ ] Retention period stated (18 months minimum for PROTECTED)
- **WARNING**: No logging architecture described

### Patch Management
- [ ] Patch cadence: 48hrs critical, 2 weeks others
- **WARNING**: No patch management described

### Incident Response
- [ ] Incident runbook exists or planned
- [ ] ASD notification procedures described
- **BLOCKER**: No incident response for PROTECTED systems

---

## Output Format

```
IRAP Readiness — {System Name}
================================
Classification:    ✅/❌  {finding}
Network Segments:  ✅/⚠️  {finding}
Encryption:        ✅/❌  {finding}
Access Control:    ✅/⚠️  {finding}
Audit & Logging:   ✅/⚠️  {finding}
Patch Management:  ✅/⚠️  {finding}
Incident Response: ✅/❌  {finding}

Blockers: {n} | Warnings: {n}

Run /ninjarchi.ism for the full ISM/IRAP assessment artifact.
```
