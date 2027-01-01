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
print(get("level/13519/brief/")[:3000])
print(get("search/level/advanced/?limit=1&filter=" + urllib.parse.quote("online_id = 13519"))[:3000])
