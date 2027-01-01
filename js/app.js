// Stan gry (zapisywany tylko w Twojej przeglądarce) i widoki
const KLUCZ = "demongacha-v1";
const dzis = () => new Date().toLocaleDateString("sv-SE");
let S = { ...CONFIG.start, karty: {}, dzien: "", licz: {}, odebrane: [], nick: "", staty: {}, progiOdebrane: {} };
try { S = { ...S, ...JSON.parse(localStorage.getItem(KLUCZ) || "{}") }; } catch {}
const zapisz = () => { try { localStorage.setItem(KLUCZ, JSON.stringify(S)); } catch {} };
function nowyDzien() { if (S.dzien !== dzis()) { S.dzien = dzis(); S.licz = { login: 1 }; S.odebrane = []; zapisz(); } }
const licz = (co, ile = 1) => { nowyDzien(); S.licz[co] = (S.licz[co] || 0) + ile; };

// usunięte z listy poziomy (unrate): karta znika, dostajesz zwrot
let zwroty = 0;
for (const id of Object.keys(S.karty)) if (!karta(id)) {
  const waluta = id.startsWith("plat") ? "moonsy" : "gwiazdki";
  S[waluta] += CONFIG.paczka.cena * S.karty[id]; zwroty += S.karty[id]; delete S.karty[id];
}

const app = document.getElementById("app");
const ZAKLADKI = { paczki: "Paczki", kolekcja: "Kolekcja", walka: "Walka", questy: "Questy", konto: "Konto GD" };
let typ = "klasyczne", ostatnie = [], walka = null, wybrane = [];
const waluta = () => typ === "klasyczne" ? "gwiazdki" : "moonsy";
const ikona = w => w === "gwiazdki" ? "⭐" : "🌙";
const mojeKarty = () => Object.keys(S.karty).map(karta).filter(k => k && k.typ === typ).sort((a, b) => b.r - a.r || (a.p || 0) - (b.p || 0));
const przelacznik = () => `<div class="rzad">${["klasyczne", "platformery"].map(t =>
  `<button data-typ="${t}" class="${t === typ ? "go" : ""}">${t === "klasyczne" ? "⭐ Klasyczne" : "🌙 Platformery"}</button>`).join("")}</div>`;

