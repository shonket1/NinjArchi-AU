import os
import subprocess
import pytest

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONVERTER_SCRIPT = os.path.join(ROOT_DIR, "scripts", "converter.py")

# Use au-privacy — a stable command that must always exist across all targets.
# (chat.md was removed before this test was written; the test reflected a stale name.)
_PROBE_CMD = "au-privacy"


def test_converter_e2e(tmp_path):
    """Converter exits 0 and produces output for all four targets (Gemini, Copilot, Amazon Q, Kiro)."""
    process = subprocess.run(
        ["python", CONVERTER_SCRIPT],
        cwd=ROOT_DIR,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE
    )

    assert process.returncode == 0, (
        f"Converter failed with exit code {process.returncode}.\n"
        f"stderr: {process.stderr.decode('utf-8', errors='replace')}"
    )

    # 1. Copilot — ninjarchi-{name}.prompt.md
    copilot_out = os.path.join(ROOT_DIR, "ninjarchi-copilot", "prompts",
                               f"ninjarchi-{_PROBE_CMD}.prompt.md")
    assert os.path.exists(copilot_out), \
        f"Copilot output missing: {copilot_out}"

    # 2. Gemini — {name}.toml
    gemini_out = os.path.join(ROOT_DIR, "ninjarchi-gemini", "commands", "ninjarchi",
                              f"{_PROBE_CMD}.toml")
    assert os.path.exists(gemini_out), \
        f"Gemini output missing: {gemini_out}"

    # 3. Amazon Q — ninjarchi-{name}.md
    q_out = os.path.join(ROOT_DIR, "ninjarchi-amazon-q", "prompts",
                         f"ninjarchi-{_PROBE_CMD}.md")
    assert os.path.exists(q_out), \
        f"Amazon Q output missing: {q_out}"

    # 4. Kiro — {name}.spec.md  (added in converter update)
    kiro_out = os.path.join(ROOT_DIR, "ninjarchi-kiro", "specs",
                            f"{_PROBE_CMD}.spec.md")
    assert os.path.exists(kiro_out), \
        f"Kiro output missing: {kiro_out}"


def test_converter_kiro_spec_count():
    """Every Claude command must produce a matching Kiro spec after conversion."""
    commands_dir = os.path.join(ROOT_DIR, "ninjarchi-claude", "commands")
    kiro_specs_dir = os.path.join(ROOT_DIR, "ninjarchi-kiro", "specs")

    if not os.path.isdir(commands_dir) or not os.path.isdir(kiro_specs_dir):
        pytest.skip("Commands or Kiro specs directory not found.")

    commands = {f.replace(".md", "") for f in os.listdir(commands_dir) if f.endswith(".md")}
    specs = {
        f.replace(".spec.md", "")
        for f in os.listdir(kiro_specs_dir)
        if f.endswith(".spec.md")
    }

    missing = commands - specs
    assert not missing, (
        f"These commands have no Kiro spec — re-run scripts/converter.py:\n"
        + "\n".join(sorted(missing))
    )

