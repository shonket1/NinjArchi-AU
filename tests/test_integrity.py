import os
import pytest

# Paths relative to the root of the repository
COMMANDS_DIR = os.path.join("ninjarchi-claude", "commands")
DOCS_DIR = os.path.join("docs", "guides")
TEMPLATES_DIR = os.path.join("ninjarchi-claude", "templates")

# Commands that are purely utilities and do not require formal man-page documentation
DOCS_EXCEPTIONS = [
    "init.md", 
    "onboard.md", 
    "customize.md", 
    "docs-site.md",
    "theme-manager.md"
]

def get_commands():
    """Helper to fetch all command filenames."""
    if not os.path.exists(COMMANDS_DIR):
        pytest.skip(f"Commands directory not found: {COMMANDS_DIR}")
    return [f for f in os.listdir(COMMANDS_DIR) if f.endswith(".md")]

class TestStructuralIntegrity:
    
    def test_command_directory_exists(self):
        """Validates that the primary Claude command directory exists."""
        assert os.path.exists(COMMANDS_DIR), "Primary command directory is missing!"

    def test_docs_directory_exists(self):
        """Validates that the documentation directory exists."""
        assert os.path.exists(DOCS_DIR), "Documentation directory is missing!"

    @pytest.mark.parametrize("command_file", get_commands())
    def test_command_has_documentation(self, command_file):
        """
        Validates that every single command has a corresponding documentation guide.
        If a new command is added to the system, it MUST have a man page in docs/guides/.
        """
        if command_file in DOCS_EXCEPTIONS:
            pytest.skip(f"Command {command_file} is a known utility exception.")
            
        doc_path = os.path.join(DOCS_DIR, command_file)
        
        # Some legacy documentation might use a different prefix, but we enforce 1:1 mapping for modern commands
        assert os.path.exists(doc_path), f"Missing documentation! The command '{command_file}' does not have a corresponding guide at '{doc_path}'."

    def test_no_deprecated_apra_ghosts(self):
        """
        Validates that legacy APRA commands (CPS 232, CPS 234) have been 
        successfully purged in favor of the Tier 10 (Regulated Industry) CPS 230 standard.
        """
        ghosts = ["cps-232.md", "cps-234.md"]
        
        for ghost in ghosts:
            ghost_path = os.path.join(COMMANDS_DIR, ghost)
            assert not os.path.exists(ghost_path), f"Deprecated ghost file detected: {ghost_path}. Please purge."



class TestGhostCrossReferences:
    """
    Validates that deleted command references (na.cps-234, na.cps-232, na.dpia)
    do not appear anywhere in the active command prompts.
    Prevents broken cross-references that would confuse LLMs and users.
    """

    GHOST_PATTERNS = [
        "na.cps-234",
        "na.cps-232",
        "na.dpia",
        "cps-230/234",   # slash notation — cps-234 is deleted
    ]

    def test_no_ghost_cps234_crossrefs(self):
        """No command file should reference the deleted na.cps-234 command."""
        violations = []
        if not os.path.exists(COMMANDS_DIR):
            pytest.skip("Commands directory not found")
        for fname in os.listdir(COMMANDS_DIR):
            if not fname.endswith(".md"):
                continue
            fpath = os.path.join(COMMANDS_DIR, fname)
            content = open(fpath, encoding="utf-8").read()
            for pattern in self.GHOST_PATTERNS:
                if pattern in content:
                    violations.append(f"{fname}: contains '{pattern}'")
        assert not violations, (
            "Ghost cross-reference(s) to deleted commands found:\n"
            + "\n".join(violations)
        )


class TestRegulatoryAccuracy:
    """
    Validates that known-correct regulatory citations appear correctly
    and known-wrong phrasings have been purged from command prompts.
    These are the two CRITICAL findings from the audit.
    """

    def _read_command(self, filename):
        path = os.path.join(COMMANDS_DIR, filename)
        if not os.path.exists(path):
            pytest.skip(f"Command file not found: {path}")
        return open(path, encoding="utf-8").read()

    def test_au_ai_ethics_privacy_act_name(self):
        """au-ai-ethics.md must cite 'Privacy Act 1988' not 'Privacy Act 2024'."""
        content = self._read_command("au-ai-ethics.md")
        assert "Privacy Act 2024" not in content, (
            "au-ai-ethics.md still contains the non-existent 'Privacy Act 2024'. "
            "Correct name is 'Privacy Act 1988 (Cth)'."
        )
        assert "Privacy Act 1988" in content, (
            "au-ai-ethics.md does not contain the correct 'Privacy Act 1988 (Cth)'."
        )

    def test_pia_adm_rules_not_enacted(self):
        """au-pia.md must not claim December 2026 ADM rules are already 'enacted'."""
        content = self._read_command("au-pia.md")
        bad_phrases = [
            "newly enacted December 2026",
            "enacted December 2026",
            "enacted Dec 2026"
        ]
        for phrase in bad_phrases:
            assert phrase not in content, (
                f"au-pia.md contains '{phrase}'. "
                "December 2026 ADM transparency rules are proposed, not enacted."
            )

    def test_au_privacy_correct_act_name(self):
        """au-privacy.md must use 'Privacy Act 1988' as the primary legislation name."""
        content = self._read_command("au-privacy.md")
        assert "Privacy Act 1988" in content, (
            "au-privacy.md does not reference 'Privacy Act 1988 (Cth)'."
        )

    def test_pia_correct_act_name(self):
        """au-pia.md must cite 'Privacy Act 1988 (Cth)', not a non-existent year."""
        content = self._read_command("au-pia.md")
        assert "Privacy Act 2024" not in content, (
            "au-pia.md still contains the non-existent 'Privacy Act 2024'. "
            "Correct name is 'Privacy Act 1988 (Cth)'."
        )
        assert "Privacy Act 1988" in content, (
            "au-pia.md does not cite 'Privacy Act 1988 (Cth)' correctly."
        )


