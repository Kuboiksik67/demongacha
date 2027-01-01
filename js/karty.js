// Karty, elementy (ścieżki mocy) i paczki
window.ELEMENTY = {
  fire:   ["🔥", "Fire",   "+25% ataku"],
  ice:    ["❄️", "Ice",    "25% szans na zamrożenie wroga"],
  poison: ["☠️", "Poison", "trucizna: wróg traci HP co turę"],
  shadow: ["🌑", "Shadow", "25% szans na unik"],
  lava:   ["🌋", "Lava",   "oddaje 25% obrażeń"],
  earth:  ["🪨", "Earth",  "+40% HP"],
  blood:  ["🩸", "Blood",  "leczy się za 30% zadanych obrażeń"],
  metal:  ["⚙️", "Metal",  "dostaje o 30% mniej obrażeń"],
  light:  ["✨", "Light",  "leczy 8% HP co turę"],
  soul:   ["👻", "Soul",   "raz wstaje z 30% HP"],
};
// id karty: "typ|element|nazwa"
const EXTREME = CONFIG.rzadkosci.length - 1;
const PULA = {};
for (const typ of ["klasyczne", "platformery"])
  PULA[typ] = POZIOMY[typ].map(l => ({ ...l, typ, r: EXTREME }));
CONFIG.rzadkosci.forEach((t, r) => (RECZNE[t.nazwa] || []).forEach(n => PULA.klasyczne.push({ n, typ: "klasyczne", r })));

function karta(id) {
  const [typ, el, ...n] = id.split("|"), nazwa = n.join("|");
  const l = PULA[typ]?.find(x => x.n === nazwa);
  if (!l) return null; // poziom zniknął z listy (np. unrate)
  const sila = l.r + 1; // 1..11
  return { id, ...l, el, rz: CONFIG.rzadkosci[l.r],
    hp: Math.round((90 + sila * 16) * (el === "earth" ? 1.4 : 1)),
    atk: Math.round((20 + sila * 4) * (el === "fire" ? 1.25 : 1)) };
}

function losuj(typ) {
  // losujemy tylko z trudności, które mają jakieś poziomy
  const dostepne = CONFIG.rzadkosci.map((t, r) => ({ t, r })).filter(x => PULA[typ].some(l => l.r === x.r));
  let x = Math.random() * dostepne.reduce((a, d) => a + d.t.szansa, 0), i = 0;
  while (i < dostepne.length - 1 && x >= dostepne[i].t.szansa) x -= dostepne[i++].t.szansa;
  const kub = PULA[typ].filter(l => l.r === dostepne[i].r);
  const l = kub[Math.floor(Math.random() * kub.length)];
  const els = Object.keys(ELEMENTY);
  const el = Math.random() < CONFIG.szansaNaElement ? els[Math.floor(Math.random() * els.length)] : "";
  return `${typ}|${el}|${l.n}`;
}

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function htmlKarty(k, extra = "", klasa = "") {
  const e = ELEMENTY[k.el];
  return `<div class="karta ${k.rz.klasa} ${k.el ? "el-" + k.el : ""} ${klasa}"><div class="gora"><small>${k.rz.nazwa}</small><small>${k.p ? "#" + k.p : ""}</small></div>
    <div class="ikona"><span>${e ? e[0] : k.typ === "platformery" ? "🌙" : "😈"}</span></div><b>${esc(k.n)}</b>
    ${e ? `<small><b>${e[1]}:</b> ${e[2]}</small>` : ""}<small>❤️ ${k.hp} · ⚔️ ${k.atk}</small>${extra}</div>`;
}
