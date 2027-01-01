import urllib.request, json
def get(u):
    try:
        r = urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "DemonGacha-sync", "Origin": "https://kuboiksik67.github.io"}), timeout=40)
        t = r.read().decode()
        print("OK", u, "CORS=", r.headers.get("Access-Control-Allow-Origin"), t[:900])
    except Exception as e:
        print("ERR", u, e)
B = "https://gdbrowser.com/api/"
get(B + "profile/robtop")
for q in ["diff=-3", "diff=1", "diff=5", "diff=-2&demonFilter=1", "diff=-2&demonFilter=5"]:
    get(B + "search/*?" + q + "&starred&type=mostliked&page=0")