const WIDOKI = {
  paczki() {
    const pusta = !PULA[typ].length;
    return `<h1>Otwórz paczkę</h1>${zwroty ? `<p class="box">Usunięte z listy karty: ${zwroty}. Oddaliśmy walutę.</p>` : ""}${przelacznik()}
      <div class="scena"><div class="paczka ${typ}"><i></i><b>DG</b><small>${typ === "klasyczne" ? "KLASYCZNE" : "PLATFORMERY"}</small></div></div>
      <div class="box rzad srodek"><button class="go" id="otworz" ${pusta || S[waluta()] < CONFIG.paczka.cena ? "disabled" : ""}>Otwórz ${CONFIG.paczka.kart} karty za ${CONFIG.paczka.cena} ${ikona(waluta())}</button>
      <span class="dim">${pusta ? "Brak poziomów w tej kategorii." : CONFIG.rzadkosci.map((t, r) => PULA[typ].some(l => l.r === r) ? t.nazwa : "").filter(Boolean).join(" · ")}</span></div>
      <div class="grid wynik">${ostatnie.map((id, i) => `<div class="obrot" style="--i:${i}">${htmlKarty(karta(id))}<div class="tyl">DG</div></div>`).join("")}</div>`;
  },
  kolekcja() {
    const m = mojeKarty();
    return `<h1>Kolekcja</h1>${przelacznik()}<p class="dim">Różne karty: ${m.length} · poziomów na liście: ${PULA[typ].length}</p>
      <div class="grid">${m.map(k => htmlKarty(k, `<small>Masz: ${S.karty[k.id]}</small>${S.karty[k.id] > 1 ? `<button data-sprzedaj="${esc(k.id)}">Sprzedaj duplikat +${k.rz.sprzedaz} ${ikona(waluta())}</button>` : ""}`)).join("")}</div>
      ${m.length ? "" : '<p class="box">Pusto. Otwórz paczkę.</p>'}`;
  },
  walka() {
    if (!walka) return `<h1>Walka</h1>${przelacznik()}<p class="dim">Wybierz 3 karty i walcz z botem. Specjal ładuje się po 3 atakach.</p>
      <div class="rzad box"><button class="go" id="start" ${wybrane.length === 3 ? "" : "disabled"}>Walcz (${wybrane.length}/3)</button></div>
      <div class="grid">${mojeKarty().map(k => htmlKarty(k, `<button data-wybierz="${esc(k.id)}">${wybrane.includes(k.id) ? "✅ Wybrana" : "Wybierz"}</button>`)).join("")}</div>`;
    const ja = walka.ja[walka.a], bot = walka.bot[walka.b];
    const f = x => htmlKarty(x.k, `<div class="bar"><i style="width:${Math.max(0, x.hp / x.k.hp * 100)}%"></i></div><small>HP ${Math.max(0, x.hp)}</small>`);
    return `<h1>${walka.koniec === "wygrana" ? "🏆 Wygrana!" : walka.koniec === "przegrana" ? "💀 Przegrana" : "Walka"}</h1>
      <div class="arena">${f(ja)}<b>VS</b>${f(bot)}</div>
      <div class="box rzad">${walka.koniec ? '<button class="go" id="koniec">Wróć</button>' : `<button class="go" id="atak">Atak</button>
        <button id="specjal" ${ja.moc >= 3 ? "" : "disabled"}>Specjal (${Math.min(ja.moc, 3)}/3)</button>
        ${walka.ja.map((x, i) => i !== walka.a && x.hp > 0 ? `<button data-zmien="${i}">Zmień na ${esc(x.k.n)}</button>` : "").join("")}`}</div>
      <div class="box dim">${walka.log.slice(0, 6).map(esc).join("<br>")}</div>`;
  },
  questy() {
    nowyDzien();
    return `<h1>Questy dzienne</h1><p class="dim">Odnawiają się o północy.</p>${DZIENNE.map(([id, opis, co, cel, w, n]) => {
      const ma = Math.min(S.licz[co] || 0, cel), wziete = S.odebrane.includes(id);
      return `<div class="box rzad"><span style="flex:1">${opis} <span class="dim">${ma}/${cel}</span></span>
        <button data-dzienny="${id}" class="${ma >= cel && !wziete ? "go" : ""}" ${ma >= cel && !wziete ? "" : "disabled"}>${wziete ? "Odebrane" : `+${n} ${ikona(w)}`}</button></div>`;
    }).join("")}
    <h1 style="margin-top:28px">Questy z konta GD</h1>${S.staty.stars === undefined ? '<p class="box">Najpierw wejdź w zakładkę Konto GD.</p>' : ["klasyczne", "platformery"].map(g =>
      `<h2>${g === "klasyczne" ? "⭐ Klasyczne" : "🌙 Platformery"}</h2>` + STATY.filter(s => s[2] === g).map(([k, opis, , w]) => {
        const t = progi(k), i = S.progiOdebrane[k] || 0, ma = Number(S.staty[k]) || 0, m = CONFIG.maks[k];
        const cel = t[i], peak = m && cel === m, nagroda = peak ? 2000 : 50 * (i + 1);
        return `<div class="box rzad"><span style="flex:1">${opis} <span class="dim">${ma}/${cel ?? "✔"}${m ? ` (max ${m})` : ""}${peak ? " · PEAK" : ""}</span></span>
          ${cel === undefined ? "<b>Zrobione</b>" : `<button data-prog="${k}" data-n="${nagroda}" data-w="${w}" class="${ma >= cel ? "go" : ""}" ${ma >= cel ? "" : "disabled"}>+${nagroda} ${ikona(w)}</button>`}</div>`;
      }).join("")).join("")}`;
  },
  konto() {
    return `<h1>Konto GD</h1><p class="dim">Wystarczy nick. Nigdy nie podawaj tu hasła. Nick i statystyki zostają tylko w Twojej przeglądarce.</p>
      <div class="box rzad"><input id="nick" placeholder="Twój nick w GD" value="${esc(S.nick)}" maxlength="20"><button class="go" id="polacz">Pobierz statystyki</button><span id="status" class="dim" aria-live="polite"></span></div>
      <h2>Wklej statystyki</h2><div class="box"><p class="dim">Gdy przycisk nie działa: <a id="link-profil" target="_blank" rel="noopener" href="https://gdbrowser.com/api/profile/${encodeURIComponent(S.nick || "TWÓJ_NICK")}">otwórz swoje dane</a> (najpierw wpisz nick wyżej), zaznacz wszystko, skopiuj i wklej tutaj.</p>
      <textarea id="wklejka" rows="3" style="width:100%" placeholder='{"username": ...}'></textarea><button id="wklej">Wczytaj</button><p id="status-wklejki" class="dim"></p></div>
      <h2>Ile wbiłem w GD</h2><div class="box">${STATY.filter(s => s[2] === "klasyczne" && s[0] !== "stars").map(([k, opis]) => {
        const ma = Number(S.staty[k]) || 0, m = CONFIG.maks[k];
        return `<div class="rzad"><span style="flex:1">${opis}</span><b id="ile-${k}">${ma}/${m ?? "?"}</b></div><div class="bar"><i id="pas-${k}" style="width:${m ? Math.min(100, ma / m * 100) : 0}%"></i></div>`;
      }).join("")}</div>
      <h2>Wpisz ręcznie</h2><p class="dim">Jeśli pobieranie nie działa.</p>
      <div class="grid">${STATY.map(([k, opis]) => `<label class="dim">${opis}<br><input type="number" min="0" data-stat="${k}" value="${S.staty[k] ?? ""}" style="width:100%"></label>`).join("")}</div>`;
  },
};

function pokaz() {
  const k = Object.hasOwn(WIDOKI, location.hash.slice(1)) ? location.hash.slice(1) : "paczki";
  document.getElementById("nav").innerHTML = Object.entries(ZAKLADKI).map(([id, n]) => `<a href="#${id}" class="${id === k ? "on" : ""}">${n}</a>`).join("");
  app.innerHTML = WIDOKI[k]();
  document.getElementById("portfel").innerHTML = `<span>⭐ ${S.gwiazdki}</span><span>🌙 ${S.moonsy}</span>`;
  zapisz();
}

