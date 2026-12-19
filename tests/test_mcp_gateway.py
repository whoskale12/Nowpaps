import json
import os
import subprocess
import sys
import threading
import time
import unittest
from urllib.request import urlopen
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

class MCPGatewayIntegrationTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.fixture = subprocess.Popen([sys.executable, str(ROOT / "scripts/mcp_test_server.py")], stdout=subprocess.DEVNULL)
        env = os.environ.copy()
        env.update(MCP_SERVER_URL="http://127.0.0.1:9000/mcp", HOST="127.0.0.1", PORT="8001")
        cls.gateway = subprocess.Popen([sys.executable, str(ROOT / "server.py")], env=env, stdout=subprocess.DEVNULL)
        for _ in range(50):
            try:
                urlopen("http://127.0.0.1:8001/api/health", timeout=0.2).read()
                return
            except Exception:
                time.sleep(0.1)
        raise RuntimeError("gateway did not start")

    @classmethod
    def tearDownClass(cls):
        cls.gateway.terminate(); cls.fixture.terminate()
        cls.gateway.wait(timeout=3); cls.fixture.wait(timeout=3)

    def test_capability_negotiation(self):
        result = json.loads(urlopen("http://127.0.0.1:8001/api/mcp/capabilities").read())
        self.assertEqual(result["server"]["resources"]["subscribe"], True)
        self.assertEqual(result["resources"][0]["uri"], "demo://context")
        self.assertEqual(result["tools"], [])
        self.assertEqual(result["prompts"], [])

    def test_incremental_context_sse(self):
        response = urlopen("http://127.0.0.1:8001/api/context/stream?uri=demo%3A%2F%2Fcontext")
        stream = response.read().decode()
        self.assertIn("event: status", stream)
        self.assertIn("First incremental context chunk.", stream)
        self.assertIn("Second incremental context chunk.", stream)
        self.assertIn('"done": true', stream)

if __name__ == "__main__":
    unittest.main()
