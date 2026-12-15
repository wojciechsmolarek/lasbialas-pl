// WOLNE TERMINY – edytuj tylko ten plik.
//
// Każdy termin to para dat: [przyjazd, wyjazd] w formacie RRRR-MM-DD.
// Przykład: ['2026-11-22', '2026-11-26'] = przyjazd 22 listopada, wyjazd 26 listopada (4 noce).
// Liczba nocy i zapis dat w PL / EN / DE tworzą się automatycznie.
// Terminy, które już minęły, znikają same przy kolejnym wdrożeniu strony.
// Pusta lista [] = „brak wolnych terminów” dla danego domku.

// Data aktualizacji pokazywana w boksie USTAWIA SIĘ SAMA: to dzień ostatniego wdrożenia strony (czas polski).
// Strona wdraża się automatycznie codziennie po północy (.github/workflows/main.yml), więc data zmienia się
// codziennie, a terminy, które minęły, znikają. Nie trzeba jej tu wpisywać.
export const updated = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Warsaw' }).format(new Date());

// Minimalny pobyt (liczba dób).
export const minNights = 2;

export const d1: string[][] = [
  ['2026-12-18', '2026-12-21'],
];

export const d2: string[][] = [
  ['2026-12-18', '2026-12-27'],
];
