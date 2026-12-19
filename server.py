#!/usr/bin/env python3
"""Threaded HTTP gateway that streams MCP resource context to browsers."""
import json, os, threading, time, urllib.error, urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

PROTOCOL_VERSION = "2025-03-26"

class MCPError(Exception):
    pass

class MCPClient:
    def __init__(self, url, api_key="", timeout=15):
        self.url, self.api_key, self.timeout = url, api_key, timeout
        self.session_id, self._id, self.capabilities = None, 0, {}
        self._lock = threading.Lock()

    def _request(self, method, params=None, notification=False):
        with self._lock:
            self._id += 1
            request_id = self._id
        payload = {"jsonrpc": "2.0", "method": method}
        if not notification:
            payload["id"] = request_id
        if params is not None:
            payload["params"] = params
        headers = {"Content-Type": "application/json", "Accept": "application/json, text/event-stream"}
        if self.api_key:
            headers["Authorization"] = "Bearer " + self.api_key
        if self.session_id:
            headers["Mcp-Session-Id"] = self.session_id
        req = urllib.request.Request(self.url, data=json.dumps(payload).encode(), headers=headers, method="POST")
        last_error = None
        for attempt in range(3):
            try:
                with urllib.request.urlopen(req, timeout=self.timeout) as response:
                    sid = response.headers.get("Mcp-Session-Id")
                    if sid:
                        self.session_id = sid
                    content_type = response.headers.get("Content-Type", "")
                    data = response.read().decode("utf-8")
                if notification:
                    return None
                for message in self._decode_response(data, content_type):
                    if message.get("id") == request_id:
                        if "error" in message:
                            raise MCPError("MCP JSON-RPC error: " + json.dumps(message["error"]))
                        return message.get("result", {})
                raise MCPError("MCP response did not contain matching JSON-RPC id")
            except (urllib.error.URLError, TimeoutError, OSError) as exc:
                last_error = exc
                if attempt < 2:
                    time.sleep(min(0.25 * (2 ** attempt), 2))
        raise MCPError("MCP request failed after retries: " + str(last_error))

    @staticmethod
    def _decode_response(data, content_type):
        if "text/event-stream" not in content_type:
            try:
                value = json.loads(data)
                return value if isinstance(value, list) else [value]
            except json.JSONDecodeError as exc:
                raise MCPError("Invalid MCP JSON response") from exc
        messages = []
        for event in data.replace("\r\n", "\n").split("\n\n"):
            lines = [line[5:].lstrip() for line in event.splitlines() if line.startswith("data:")]
            if lines:
                try:
                    messages.append(json.loads("\n".join(lines)))
                except json.JSONDecodeError as exc:
                    raise MCPError("Invalid JSON in MCP SSE event") from exc
        return messages

    def initialize(self):
        result = self._request("initialize", {"protocolVersion": PROTOCOL_VERSION, "capabilities": {},
            "clientInfo": {"name": "nowpaps-mcp-gateway", "version": "1.0.0"}})
        if result.get("protocolVersion") != PROTOCOL_VERSION:
            raise MCPError("Unsupported MCP protocol version: " + str(result.get("protocolVersion")))
        self.capabilities = result.get("capabilities", {})
        self._request("notifications/initialized", notification=True)
        return result

    def list_capabilities(self):
        result = {}
        for key, method in (("tools", "tools/list"), ("resources", "resources/list"), ("prompts", "prompts/list")):
            result[key] = self._request(method, {}).get(key, []) if key in self.capabilities else []
        return result

    def read_resource(self, uri):
        return self._request("resources/read", {"uri": uri})

_client, _client_lock = None, threading.Lock()
def get_client():
    global _client
    url = os.environ.get("MCP_SERVER_URL", "").strip()
    if not url:
        raise MCPError("MCP_SERVER_URL is not configured")
    with _client_lock:
        key = os.environ.get("MCP_API_KEY", "")
        if _client is None or _client.url != url or _client.api_key != key:
            _client = MCPClient(url, key, float(os.environ.get("MCP_TIMEOUT_SECONDS", "15")))
        return _client


class Handler(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        print("[%s] %s" % (self.log_date_time_string(), fmt % args))

    def _json(self, status, value):
        body = json.dumps(value).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/health":
            return self._json(200, {"ok": True, "mcpConfigured": bool(os.environ.get("MCP_SERVER_URL"))})
        if parsed.path == "/api/mcp/capabilities":
            try:
                client = get_client()
                client.initialize()
                return self._json(200, {"server": client.capabilities, **client.list_capabilities()})
            except Exception as exc:
                return self._json(502, {"error": str(exc)})
        if parsed.path == "/api/context/stream":
            uri = parse_qs(parsed.query).get("uri", [""])[0]
            if not uri:
                return self._json(400, {"error": "uri query parameter is required"})
            return self._stream_context(uri)
        return self._json(404, {"error": "not found"})

    def _stream_context(self, uri):
        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream; charset=utf-8")
        self.send_header("Cache-Control", "no-cache, no-transform")
        self.send_header("X-Accel-Buffering", "no")
        self.send_header("Connection", "keep-alive")
        self.end_headers()

        def emit(event, data):
            self.wfile.write(("event: %s\ndata: %s\n\n" % (event, json.dumps(data))).encode())
            self.wfile.flush()

        try:
            client = get_client()
            client.initialize()
            emit("status", {"state": "connected", "protocolVersion": PROTOCOL_VERSION})
            contents = client.read_resource(uri).get("contents", [])
            if not contents:
                emit("context", {"uri": uri, "text": "", "index": 0, "done": True})
            for index, content in enumerate(contents):
                emit("context", {"uri": content.get("uri", uri), "mimeType": content.get("mimeType"),
                    "text": content.get("text", ""), "blob": content.get("blob"),
                    "index": index, "done": index == len(contents) - 1})
            emit("done", {"ok": True})
        except (BrokenPipeError, ConnectionResetError):
            return
        except Exception as exc:
            try:
                emit("error", {"error": str(exc), "retryable": True})
            except (BrokenPipeError, ConnectionResetError):
                pass

if __name__ == "__main__":
    host, port = os.environ.get("HOST", "127.0.0.1"), int(os.environ.get("PORT", "8000"))
    server = ThreadingHTTPServer((host, port), Handler)
    print("NOWPAPS MCP gateway listening at http://%s:%d" % (host, port))
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()

