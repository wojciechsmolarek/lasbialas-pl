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
  { from: '2027-01-03', to: '2027-01-10', minNights: 3 }, // 3 Króli
  { from: '2027-02-11', to: '2027-02-15', minNights: 3 }, // Walentynki
  { from: '2027-04-29', to: '2027-05-03', minNights: 3 }, // Majówka
];

// 2) JACUZZI ZIMĄ – komunikat informacyjny (nie blokuje rezerwacji)
// Gdy pobyt obejmuje taki okres, a w polu jacuzzi wybrano wynajem lub decyzję przed przyjazdem,
// pod polem pojawia się informacja o możliwej niedostępności przy silnych mrozach.
export const jacuzziNoticePeriods: { from: string; to: string }[] = [
  { from: '2027-01-11', to: '2027-02-28' }, // Zima
];

// 3) PAKIETY Z JACUZZI W CENIE – zielony komunikat pod kalendarzem (nie blokuje rezerwacji)
// from   = najwcześniejszy dzień przyjazdu
// to     = najpóźniejszy dzień wyjazdu
// nights = liczba dób pakietu (opcjonalnie; bez niej pakiet to jeden termin from–to)
// Przykłady:
//   { from: '2027-01-06', to: '2027-01-10' }            = jeden termin: 6–10.01 (4 doby)
//   { from: '2027-01-05', to: '2027-01-10', nights: 4 } = dwa terminy do wyboru: 5–9.01 i 6–10.01
// Gość, który wybrał dokładnie termin pakietu, widzi potwierdzenie:
//   „W Twoim terminie, 6–10 stycznia, obowiązuje oferta specjalna, która obejmuje korzystanie z prywatnego jacuzzi…”
// Gość, którego pobyt obejmuje choć jedną noc z okresu pakietu, ale ma inne daty (np. 5–8.01 albo 6–9.01), widzi podpowiedź:
//   „W terminie 6–10 stycznia dostępna jest oferta specjalna… Aby z niej skorzystać, wybierz przyjazd 6 stycznia i 4 doby.”
// Cenę ustawiasz tylko w panelu Bookero, tutaj wpisujesz same daty.
export const packageOffers: { from: string; to: string; nights?: number }[] = [
  { from: '2027-01-06', to: '2027-01-10' }, // 3 Króli
];

// 4) PÓŹNIEJSZE WYMELDOWANIE – zielony komunikat pod kalendarzem (nie blokuje rezerwacji)
// date = dzień wyjazdu, time = godzina wymeldowania (standardowo 12:00).
// Komunikat pojawia się TYLKO wtedy, gdy wybrany pobyt kończy się dokładnie w tym dniu.
// Jeśli gość tylko nocuje w tym dniu, a wyjeżdża później, komunikatu nie ma.
// Gość widzi: „Późniejsze wymeldowanie: w dniu 14 lutego wydłużamy godzinę wymeldowania do 16:00 (standardowo do 12:00).”
export const lateCheckouts: { date: string; time: string }[] = [
  { date: '2027-02-14', time: '16:00' },
  { date: '2027-05-03', time: '16:00' },
];

