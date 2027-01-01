// USTAWIENIA GRY. Tu zmieniasz ceny, szanse, maksy i progi.
// Nie wpisuj tu żadnych danych osobowych ani haseł: gra ich nie potrzebuje.
window.CONFIG = {
  start: { gwiazdki: 500, moonsy: 300 },
  paczka: { cena: 100, kart: 3 },
  szansaNaElement: 0.08,
  // od najrzadszej: do którego miejsca na liście i jaka szansa wylosowania
  rzadkosci: [
    { nazwa: "Mityczna",   doMiejsca: 10,       szansa: 0.003, klasa: "r5", sprzedaz: 500 },
    { nazwa: "Legendarna", doMiejsca: 75,       szansa: 0.017, klasa: "r4", sprzedaz: 150 },
    { nazwa: "Epicka",     doMiejsca: 250,      szansa: 0.07,  klasa: "r3", sprzedaz: 60 },
    { nazwa: "Rzadka",     doMiejsca: 600,      szansa: 0.15,  klasa: "r2", sprzedaz: 25 },
    { nazwa: "Niezwykła",  doMiejsca: 1100,     szansa: 0.25,  klasa: "r1", sprzedaz: 12 },
    { nazwa: "Zwykła",     doMiejsca: Infinity, szansa: 0.51,  klasa: "r0", sprzedaz: 6 },
  ],
  // progi questów za statystyki z konta GD
  progi: [1, 10, 50, 100, 250, 500, 1000, 2500, 5000, 10000, 25000, 50000, 100000],
  // "peak" = maksimum w grze. Wpisz aktualne liczby, null = bez limitu.
  maks: { auto: null, easy: null, normal: 1923, hard: null, harder: null, insane: null,
          easyDemon: null, mediumDemon: null, hardDemon: null, insaneDemon: null, extremeDemon: null },
};
