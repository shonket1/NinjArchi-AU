import pytest
import json
from ninjarchi_core.parser import NinjarchiParser

def test_load_agent_missing_schema(tmp_path):
    """Test load_agent raises ValueError when agent_schema is not provided."""
    command_schema_path = tmp_path / "command_schema.json"
    command_schema_path.write_text(json.dumps({}))

    parser = NinjarchiParser(command_schema_path=str(command_schema_path))

    with pytest.raises(ValueError, match="Agent schema path was not provided to the parser."):
        parser.load_agent("dummy_agent.yaml")
