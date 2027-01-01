"""Pobiera aktualne listy z AREDL i zapisuje data/poziomy.js.
Poziomy usunięte z listy (np. po unrate) znikają też z gry."""
import json, pathlib, urllib.request

PLIK = pathlib.Path(__file__).resolve().parent.parent / "data" / "poziomy.js"
ADRESY = {"klasyczne": "https://api.aredl.net/v2/api/aredl/levels",
          "platformery": "https://api.aredl.net/v2/api/arepl/levels"}

stare = json.loads(PLIK.read_text(encoding="utf-8").split("window.POZIOMY = ", 1)[1].rstrip().rstrip(";"))
nowe = dict(stare)
bledy = []
for typ, url in ADRESY.items():
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "DemonGacha-sync"})
        dane = json.load(urllib.request.urlopen(req, timeout=60))
        lista = [{"n": l["name"], "p": l["position"]} for l in dane if not l.get("legacy")]
        # zabezpieczenie: nie kasuj gry, gdy API zwróci coś dziwnego
        if len(lista) < max(20, len(stare[typ]) * 0.9):
            raise ValueError(f"podejrzanie krótka lista: {len(lista)}")
        nowe[typ] = sorted(lista, key=lambda l: l["p"])
        print(typ, len(lista))
    except Exception as e:
        bledy.append(f"{typ}: {e}")

PLIK.write_text("// Lista poziomów do kart. Podmienia ją scripts/sync.py (nie edytuj ręcznie).\nwindow.POZIOMY = "
                + json.dumps(nowe, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
if bledy:
    raise SystemExit("\n".join(bledy))
