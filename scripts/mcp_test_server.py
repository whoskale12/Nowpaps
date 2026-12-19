#!/usr/bin/env python3
"""Deterministic MCP Streamable HTTP fixture for local gateway testing."""
import json
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

CAPS = {"tools": {}, "resources": {"subscribe": True, "listChanged": True}, "prompts": {"listChanged": True}}
RESOURCE = [{"uri": "demo://context/1", "mimeType": "text/plain", "text": "First incremental context chunk."},
            {"uri": "demo://context/2", "mimeType": "text/plain", "text": "Second incremental context chunk."}]

class Handler(BaseHTTPRequestHandler):
    def do_POST(self):
        request = json.loads(self.rfile.read(int(self.headers.get("Content-Length", "0"))))
        method, params = request.get("method"), request.get("params", {})
        if method == "notifications/initialized":
            self.send_response(202)
            self.end_headers()
            return
        result = None
        if method == "initialize":
            result = {"protocolVersion": request["params"]["protocolVersion"], "capabilities": CAPS,
                      "serverInfo": {"name": "local-mcp-fixture", "version": "1.0"}}
        elif method == "tools/list": result = {"tools": []}
        elif method == "resources/list": result = {"resources": [{"uri": "demo://context", "name": "Demo context"}]}
        elif method == "prompts/list": result = {"prompts": []}
        elif method == "resources/read": result = {"contents": RESOURCE}
        else:
            result = None
        response = {"jsonrpc": "2.0", "id": request.get("id"), "result": result}
        body = json.dumps(response).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", 9000), Handler)
    print("MCP test fixture listening at http://127.0.0.1:9000/mcp")
    server.serve_forever()
