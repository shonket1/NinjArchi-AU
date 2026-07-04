# Migration Guide: Amazon Q Developer → Kiro

> **Guide Origin**: Official | **NinjArchi Version**: v5.0

Amazon Q Developer IDE plugins reach **end-of-support on 30 April 2027**. Kiro is Amazon's next-generation agentic IDE built for spec-driven development — it includes everything Q Developer had, plus Specs, Hooks, and Steering files.

---

## Key Dates

| Date | Event |
|------|-------|
| 30 April 2026 | Amazon Q Developer end-of-support announced |
| 15 May 2026 | New Q Developer signups blocked |
| 30 April 2027 | Full end-of-support for Q Developer IDE plugins |

---

## Migration Checklist

### Phase 1: Immediate (Now – May 2026)
- [ ] Download and install Kiro from https://kiro.dev
- [ ] Open your existing project in Kiro
- [ ] Run `/ninjarchi.init` to create the NinjArchi workspace
- [ ] Test core commands: `/ninjarchi.strategy`, `/ninjarchi.sbc`, `/ninjarchi.analyze`
- [ ] Copy `ninjarchi-kiro/steering/steering.md` to your project root and customise it

### Phase 2: Short-term (May – August 2026)
- [ ] Migrate all new projects to Kiro
- [ ] Create a `steering.md` file for each regulated project
- [ ] Set up Kiro Hooks (e.g., auto-run `/ninjarchi.analyze` on commit)
- [ ] Train team on Spec-driven development with NinjArchi
- [ ] Review the [Kiro Cheat Sheet](kiro-cheat-sheet.md) with your team

### Phase 3: Full Transition (September 2026 – April 2027)
- [ ] Migrate all active projects from Q Developer to Kiro
- [ ] Update internal runbooks to reference Kiro
- [ ] Test regulated workflows (IRAP, SOCI, CPS 230, TGA-SaMD) in Kiro
- [ ] Archive or retire Q Developer IDE plugins

---

## What's Different in Kiro

| Q Developer | Kiro Equivalent |
|-------------|-----------------|
| Chat-based prompts | Chat + **Specs** (structured, multi-step) |
| Manual context management | **Steering files** (persistent project context) |
| Manual command chaining | **Hooks** (automated triggers on save/commit) |
| Single agent | **Custom Subagents** (specialised roles) |
| `@workspace` references | Native workspace awareness via Specs |

---

## NinjArchi Commands — Unchanged

All NinjArchi slash commands work identically in Kiro. Your existing project artifacts (all `NRC-*` files) are fully compatible with no changes required.

---

## Key Benefits After Migration

- **Spec-driven development**: Far more powerful than Q Developer chat for complex compliance workflows
- **Persistent project context**: Steering files mean Kiro always knows your sovereignty constraints, data classification, and procurement rules
- **Automated quality gates**: Hooks eliminate the need to remember to run `/ninjarchi.analyze`
- **Better integration**: Custom Subagents for IRAP, SOCI, CPS 230, TGA-SaMD workflows

---

## Support

- **AWS migration support**: Contact your AWS account team
- **NinjArchi support**: See the `ninjarchi-kiro/` directory for full documentation
- **Kiro**: https://kiro.dev
