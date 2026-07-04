import sys
import os
import json
from unittest.mock import MagicMock, patch

# Mock google.genai before importing server
sys.modules['google'] = MagicMock()
sys.modules['google.genai'] = MagicMock()

from ninjarchi_ui.server import NinjarchiUIHandler

def test_do_get_api_schemas(tmp_path):
    """Test the /api/schemas GET endpoint."""

    # Create some dummy YAML files
    yaml_dir = tmp_path / "schemas"
    yaml_dir.mkdir()

    valid_yaml = yaml_dir / "test1.yaml"
    valid_yaml.write_text("name: Test Schema 1\nversion: 1.0\n")

    valid_yaml2 = yaml_dir / "test2.yaml"
    valid_yaml2.write_text("name: Test Schema 2\ntype: object\n")

    invalid_yaml = yaml_dir / "invalid.yaml"
    invalid_yaml.write_text("name: [unclosed list\n  - invalid")

    # Create a mock request and response
    mock_request = MagicMock()
    mock_client_address = ('127.0.0.1', 12345)
    mock_server = MagicMock()

    with patch("ninjarchi_ui.server.SCHEMAS_DIR", str(yaml_dir)):
        # We need to mock SimpleHTTPRequestHandler.__init__ to avoid it trying to do networking stuff
        with patch("http.server.SimpleHTTPRequestHandler.__init__", return_value=None):
            handler = NinjarchiUIHandler(mock_request, mock_client_address, mock_server)
            handler.path = "/api/schemas"

            # Mock the response writing methods
            handler.send_response = MagicMock()
            handler.send_header = MagicMock()
            handler.end_headers = MagicMock()
            handler.wfile = MagicMock()

            # Call the method
            handler.do_GET()

            # Verifications
            handler.send_response.assert_called_once_with(200)
            handler.send_header.assert_any_call('Content-type', 'application/json')
            handler.end_headers.assert_called_once()

            # Get the data written to wfile
            handler.wfile.write.assert_called_once()
            written_data = handler.wfile.write.call_args[0][0]

            # Parse the JSON response
            response_json = json.loads(written_data.decode('utf-8'))

            # We should have 2 schemas, ignoring the invalid one
            assert len(response_json) == 2

            # Sort the output since glob order isn't guaranteed
            names = sorted([s.get("name") for s in response_json])
            assert names == ["Test Schema 1", "Test Schema 2"]
