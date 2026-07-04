import pytest

# ninjarchi_core.compiler was removed in the dead-code cleanup (audit Round 4).
# The real build engine is scripts/converter.py, tested by test_converter_e2e.py.
# This file is kept as a tombstone so git history explains the removal.

@pytest.mark.skip(reason=(
    "ninjarchi_core.compiler was deleted during dead-code cleanup. "
    "The real compiler is scripts/converter.py — see tests/test_converter_e2e.py."
))
def test_compile_all_empty_commands_dir():
    """Placeholder — original test imported ninjarchi_core.compiler (now deleted)."""
    pass
