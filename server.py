"""Server lokal Photo Booth (Python 3, tanpa library tambahan).

Menyajikan web photo booth dan menyimpan hasil (GIF, strip, foto) agar QR
bisa dibuka dari HP yang terhubung ke Wi-Fi yang sama.

Jalankan:  python3 server.py [port]      (default 8000)
Buka di komputer: http://localhost:PORT  (kamera butuh localhost/https)
"""
import base64, http.server, json, os, secrets, socket, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(ROOT, "data")
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
MAX_BODY = 40_000_000


def lan_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("10.255.255.255", 1))
        return s.getsockname()[0]
    except OSError:
        return "127.0.0.1"
    finally:
        s.close()


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=ROOT, **k)

    def send_json(self, obj, code=200):
        body = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        path = self.path.split("?")[0]
        if path == "/api/ping":
            return self.send_json({"ok": True, "lan": f"http://{lan_ip()}:{PORT}"})
        if path.startswith("/api/session/"):
            sid = os.path.basename(path)
            f = os.path.join(DATA, sid, "session.json")
            if not os.path.isfile(f):
                return self.send_json({"error": "tidak ditemukan"}, 404)
            with open(f, encoding="utf-8") as fh:
                return self.send_json(json.load(fh))
        return super().do_GET()

    def do_POST(self):
        if self.path != "/api/session":
            return self.send_json({"error": "tidak ada"}, 404)
        n = int(self.headers.get("Content-Length", 0))
        if n <= 0 or n > MAX_BODY:
            return self.send_json({"error": "ukuran tidak valid"}, 413)
        try:
            d = json.loads(self.rfile.read(n))
            sid = secrets.token_hex(4)
            folder = os.path.join(DATA, sid)
            os.makedirs(folder)
            def save(name, b64):
                with open(os.path.join(folder, name), "wb") as fh:
                    fh.write(base64.b64decode(b64))
                return f"/data/{sid}/{name}"
            sess = {
                "gif": save("gif.gif", d["gif"]),
                "strip": save("strip.png", d["strip"]),
                "halves": [save(f"strip-{i+1}.png", h) for i, h in enumerate(d.get("halves", [])[:2])],
                "photos": [save(f"foto-{i+1}.jpg", p) for i, p in enumerate(d["photos"][:4])],
            }
            with open(os.path.join(folder, "session.json"), "w", encoding="utf-8") as fh:
                json.dump(sess, fh)
            self.send_json({"id": sid})
        except (KeyError, ValueError, TypeError):
            self.send_json({"error": "data tidak valid"}, 400)


if __name__ == "__main__":
    os.makedirs(DATA, exist_ok=True)
    print(f"Photo Booth berjalan.\n  Komputer : http://localhost:{PORT}\n  HP (Wi-Fi sama): http://{lan_ip()}:{PORT}")
    http.server.ThreadingHTTPServer(("0.0.0.0", PORT), Handler).serve_forever()