app.addEventListener("click", async e => {
  const b = e.target.closest("button"); if (!b) return;
  const d = b.dataset;
  if (d.typ) { typ = d.typ; ostatnie = []; wybrane = []; }
  else if (b.id === "otworz") {
    b.disabled = true; // chwila napięcia przed otwarciem
    const p = app.querySelector(".paczka"), przed = typ;
    p.classList.add("trzesie");
    await new Promise(r => setTimeout(r, 900));
    if (!p.isConnected || typ !== przed) return; // gracz przeszedł gdzie indziej
    S[waluta()] -= CONFIG.paczka.cena;
    ostatnie = Array.from({ length: CONFIG.paczka.kart }, () => losuj(typ));
    ostatnie.forEach(id => { S.karty[id] = (S.karty[id] || 0) + 1; if (karta(id).r >= 4) licz("rzadkie"); }); // Harder i wyżej
    licz("paczki");
  } else if (d.sprzedaj) {
    if (S.karty[d.sprzedaj] > 1) { S.karty[d.sprzedaj]--; S[waluta()] += karta(d.sprzedaj).rz.sprzedaz; licz("sprzedane"); }
  } else if (d.wybierz) {
    wybrane = wybrane.includes(d.wybierz) ? wybrane.filter(x => x !== d.wybierz) : [...wybrane, d.wybierz].slice(-3);
  } else if (b.id === "start") walka = nowaWalka(wybrane.map(karta), typ);
  else if (walka && (b.id === "atak" || b.id === "specjal" || d.zmien !== undefined)) {
    tura(walka, d.zmien !== undefined ? { zmien: Number(d.zmien) } : { specjal: b.id === "specjal" }, licz);
    if (walka.koniec) { licz("walki"); if (walka.koniec === "wygrana") { licz("wygrane"); S[waluta()] += 40; } }
  } else if (b.id === "koniec") walka = null;
  else if (d.dzienny) {
    const q = DZIENNE.find(x => x[0] === d.dzienny);
    if (!S.odebrane.includes(q[0]) && (S.licz[q[2]] || 0) >= q[3]) { S.odebrane.push(q[0]); S[q[4]] += q[5]; }
  } else if (d.prog) { S[d.w] += Number(d.n); S.progiOdebrane[d.prog] = (S.progiOdebrane[d.prog] || 0) + 1; }
  else if (b.id === "wklej") {
    try { S.staty = zProfilu(JSON.parse(document.getElementById("wklejka").value)); }
    catch { document.getElementById("status-wklejki").textContent = "To nie wygląda na dane profilu. Skopiuj całą stronę."; return; }
  }
  else if (b.id === "polacz") {
    const nick = document.getElementById("nick").value.trim(); if (!nick) return;
    const status = document.getElementById("status"); status.textContent = "Pobieram...";
    try { S.staty = await pobierzProfil(nick); S.nick = nick; }
    catch { S.nick = nick; zapisz(); status.textContent = "Nie udało się pobrać. Wpisz statystyki ręcznie."; return; }
  } else return;
  pokaz();
});
app.addEventListener("input", e => {
  if (e.target.id !== "nick") return;
  document.getElementById("link-profil").href = "https://gdbrowser.com/api/profile/" + encodeURIComponent(e.target.value.trim());
});
app.addEventListener("change", e => {
  const k = e.target.dataset.stat;
  if (k) { S.staty[k] = Math.max(0, Number(e.target.value) || 0); S.staty.stars ??= 0; zapisz();
    const el = document.getElementById("ile-" + k), m = CONFIG.maks[k];
    if (el) el.textContent = `${S.staty[k]}/${m ?? "?"}`;
    if (el && m) document.getElementById("pas-" + k).style.width = Math.min(100, S.staty[k] / m * 100) + "%";
  }
});
addEventListener("hashchange", pokaz);
pokaz();

// przy wejściu na stronę sam odświeża statystyki zapisanego nicku (jeśli przeglądarka na to pozwoli)
if (S.nick) pobierzProfil(S.nick).then(staty => { S.staty = staty; pokaz(); }).catch(() => {});

// ile poziomów jest w grze: bot zapisuje to w repo, strona czyta co 15 minut
async function wczytajLiczby() {
  for (const url of ["https://raw.githubusercontent.com/Kuboiksik67/demongacha/main/data/liczby.json", "data/liczby.json"]) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) continue;
      const { extremeDemon, ...reszta } = await res.json(); // extreme liczymy z AREDL
      Object.assign(CONFIG.maks, reszta);
      if (document.activeElement?.tagName !== "INPUT" && document.activeElement?.tagName !== "TEXTAREA") pokaz();
      return;
    } catch {}
  }
}
wczytajLiczby();
setInterval(() => {
  wczytajLiczby();
  if (S.nick) pobierzProfil(S.nick).then(staty => { S.staty = staty; zapisz(); }).catch(() => {});
}, 15 * 60 * 1000);
