import os
import json
from io import BytesIO
from unittest.mock import MagicMock, patch
from ninjarchi_ui.server import NinjarchiUIHandler

def test_ui_handler_missing_gemini_api_key():
    handler = NinjarchiUIHandler.__new__(NinjarchiUIHandler)
    handler.path = '/api/generate'

    payload = {
        'command_id': 'chat',
        'context_folder': '',
        'inputs': {}
    }
    post_data = json.dumps(payload).encode('utf-8')

    handler.headers = {'Content-Length': str(len(post_data))}
    handler.rfile = BytesIO(post_data)
    handler.send_error = MagicMock()

    with patch.dict('os.environ', {}, clear=True):
        handler.do_POST()

    handler.send_error.assert_called_once_with(500, "GEMINI_API_KEY environment variable is not set.")
