// USTAWIENIA GRY. Tu zmieniasz ceny, szanse, maksy i progi.
// Nie wpisuj tu żadnych danych osobowych ani haseł: gra ich nie potrzebuje.
window.CONFIG = {
  start: { gwiazdki: 500, moonsy: 300 },
  paczka: { cena: 100, kart: 3 },
  szansaNaElement: 0.08,
  // trudności od najłatwiejszej: szansa wylosowania i cena sprzedaży duplikatu
  rzadkosci: [
    { nazwa: "Auto", szansa: 0.17, sprzedaz: 3, klasa: "d0" },
    { nazwa: "Easy", szansa: 0.16, sprzedaz: 4, klasa: "d1" },
    { nazwa: "Normal", szansa: 0.15, sprzedaz: 5, klasa: "d2" },
    { nazwa: "Hard", szansa: 0.14, sprzedaz: 8, klasa: "d3" },
    { nazwa: "Harder", szansa: 0.12, sprzedaz: 12, klasa: "d4" },
    { nazwa: "Insane", szansa: 0.1, sprzedaz: 18, klasa: "d5" },
    { nazwa: "Easy Demon", szansa: 0.07, sprzedaz: 30, klasa: "d6" },
    { nazwa: "Medium Demon", szansa: 0.045, sprzedaz: 50, klasa: "d7" },
    { nazwa: "Hard Demon", szansa: 0.025, sprzedaz: 80, klasa: "d8" },
    { nazwa: "Insane Demon", szansa: 0.015, sprzedaz: 150, klasa: "d9" },
    { nazwa: "Extreme Demon", szansa: 0.005, sprzedaz: 400, klasa: "d10" },
  ],
  // progi questów za statystyki z konta GD
  progi: [1, 10, 50, 100, 250, 500, 1000, 2500, 5000, 10000, 25000, 50000, 100000],
  // ile poziomów danej trudności jest w grze (to też "peak" questów). null = jeszcze nie wpisane.
  // extremeDemon liczy się sam z listy AREDL.
  maks: { auto: null, easy: null, normal: null, hard: null, harder: null, insane: null,
          easyDemon: null, mediumDemon: null, hardDemon: null, insaneDemon: null,
          extremeDemon: window.POZIOMY.klasyczne.length },
};
