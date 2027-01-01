// 20 questów dziennych: [id, opis, licznik, cel, waluta, nagroda]
window.DZIENNE = [
  ["login", "Zajrzyj do gry", "login", 1, "gwiazdki", 50],
  ["p1", "Otwórz 1 paczkę", "paczki", 1, "gwiazdki", 30],
  ["p3", "Otwórz 3 paczki", "paczki", 3, "gwiazdki", 60],
  ["p5", "Otwórz 5 paczek", "paczki", 5, "moonsy", 60],
  ["p10", "Otwórz 10 paczek", "paczki", 10, "gwiazdki", 200],
  ["g1", "Rozegraj 1 walkę", "walki", 1, "gwiazdki", 40],
  ["g3", "Rozegraj 3 walki", "walki", 3, "gwiazdki", 80],
  ["g5", "Rozegraj 5 walk", "walki", 5, "moonsy", 80],
  ["w1", "Wygraj 1 walkę", "wygrane", 1, "gwiazdki", 60],
  ["w3", "Wygraj 3 walki", "wygrane", 3, "gwiazdki", 150],
  ["w5", "Wygraj 5 walk", "wygrane", 5, "moonsy", 150],
  ["s3", "Użyj 3 razy ataku specjalnego", "specjal", 3, "gwiazdki", 50],
  ["s10", "Użyj 10 razy ataku specjalnego", "specjal", 10, "moonsy", 70],
  ["d1", "Zadaj 1000 obrażeń", "obrazenia", 1000, "gwiazdki", 60],
  ["d5", "Zadaj 5000 obrażeń", "obrazenia", 5000, "gwiazdki", 150],
  ["z3", "Zmień kartę w walce 3 razy", "zmiany", 3, "gwiazdki", 40],
  ["r1", "Wylosuj kartę Harder lub trudniejszą", "rzadkie", 1, "moonsy", 40],
  ["r3", "Wylosuj 3 karty Harder lub trudniejsze", "rzadkie", 3, "gwiazdki", 120],
  ["x1", "Sprzedaj 1 duplikat", "sprzedane", 1, "gwiazdki", 30],
  ["x5", "Sprzedaj 5 duplikatów", "sprzedane", 5, "moonsy", 60],
];
// Questy za prawdziwe konto GD: [klucz, opis, grupa, waluta]
window.STATY = [
  ["stars", "Gwiazdki", "klasyczne", "gwiazdki"],
  ["auto", "Auto", "klasyczne", "gwiazdki"], ["easy", "Easy", "klasyczne", "gwiazdki"],
  ["normal", "Normal", "klasyczne", "gwiazdki"], ["hard", "Hard", "klasyczne", "gwiazdki"],
  ["harder", "Harder", "klasyczne", "gwiazdki"], ["insane", "Insane", "klasyczne", "gwiazdki"],
  ["easyDemon", "Easy Demon", "klasyczne", "gwiazdki"], ["mediumDemon", "Medium Demon", "klasyczne", "gwiazdki"],
  ["hardDemon", "Hard Demon", "klasyczne", "gwiazdki"], ["insaneDemon", "Insane Demon", "klasyczne", "gwiazdki"],
  ["extremeDemon", "Extreme Demon", "klasyczne", "gwiazdki"],
  ["moons", "Moonsy", "platformery", "moonsy"],
  ["platDemons", "Platformer Demony", "platformery", "moonsy"],
];
const progi = klucz => {
  const m = CONFIG.maks[klucz];
  return m ? [...CONFIG.progi.filter(p => p < m), m] : CONFIG.progi;
};
// statystyki z publicznego profilu (GDBrowser), bez hasła
// zamienia odpowiedź GDBrowser na nasze statystyki
function zProfilu(d) {
  if (!d || d === -1 || d.stars === undefined) throw new Error("brak profilu");
  const c = d.classicLevelsCompleted || {}, dm = d.classicDemonsCompleted || {}, pd = d.platformerDemonsCompleted || {};
  return { stars: d.stars, moons: d.moons || 0,
    auto: c.auto, easy: c.easy, normal: c.normal, hard: c.hard, harder: c.harder, insane: c.insane,
    easyDemon: dm.easy, mediumDemon: dm.medium, hardDemon: dm.hard, insaneDemon: dm.insane, extremeDemon: dm.extreme,
    platDemons: Object.values(pd).reduce((a, b) => a + (Number(b) || 0), 0) };
}

async function pobierzProfil(nick) {
  const res = await fetch("https://gdbrowser.com/api/profile/" + encodeURIComponent(nick));
  if (!res.ok) throw new Error("brak profilu");
  return zProfilu(await res.json());
}
