from http.server import HTTPServer, BaseHTTPRequestHandler

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send.response(200)
        self.end_headers()
        self.wfile.write(b"No to Digital ID")

        HTTPServer(("localhost", 8000)), Handler).serve_forever()