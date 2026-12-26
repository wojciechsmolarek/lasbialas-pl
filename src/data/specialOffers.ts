// OFERTY SPECJALNE – edytuj tylko ten plik.
//
// Oferty pokazują się na stronie głównej nad boksem „Najbliższe wolne terminy” (albo pod nim, patrz offersPosition).
// Gdy żadna oferta nie jest aktywna, sekcja znika i strona wygląda jak zwykle.
//
// active     – true = oferta włączona, false = wyłączona (ręczny przełącznik)
// showFrom   – od kiedy pokazywać ofertę na stronie (RRRR-MM-DD)
// showUntil  – do kiedy pokazywać (włącznie); po tej dacie oferta znika sama, także bez nowego wdrożenia
// arrival    – dzień przyjazdu, departure – dzień wyjazdu (liczba nocy liczy się sama)
// arrivalLatest – opcjonalnie: najpóźniejszy możliwy przyjazd przy elastycznym terminie
//              (arrival = najwcześniejszy przyjazd, departure = wyjazd dla najwcześniejszego przyjazdu)
// price      – cena w zł; priceNote – za co jest cena (np. za cały pobyt, domek 1–2 os.)
// title, description, included – teksty w PL / EN / DE
// whatsapp   – gotowa wiadomość, która otworzy się gościowi w WhatsAppie

// Położenie sekcji ofert: 'above' = nad boksami „Najbliższe wolne terminy” i „Na miejscu”, 'below' = pod nimi.
export const offersPosition: 'above' | 'below' = 'below';

type T = { pl: string; en: string; de: string };
type L = { pl: string[]; en: string[]; de: string[] };
export type SpecialOffer = {
  active: boolean;
  showFrom: string;
  showUntil: string;
  arrival: string;
  arrivalLatest?: string;
  departure: string;
  price: number;
  priceNote: T;
  title: T;
  description: T;
  included: L;
  whatsapp: T;
};

  {
    active: true,
    showFrom: '2026-12-26',
    showUntil: '2027-01-05',
    arrival: '2027-01-06',
    departure: '2027-01-10',
    price: 1780, // ← WPISZ CENĘ ZA POBYT
    jacuzziPrice: 490,
    jacuzziRegular: 580,
    priceNote: { pl: 'za cały pobyt (domek, 1–2 os.)', en: 'for the whole stay (cottage, 1–2 guests)', de: 'für den gesamten Aufenthalt (Ferienhaus, 1–2 Pers.)' },
    title: { pl: 'Trzech Króli w lesie', en: 'Epiphany break in the forest', de: 'Dreikönigstage im Wald' },
      {
    active: true,
    showFrom: '2026-12-26',
    showUntil: '2027-01-05',
    arrival: '2027-01-06',
    departure: '2027-01-10',
    price: 0, // ← WPISZ CENĘ ZA POBYT
    jacuzziPrice: 490,
    jacuzziRegular: 580,
    priceNote: { pl: 'za cały pobyt (domek, 1–2 os.)', en: 'for the whole stay (cottage, 1–2 guests)', de: 'für den gesamten Aufenthalt (Ferienhaus, 1–2 Pers.)' },
    title: { pl: 'Długi weekend Trzech Króli', en: 'Epiphany long weekend', de: 'Langes Dreikönigswochenende' },
    description: {
      pl: 'Cztery noce w lesie, od środy do niedzieli: cisza, sauna z balią i zimowe spacery po Puszczy Noteckiej. Do pobytu możesz dobrać jacuzzi w niższej cenie.',
      en: 'Four nights in the forest, Wednesday to Sunday: peace and quiet, a sauna with a cold plunge tub and winter walks in the Noteć Forest. You can add the jacuzzi at a reduced price.',
      de: 'Vier Nächte im Wald, von Mittwoch bis Sonntag: Ruhe, Sauna mit Kaltwasserbottich und Winterspaziergänge in der Puszcza Notecka. Den Whirlpool können Sie zum reduzierten Preis dazubuchen.',
    },
    included: {
      pl: ['możliwość ustalenia wcześniejszego zameldowania i późniejszego wymeldowania', 'sauna fińska z balią'],
      en: ['early check-in and late check-out by arrangement', 'Finnish sauna with cold plunge tub'],
      de: ['früher Check-in und später Check-out nach Absprache', 'finnische Sauna mit Kaltwasserbottich'],
    },
    whatsapp: {
      pl: 'Dzień dobry, interesuje mnie oferta „Długi weekend Trzech Króli” (6–10 stycznia).',
      en: 'Hello, I am interested in the "Epiphany long weekend" offer (6–10 January).',
      de: 'Guten Tag, ich interessiere mich für das Angebot „Langes Dreikönigswochenende“ (6.–10. Januar).',
    },
  },
  {
    active: false,
    showFrom: '2027-02-01',
    showUntil: '2027-04-29',
    arrival: '2027-04-30',
    departure: '2027-05-03',
    price: 1900,
    priceNote: { pl: 'za cały pobyt (domek, 1–2 os.)', en: 'for the whole stay (cottage, 1–2 guests)', de: 'für den gesamten Aufenthalt (Ferienhaus, 1–2 Pers.)' },
    title: { pl: 'Majówka w lesie', en: 'May long weekend in the forest', de: 'Maiwochenende im Wald' },
    description: {
      pl: 'Długi weekend nad jeziorem: rowery, deski SUP i wieczory przy saunie.',
      en: 'A long weekend by the lake: bikes, SUP boards and evenings at the sauna.',
      de: 'Ein langes Wochenende am See: Fahrräder, SUP-Boards und Abende an der Sauna.',
    },
    included: {
      pl: ['prywatne jacuzzi przez cały pobyt', 'sauna fińska z balią', 'rowery i deski SUP'],
      en: ['private jacuzzi for the whole stay', 'Finnish sauna with cold plunge tub', 'bikes and SUP boards'],
      de: ['privater Whirlpool für den gesamten Aufenthalt', 'finnische Sauna mit Kaltwasserbottich', 'Fahrräder und SUP-Boards'],
    },
    whatsapp: {
      pl: 'Dzień dobry, interesuje mnie oferta „Majówka w lesie” (30.04–03.05).',
      en: 'Hello, I am interested in the "May long weekend in the forest" offer (30.04–03.05).',
      de: 'Guten Tag, ich interessiere mich für das Angebot „Maiwochenende im Wald“ (30.04.–03.05.).',
    },
  },
];