class TestCommandAliases:
    """
    Validates that the start.md navigator decision tree uses correct command names.
    Broken aliases cause 'command not found' errors for new users.
    """

    def test_start_md_command_aliases(self):
        """start.md decision tree must use correct /ninjarchi.au-dta and /ninjarchi.cps-230 slash commands."""
        path = os.path.join(COMMANDS_DIR, "start.md")
        if not os.path.exists(path):
            pytest.skip("start.md not found")
        content = open(path, encoding="utf-8").read()

        # These were the previously broken aliases (before the fix)
        assert "/ninjarchi.dta" not in content, (
            "start.md uses incorrect alias '/ninjarchi.dta'. Correct name is '/ninjarchi.au-dta'."
        )
        assert "/ninjarchi.cps230" not in content, (
            "start.md uses incorrect alias '/ninjarchi.cps230'. Correct name is '/ninjarchi.cps-230'."
        )
        # These are the correct aliases that must be present
        assert "/ninjarchi.au-dta" in content, (
            "start.md does not contain the correct '/ninjarchi.au-dta' command."
        )
        assert "/ninjarchi.cps-230" in content, (
            "start.md does not contain the correct '/ninjarchi.cps-230' command."
        )


class TestDocTypesConsistency:
    """
    Validates that doc-types.mjs MULTI_INSTANCE_TYPES only references
    type codes that are defined in the DOC_TYPES map.
    Orphaned entries cause validate-nrc-filename.mjs to silently ignore files.
    """

    def test_no_orphaned_multi_instance_types(self):
        """
        Parse doc-types.mjs and assert MULTI_INSTANCE_TYPES entries are
        all valid DOC_TYPES keys. Checks the JS source as a text file.
        """
        import re
        doc_types_path = os.path.join("ninjarchi-claude", "config", "doc-types.mjs")
        if not os.path.exists(doc_types_path):
            pytest.skip("doc-types.mjs not found")

        content = open(doc_types_path, encoding="utf-8").read()

        # Extract keys from DOC_TYPES block (lines like  'KEY': { ... })
        doc_type_keys = set(re.findall(r"'([A-Z0-9\-]+)'\s*:", content))

        # Extract entries from MULTI_INSTANCE_TYPES Set (quoted strings)
        multi_match = re.search(
            r"MULTI_INSTANCE_TYPES\s*=\s*new Set\(\[(.*?)\]\)",
            content,
            re.DOTALL,
        )
        assert multi_match, "Could not locate MULTI_INSTANCE_TYPES in doc-types.mjs"
        multi_block = multi_match.group(1)
        multi_keys = set(re.findall(r"'([A-Z0-9\-]+)'", multi_block))

        orphans = multi_keys - doc_type_keys
        assert not orphans, (
            f"MULTI_INSTANCE_TYPES contains keys not in DOC_TYPES: {orphans}. "
            "Either add them to DOC_TYPES or remove from MULTI_INSTANCE_TYPES."
        )


class TestAIAFAccuracy:
    """
    Guards the AIAF command against reverting to incorrect 'mandatory for all NCCEs'
    language (the framework is guidance + policy, not a direct mandate of the AIAF doc itself).
    Also guards against reintroducing incorrect cornerstone names.
    """
    def test_aiaf_no_simple_mandatory_claim(self):
        """au-aiaf.md must not flatly claim AIAF is 'mandatory for all NCCEs' without nuance."""
        path = os.path.join(COMMANDS_DIR, "au-aiaf.md")
        if not os.path.exists(path):
            pytest.skip("au-aiaf.md not found")
        content = open(path, encoding="utf-8").read()
        # The old incorrect phrasing - now replaced with nuanced description
        assert "mandatory for all NCCEs" not in content, (
            "au-aiaf.md contains the unqualified 'mandatory for all NCCEs' claim. "
            "The AIAF itself is guidance; the *Policy for responsible use of AI* "
            "is mandatory for NCCEs. Use precise language."
        )

    def test_aiaf_correct_cornerstone_count(self):
        """au-aiaf.md must describe 4 Cornerstones (the current AIAF structure)."""
        path = os.path.join(COMMANDS_DIR, "au-aiaf.md")
        if not os.path.exists(path):
            pytest.skip("au-aiaf.md not found")
        content = open(path, encoding="utf-8").read()
        # Count numbered cornerstones (lines like "1. **...**" or "**1.**")
        import re
        cornerstones = re.findall(r"^\s*\d+\.\s+\*\*", content, re.MULTILINE)
        assert len(cornerstones) >= 4, (
            f"au-aiaf.md has {len(cornerstones)} numbered items - expected at least 4 Cornerstones. "
            "Verify the AIAF Cornerstone list has not been truncated."
        )


