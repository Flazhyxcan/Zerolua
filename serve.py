from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os
os.chdir(Path(__file__).resolve().parent)
SimpleHTTPRequestHandler.extensions_map.update({'.wasm': 'application/wasm', '.js': 'text/javascript', '.lua': 'text/plain; charset=utf-8'})
print('Open http://127.0.0.1:8765/ (Ctrl+C to stop)', flush=True)
ThreadingHTTPServer(('127.0.0.1', 8765), SimpleHTTPRequestHandler).serve_forever()
