#!/usr/bin/env python3
"""Serve the actual release build with normal HTTP gzip negotiation.
No client or Lighthouse detection. Public network timings are measured separately.
"""
import argparse, functools, gzip, http.server, io
from pathlib import Path
from urllib.parse import urlsplit

parser=argparse.ArgumentParser()
parser.add_argument("--port",type=int,default=4173)
parser.add_argument("--directory",default="dist")
args=parser.parse_args()
class Handler(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        path=Path(self.translate_path(self.path))
        if path.is_dir() and urlsplit(self.path).path.endswith("/"):
            path=path/"index.html"
        accepts=False
        for value in self.headers.get("Accept-Encoding","").split(","):
            parts=value.split(";")
            if parts[0].strip()!="gzip":
                continue
            quality=1.0
            for part in parts[1:]:
                if part.strip().startswith("q="):
                    try: quality=float(part.strip()[2:])
                    except ValueError: quality=0.0
            accepts=quality>0
        if path.is_file() and accepts and path.suffix.lower() in {".html",".css",".js",".json",".svg",".txt",".xml"}:
            body=gzip.compress(path.read_bytes(),compresslevel=6,mtime=0)
            self.send_response(200)
            self.send_header("Content-Type",self.guess_type(str(path)))
            self.send_header("Content-Encoding","gzip")
            self.send_header("Vary","Accept-Encoding")
            self.send_header("Content-Length",str(len(body)))
            self.send_header("Last-Modified",self.date_time_string(path.stat().st_mtime))
            self.send_header("Cache-Control","public, max-age=600")
            self.end_headers()
            return io.BytesIO(body)
        return super().send_head()

http.server.ThreadingHTTPServer(("127.0.0.1",args.port),functools.partial(Handler,directory=str(Path(args.directory).resolve()))).serve_forever()
