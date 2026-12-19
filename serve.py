#!/usr/bin/env python3
"""Static server with HTTP Range support (needed for seeking in <audio>)."""
import os, re, sys, urllib.error, urllib.parse, urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None

class H(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path.startswith('/ytmusic?'):
            return self.ytmusic()
        super().do_GET()

    def ytmusic(self):
        """YouTube Music can't open an unsaved playlist from video ids; youtube.com can.
        Ask it for the playlist id and forward to the same playlist on YouTube Music."""
        q = urllib.parse.parse_qs(urllib.parse.urlsplit(self.path).query)
        ids = [i for i in q.get('ids', [''])[0].split(',') if re.fullmatch(r'[\w-]{11}', i)][:50]
        if not ids:
            self.send_error(400); return
        lst = ''
        try:
            urllib.request.build_opener(NoRedirect).open(
                'https://www.youtube.com/watch_videos?video_ids=' + ','.join(ids), timeout=5)
        except urllib.error.HTTPError as e:
            loc = e.headers.get('Location') or ''
            lst = urllib.parse.parse_qs(urllib.parse.urlsplit(loc).query).get('list', [''])[0]
        except OSError:
            pass
        self.send_response(302)
        self.send_header('Location', 'https://music.youtube.com/watch?v=' + ids[0]
                         + ('&list=' + lst if re.fullmatch(r'[\w-]+', lst) else ''))
        self.end_headers()

    def send_head(self):
        rng = self.headers.get('Range')
        path = self.translate_path(self.path)
        if not rng or not os.path.isfile(path):
            return super().send_head()
        m = re.match(r'bytes=(\d*)-(\d*)', rng)
        size = os.path.getsize(path)
        start = int(m.group(1)) if m.group(1) else 0
        end = int(m.group(2)) if m.group(2) else size - 1
        end = min(end, size - 1)
        if start > end:
            self.send_error(416); return None
        f = open(path, 'rb'); f.seek(start)
        self.send_response(206)
        self.send_header('Content-Type', self.guess_type(path))
        self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
        self.send_header('Content-Length', str(end - start + 1))
        self.end_headers()
        self._left = end - start + 1
        return f

    def copyfile(self, src, dst):
        left = getattr(self, '_left', None)
        self._left = None
        try:
            if left is None:
                return super().copyfile(src, dst)
            while left > 0:
                b = src.read(min(65536, left))
                if not b: break
                dst.write(b); left -= len(b)
        except (BrokenPipeError, ConnectionResetError):
            pass

    def end_headers(self):
        self.send_header('Accept-Ranges', 'bytes')
        if not self.path.startswith('/audio/'):
            self.send_header('Cache-Control', 'no-store')  # always serve fresh app code
        super().end_headers()

if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8118
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    ThreadingHTTPServer(('127.0.0.1', port), H).serve_forever()
