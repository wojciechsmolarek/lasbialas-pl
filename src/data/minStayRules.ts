// REGUŁY FORMULARZA REZERWACJI W WYBRANYCH TERMINACH – edytuj tylko ten plik.
//
// Daty w formacie RRRR-MM-DD.
// from = pierwsza noc okresu, to = dzień wyjazdu, czyli koniec okresu.
// Reguła działa, jeśli choć jedna noc wybranego pobytu wypada w danym okresie.
// Okresy, które już minęły, nie mają znaczenia, można je zostawić albo usunąć.

// 1) MINIMALNY POBYT
// Domyślny minimalny pobyt (2 doby) ustawia skrypt w BaseLayout.astro.
// Tutaj dopisujesz okresy z dłuższym minimum. Za krótki pobyt blokuje przejście dalej w formularzu.
// Przykład: { from: '2026-12-29', to: '2027-01-03', minNights: 4 }
// = noce 29.12–2.01 (wyjazd 3.01); pobyt obejmujący którąkolwiek z nich musi mieć min. 4 doby.
export const minStayRules: { from: string; to: string; minNights: number }[] = [
  { from: '2026-12-03', to: '2026-12-07', minNights: 3 }, // Mikołajki
  { from: '2026-12-23', to: '2026-12-27', minNights: 3 }, // Święta
  { from: '2027-01-03', to: '2027-01-10', minNights: 3 }, // 3 Króli
  { from: '2027-02-11', to: '2027-02-15', minNights: 3 }, // Walentynki

];

// 2) JACUZZI ZIMĄ – komunikat informacyjny (nie blokuje rezerwacji)
// Gdy pobyt obejmuje taki okres, a w polu jacuzzi wybrano wynajem lub decyzję przed przyjazdem,
// pod polem pojawia się informacja o możliwej niedostępności przy silnych mrozach.
export const jacuzziNoticePeriods: { from: string; to: string }[] = [
  { from: '2026-12-27', to: '2026-12-31' }, // grudzień
  { from: '2027-01-01', to: '2027-02-28' }, // Zima
];

// 3) PAKIETY Z JACUZZI W CENIE – zielony komunikat pod kalendarzem (nie blokuje rezerwacji)
// Gdy wybrany pobyt obejmuje choć jedną noc z takiego okresu, gość widzi komunikat:
// „W wybranym okresie obowiązuje oferta specjalna, która obejmuje korzystanie z prywatnego jacuzzi…”
// Cenę ustawiasz tylko w panelu Bookero, tutaj wpisujesz same daty.
// to = dzień wyjazdu (ostatnia noc to dzień wcześniej).
export const packageOffers: { from: string; to: string }[] = [
  { from: '2026-12-23', to: '2026-12-27' }, // Święta w lesie
];

// 4) PÓŹNIEJSZE WYMELDOWANIE – zielony komunikat pod kalendarzem (nie blokuje rezerwacji)
// date = dzień wyjazdu, time = godzina wymeldowania (standardowo 12:00).
// Komunikat pojawia się TYLKO wtedy, gdy wybrany pobyt kończy się dokładnie w tym dniu.
// Jeśli gość tylko nocuje w tym dniu, a wyjeżdża później, komunikatu nie ma.
// Gość widzi: „Późniejsze wymeldowanie: w dniu Twojego wyjazdu, 14 grudnia, możesz zostać dłużej.
// Wymeldowanie do godz. 16:00 (standardowo do 12:00).”
export const lateCheckouts: { date: string; time: string }[] = [
  { date: '2027-02-14', time: '16:00' },
];
