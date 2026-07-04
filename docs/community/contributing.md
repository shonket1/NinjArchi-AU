# Contributing to NinjArchi

Thank you for considering a contribution! NinjArchi is a fully open-source, community-driven project. All 67 commands, templates, hooks, and platform integrations are public and open for contribution.

---

## Ways to contribute

| Type | How |
|------|-----|
| Bug reports | Open a GitHub Issue with reproduction steps |
| New commands | Follow the [Adding New Frameworks guide](../guides/Adding_New_Frameworks.md) |
| Command improvements | Edit `ninjarchi-claude/commands/{command}.md` + matching template |
| Documentation | Improve any file in `docs/` or `ninjarchi-claude/docs/guides/` |
| Platform extensions | Improve Copilot, Amazon Q, Kiro, or Gemini output quality |
| Tests | Add test cases to `tests/test_integrity.py` |
| Regulatory accuracy | Correct or update framework references — always cite the source |

---

## Pull Request process

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes
4. Run tests: `python -m pytest tests/ -v` — all 148 tests must pass
5. Submit a Pull Request with a clear description of what changed and why

---

## Adding a new command

The full process is documented in [Adding New Frameworks](../guides/Adding_New_Frameworks.md). The summary:

1. Write the command prompt in `ninjarchi-claude/commands/{name}.md` (9-section pipeline format)
2. Write the output template in `ninjarchi-claude/templates/{name}-template.md`
3. Register the doc type code in `ninjarchi-claude/config/doc-types.mjs`
4. Write a man-page guide in `ninjarchi-claude/docs/guides/{name}.md`
5. Run the converter: `python scripts/converter.py` (generates Copilot, Amazon Q, Kiro, Gemini variants)
6. Run tests to confirm all integrity checks pass

---

## Regulatory accuracy

NinjArchi embeds live Australian Government framework requirements. If you spot an outdated citation, wrong clause number, or incorrect standard name:

- Open a GitHub Issue with the title `[Regulatory] {command}: {description of error}`
- Reference the official source (cyber.gov.au, finance.gov.au, oaic.gov.au, etc.)
- All regulatory corrections are prioritised — they have direct impact on users' compliance work

---

## Code of conduct

This project follows the [Contributor Covenant Code of Conduct](../../CODE_OF_CONDUCT.md). Be constructive, respectful, and evidence-based in all discussions.

---

## Questions?

Open a [GitHub Discussion](https://github.com/shonket1/ninjarchi/discussions) or a GitHub Issue. Every contribution — from a typo fix to a new compliance command — makes the Australian architecture community stronger.

**Built with ❤️ by the open-source community**
