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
  { from: '2027-01-03', to: '2027-01-10', minNights: 4 }, // 3 Króli
];

// 2) JACUZZI ZIMĄ – komunikat informacyjny (nie blokuje rezerwacji)
// Gdy pobyt obejmuje taki okres, a w polu jacuzzi wybrano wynajem lub decyzję przed przyjazdem,
// pod polem pojawia się informacja o możliwej niedostępności przy silnych mrozach.
export const jacuzziNoticePeriods: { from: string; to: string }[] = [
  { from: '2026-12-27', to: '2026-12-31' }, // grudzień
  { from: '2027-01-03', to: '2027-01-10' }, // 3 Króli
];

// 3) PAKIETY Z JACUZZI W CENIE – zielony komunikat pod kalendarzem (nie blokuje rezerwacji)
// Gdy pobyt obejmuje taki okres, gość widzi, że cena doby jest wyższa, bo zawiera jacuzzi.
// Samą cenę ustawiasz w panelu Bookero, tutaj tylko tekst: pricePerNight musi się zgadzać z Bookero.
// Jeśli cały pobyt mieści się w okresie, komunikat podaje też sumę (np. „3 noce: 1 860 zł”).
export const packageOffers: { from: string; to: string; pricePerNight: number; title: { pl: string; en: string; de: string } }[] = [
  {
    from: '2026-12-23',
    to: '2026-12-27', // noce 23–26.12, czyli pobyty 23–26 i 24–27
    pricePerNight: 620,
    title: { pl: 'Święta w lesie', en: 'Christmas in the forest', de: 'Weihnachten im Wald' },
  },
];
