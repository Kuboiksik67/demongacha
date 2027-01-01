"""Ile jest ocenionych klasycznych poziomów każdej trudności.
Źródło: publiczne API GDHistory (https://history.geometrydash.eu/api/). Liczby są przybliżone."""
import json, pathlib, urllib.request, urllib.parse

API = "https://history.geometrydash.eu/api/v1/search/level/advanced/?limit=1&filter="
PLIK = pathlib.Path(__file__).resolve().parent.parent / "data" / "liczby.json"
# numer trudności w GDHistory
TRUDNOSCI = {"auto": 1, "easy": 2, "normal": 3, "hard": 4, "harder": 5, "insane": 6,
             "easyDemon": 8, "mediumDemon": 9, "hardDemon": 10, "insaneDemon": 11, "extremeDemon": 12}

def ile(n):
    f = f"cache_filter_difficulty = {n} AND cache_stars > 0 AND cache_length < 5 AND is_deleted = false"
    req = urllib.request.Request(API + urllib.parse.quote(f),
        headers={"User-Agent": "demongacha-liczby (github.com/Kuboiksik67/demongacha)"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.load(r)["estimatedTotalHits"]

nowe = {k: ile(n) for k, n in TRUDNOSCI.items()}
stare = json.loads(PLIK.read_text()) if PLIK.exists() else {}
for k, v in nowe.items():
    if v < 1 or v < 0.9 * stare.get(k, 0):
        raise SystemExit(f"Podejrzana liczba dla {k}: {v} (było {stare.get(k)}), nie zapisuję")
PLIK.write_text(json.dumps(nowe, indent=1) + "\n")
print(nowe)
