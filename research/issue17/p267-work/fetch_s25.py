import base64, json, os, re, sys, time, urllib.request, urllib.error
BOOK_URL = 'https://data.matricula-online.eu/sl/slovenia/ljubljana/podzemelj/01738/'
UA = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36'}
OUT = r'muzej/research/issue17/p267-work'
SCAN = 25
def http_get(url, headers=UA, tries=5):
    last=None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.status, r.read()
        except urllib.error.HTTPError as e:
            if e.code in (403,429,500,502,503,504):
                time.sleep(3*(i+1)); last=e; continue
            return e.code, b''
        except Exception as e:
            last=e; time.sleep(3*(i+1))
    raise last
st, body = http_get(BOOK_URL)
print('book', st)
if st != 200: sys.exit(1)
html = body.decode('utf-8','replace')
urls = []
for m in re.finditer(r'"(/image/[A-Za-z0-9+/=%]+/)"', html):
    s = m.group(1)[7:-1]
    try:
        d = base64.b64decode(s+'='*(-len(s)%4)).decode('utf-8')
        if d.startswith('http'): urls.append(d)
    except: pass
urls = sorted(set(urls))
print('inventory', len(urls))
os.makedirs(OUT, exist_ok=True)
with open(f'{OUT}/inventory.json', 'w') as f: json.dump(urls, f)
st2, data = http_get(urls[SCAN-1])
print('scan', SCAN, st2, len(data))
if st2 != 200 or data[:2] != b'\xff\xd8': sys.exit(1)
with open(f'{OUT}/s{SCAN:02d}.jpg', 'wb') as f: f.write(data)
print('ok')