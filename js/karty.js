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
const rzadkosc = p => CONFIG.rzadkosci.findIndex(r => p <= r.doMiejsca);
// id karty: "typ|element|nazwa"
const PULA = {};
for (const typ of ["klasyczne", "platformery"])
  PULA[typ] = POZIOMY[typ].map(l => ({ ...l, typ, r: rzadkosc(l.p) }));

function karta(id) {
  const [typ, el, ...n] = id.split("|"), nazwa = n.join("|");
  const l = PULA[typ]?.find(x => x.n === nazwa);
  if (!l) return null; // poziom zniknął z listy (np. unrate)
  const sila = CONFIG.rzadkosci.length - l.r; // 1..6
  return { id, ...l, el, rz: CONFIG.rzadkosci[l.r],
    hp: Math.round((80 + sila * 30) * (el === "earth" ? 1.4 : 1)),
    atk: Math.round((18 + sila * 7) * (el === "fire" ? 1.25 : 1)) };
}

function losuj(typ) {
  let x = Math.random(), i = 0;
  while (i < CONFIG.rzadkosci.length - 1 && x >= CONFIG.rzadkosci[i].szansa) x -= CONFIG.rzadkosci[i++].szansa;
  let kub = PULA[typ].filter(l => l.r === i);
  if (!kub.length) kub = PULA[typ];
  const l = kub[Math.floor(Math.random() * kub.length)];
  const els = Object.keys(ELEMENTY);
  const el = Math.random() < CONFIG.szansaNaElement ? els[Math.floor(Math.random() * els.length)] : "";
  return `${typ}|${el}|${l.n}`;
}

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function htmlKarty(k, extra = "", klasa = "") {
  const e = ELEMENTY[k.el];
  return `<div class="karta ${k.rz.klasa} ${k.el ? "el-" + k.el : ""} ${klasa}"><div class="gora"><small>${k.rz.nazwa}</small><small>#${k.p}</small></div>
    <div class="ikona"><span>${e ? e[0] : k.typ === "platformery" ? "🌙" : "😈"}</span></div><b>${esc(k.n)}</b>
    ${e ? `<small><b>${e[1]}:</b> ${e[2]}</small>` : ""}<small>❤️ ${k.hp} · ⚔️ ${k.atk}</small>${extra}</div>`;
}
