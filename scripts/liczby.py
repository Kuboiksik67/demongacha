"""Rozpoznanie publicznego API GDHistory (https://history.geometrydash.eu/api/)."""
import json, urllib.request, urllib.parse
B = "https://history.geometrydash.eu/api/v1/"
def get(path):
    req = urllib.request.Request(B + path, headers={"User-Agent": "demongacha-liczby (github.com/Kuboiksik67/demongacha)"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.read().decode()
    except Exception as e:
        return f"BLAD {e}"
print(get("counts/")[:1500])
for n in range(0, 16):
    f = f"cache_filter_difficulty = {n} AND cache_stars > 0 AND cache_length < 5"
    t = get("search/level/advanced/?limit=4&sort=cache_downloads:desc&filter=" + urllib.parse.quote(f))
    try:
        d = json.loads(t)
        print(n, d.get("estimatedTotalHits"), d.get("totalHits"), [(h["cache_level_name"], h["online_id"], h["cache_stars"]) for h in d["hits"]])
    except Exception:
        print(n, t[:200])