class TestDSSCriteriaCount:
    """
    Guards that the DTA Digital Service Standard is cited with 10 criteria (v2.0),
    not 14 (v1.0). The Kiro compliance-reference skill and au-dta command must agree.
    """

    def test_au_dta_cites_10_criteria(self):
        """au-dta.md must reference 10 criteria (DSS v2.0), not 14 (DSS v1.0)."""
        path = os.path.join(COMMANDS_DIR, "au-dta.md")
        if not os.path.exists(path):
            pytest.skip("au-dta.md not found")
        content = open(path, encoding="utf-8").read()
        assert "14 criteria" not in content.lower() and "14-point" not in content.lower(), (
            "au-dta.md references 14 criteria — DSS v2.0 has 10. "
            "Remove or correct the '14' reference."
        )
        assert "10" in content, (
            "au-dta.md does not appear to mention 10 criteria for DSS v2.0."
        )

    def test_kiro_compliance_skill_dss_criteria(self):
        """aus-compliance-reference/SKILL.md must list 10 DSS criteria, not 14."""
        path = os.path.join("ninjarchi-kiro", "skills", "aus-compliance-reference", "SKILL.md")
        if not os.path.exists(path):
            pytest.skip("aus-compliance-reference/SKILL.md not found")
        content = open(path, encoding="utf-8").read()
        assert "14 Criteria" not in content and "14 criteria" not in content, (
            "aus-compliance-reference/SKILL.md still says '14 Criteria'. "
            "DSS v2.0 has 10. Update the heading and table."
        )


class TestKiroOutputSync:
    """
    Guards that the Kiro specs directory stays in sync with the Claude commands.
    Each command must have a corresponding .spec.md after converter runs.
    """

    KIRO_SPECS_DIR = os.path.join("ninjarchi-kiro", "specs")

    def test_kiro_specs_directory_exists(self):
        """ninjarchi-kiro/specs/ must exist (Kiro is a supported target)."""
        assert os.path.isdir(self.KIRO_SPECS_DIR), (
            f"Kiro specs directory not found: {self.KIRO_SPECS_DIR}. "
            "Run scripts/converter.py to generate specs."
        )

    @pytest.mark.parametrize("command_file", [
        f for f in os.listdir(COMMANDS_DIR) if f.endswith(".md")
    ] if os.path.exists(COMMANDS_DIR) else [])
    def test_kiro_spec_exists_for_command(self, command_file):
        """Every Claude command must have a corresponding Kiro .spec.md file."""
        spec_name = command_file.replace(".md", ".spec.md")
        spec_path = os.path.join(self.KIRO_SPECS_DIR, spec_name)
        assert os.path.exists(spec_path), (
            f"Missing Kiro spec for command '{command_file}'. "
            f"Expected: {spec_path}. Re-run scripts/converter.py."
        )


class TestCrossPlatformConsistency:
    """
    Guards that au-privacy (the reference command) is consistent across all
    output platforms — Claude source, Copilot, Amazon Q, and Kiro.
    All must cite Privacy Act 1988 correctly.
    """

    PLATFORMS = {
        "Claude":    os.path.join(COMMANDS_DIR, "au-privacy.md"),
        "Copilot":   os.path.join("ninjarchi-copilot", "prompts", "ninjarchi-au-privacy.prompt.md"),
        "Amazon Q":  os.path.join("ninjarchi-amazon-q", "prompts", "ninjarchi-au-privacy.md"),
        "Kiro":      os.path.join("ninjarchi-kiro", "specs", "au-privacy.spec.md"),
    }

    def test_au_privacy_cites_1988_across_all_platforms(self):
        """au-privacy must cite 'Privacy Act 1988' on all output platforms."""
        failures = []
        for platform, path in self.PLATFORMS.items():
            if not os.path.exists(path):
                continue  # platform not yet generated — skip rather than fail
            content = open(path, encoding="utf-8").read()
            if "Privacy Act 1988" not in content:
                failures.append(f"{platform} ({path})")
        assert not failures, (
            "The following platform outputs do not cite 'Privacy Act 1988':\n"
            + "\n".join(failures)
        )
