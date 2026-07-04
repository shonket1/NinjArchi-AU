import os
import json
import subprocess
import time
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError
import pytest

PORT = 3001
BASE_URL = f"http://localhost:{PORT}"
ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SERVER_SCRIPT = os.path.join(ROOT_DIR, "ninjarchi-showcase-app", "backend", "server.js")

@pytest.fixture(scope="module")
def node_server():
    # Start the real Node.js Express backend
    env = os.environ.copy()
    env["PORT"] = str(PORT)
    env["GEMINI_API_KEY"] = "dummy_key_for_testing"
    
    process = subprocess.Popen(
        ["node", SERVER_SCRIPT],
        env=env,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE
    )
    
    # Wait for the server to spin up
    max_retries = 20
    for _ in range(max_retries):
        try:
            urlopen(BASE_URL + "/api/dependency-matrix")
            break
        except (URLError, HTTPError):
            time.sleep(0.5)
    else:
        process.terminate()
        raise RuntimeError("Node server failed to start")
        
    yield process
    
    process.terminate()
    process.wait()

def test_path_traversal_command_id(node_server):
    url = f"{BASE_URL}/api/prompt/..%2F..%2F..%2F..%2F..%2F..%2Fetc%2Fpasswd"
    req = Request(url, method='GET')
    
    with pytest.raises(HTTPError) as excinfo:
        urlopen(req)
        
    # The Node server should return 404 since it appends .md and it doesn't exist in the commands dir
    assert excinfo.value.code == 404
    assert "not found" in excinfo.value.read().decode('utf-8')

def test_command_injection_execute(node_server):
    url = f"{BASE_URL}/api/execute"
    # Attempting command injection in the command ID
    data = json.dumps({
        "command": "chat; cat /etc/passwd",
        "projectContext": "",
        "useStrictMode": True,
        "chatHistory": []
    }).encode('utf-8')
    req = Request(url, data=data, method='POST')
    req.add_header('Content-Type', 'application/json')
    
    try:
        response = urlopen(req)
        body = response.read().decode('utf-8')
        assert "cat /etc/passwd" not in body
    except HTTPError as e:
        # A 500 error is fine if it fails gracefully because the mock LLM rejects or the command file is not found
        assert e.code in [404, 500]
