// OCENY GOŚCI W PASKU NA GÓRZE STRONY – NIE EDYTUJ TEGO PLIKU.
//
// Oceny i liczby opinii zmieniasz tylko w src/data/platformRatings.ts.
// Ten plik bierze je stamtąd, więc pasek na górze strony i logotypy z ocenami
// w sekcji „Opinie gości znajdziesz również na” zawsze pokazują to samo.
// Airbnb: oba domki razem (liczby opinii D1 i D2 dodają się same, ocena to średnia ważona).

import { platformRatings as p } from './platformRatings';

const airbnbCount = p.airbnb1.count + p.airbnb2.count;
const airbnbScore = (p.airbnb1.rating * p.airbnb1.count + p.airbnb2.rating * p.airbnb2.count) / airbnbCount;

export const ratings = [
  { name: 'Google', score: p.google.rating, max: p.google.scale, count: p.google.count },
  { name: 'Booking.com', score: p.booking.rating, max: p.booking.scale, count: p.booking.count },
  { name: 'Airbnb', score: Math.round(airbnbScore * 10) / 10, max: 5, count: airbnbCount },
  { name: 'AlohaCamp', score: p.alohacamp.rating, max: p.alohacamp.scale, count: p.alohacamp.count },
];
