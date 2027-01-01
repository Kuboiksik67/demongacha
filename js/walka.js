// Walka 3 na 3 przeciwko botowi (jak w karciankach: aktywna karta, atak, specjalny, zmiana)
function nowaWalka(moje, typ) {
  const fighter = k => ({ k, hp: k.hp, moc: 0, truty: 0, mroz: false, wstal: false });
  const bot = moje.map(() => { // przeciwnik o podobnej sile
    const wzor = moje[Math.floor(Math.random() * moje.length)];
    const kub = PULA[typ].filter(l => Math.abs(l.r - wzor.r) <= 1);
    const l = kub[Math.floor(Math.random() * kub.length)];
    return karta(`${typ}|${Math.random() < 0.15 ? wzor.el : ""}|${l.n}`);
  });
  return { ja: moje.map(fighter), bot: bot.map(fighter), a: 0, b: 0, log: ["Start walki!"], koniec: null };
}

function cios(w, atk, cel, specjal, licz) {
  if (atk.mroz) { atk.mroz = false; w.log.unshift(`${atk.k.n} jest zamrożony.`); return; }
  if (cel.k.el === "shadow" && Math.random() < 0.25) { w.log.unshift(`${cel.k.n} robi unik!`); atk.moc = specjal ? 0 : atk.moc + 1; return; }
  let dmg = Math.round(atk.k.atk * (specjal ? 2 : 0.85 + Math.random() * 0.3));
  if (cel.k.el === "metal") dmg = Math.round(dmg * 0.7);
  atk.moc = specjal ? 0 : atk.moc + 1;
  cel.hp -= dmg; if (licz) licz("obrazenia", dmg);
  w.log.unshift(`${atk.k.n} ${specjal ? "używa specjala" : "atakuje"}: ${dmg} obrażeń.`);
  const el = atk.k.el;
  if (el === "blood") atk.hp = Math.min(atk.k.hp, atk.hp + Math.round(dmg * 0.3));
  if (el === "ice" && Math.random() < 0.25) cel.mroz = true;
  if (el === "poison") cel.truty = Math.round(atk.k.atk * 0.2);
  if (cel.k.el === "lava") atk.hp -= Math.round(dmg * 0.25);
}

function tura(w, akcja, licz) {
  if (w.koniec) return;
  const ja = w.ja[w.a];
  if (akcja.zmien !== undefined) { w.a = akcja.zmien; licz("zmiany", 1); }
  else { if (akcja.specjal) licz("specjal", 1); cios(w, ja, w.bot[w.b], akcja.specjal, licz); }
  sprawdz(w);
  if (!w.koniec && w.bot[w.b].hp > 0) cios(w, w.bot[w.b], w.ja[w.a], w.bot[w.b].moc >= 3);
  for (const f of [w.ja[w.a], w.bot[w.b]]) {
    if (f.hp <= 0) continue;
    if (f.truty) f.hp -= f.truty;
    if (f.k.el === "light") f.hp = Math.min(f.k.hp, f.hp + Math.round(f.k.hp * 0.08));
  }
  sprawdz(w);
}

function sprawdz(w) {
  for (const f of [...w.ja, ...w.bot])
    if (f.hp <= 0 && f.k.el === "soul" && !f.wstal) { f.wstal = true; f.hp = Math.round(f.k.hp * 0.3); w.log.unshift(`${f.k.n} wstaje z martwych!`); }
  if (w.bot[w.b].hp <= 0) w.b = w.bot.findIndex(f => f.hp > 0);
  if (w.ja[w.a].hp <= 0) w.a = w.ja.findIndex(f => f.hp > 0);
  if (w.a < 0) { w.a = 0; w.koniec = "przegrana"; }
  else if (w.b < 0) { w.b = 0; w.koniec = "wygrana"; }
  if (w.b < 0) w.b = 0;
}
