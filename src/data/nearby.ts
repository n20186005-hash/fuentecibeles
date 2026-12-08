import roma from './nearby-roma.json';
import condesa from './nearby-condesa.json';
import reforma from './nearby-reforma.json';
import centro from './nearby-centro.json';
import maderoWest from './nearby-madero-west.json';
import zocalo from './nearby-zocalo.json';

export type Rating = { value: number; count: number; date: string; url: string; platform?: string; sourceUrl?: string };
export type NearbyPlace = {
  slug: string;
  name: string;
  area: string;
  address: string;
  operator: string;
  hours: string;
  price: string;
  transit: string;
  description: string;
  tagline?: string;
  visitorNotes?: string[];
  about?: string[];
  tips?: string[];
  seoTitle?: string;
  seoDescription?: string;
  ticketsUrl?: string;
  visitTime?: string;
  highlights: string[];
  route: string[];
  photoTip: string;
  lodging: string;
  faq: string[][];
  source: string;
  image: string;
  photoSource: string;
  photoAuthor?: string;
  photoCredit?: string;
  photoLicense?: string;
  imageAlt?: string;
  mapUrl?: string;
  rating?: Rating;
  googleRating?: Rating;
};

export const maderoPlaces: NearbyPlace[] = [...maderoWest, ...zocalo];

export const nearbyGroups: { name: string; places: NearbyPlace[] }[] = [
  { name: 'Roma y Juárez', places: roma },
  { name: 'Roma, Condesa y San Miguel Chapultepec', places: condesa },
  { name: 'Reforma y Chapultepec', places: reforma },
  { name: 'Alameda y Centro Histórico', places: centro },
  { name: 'Calle Madero y Zócalo', places: maderoPlaces },
];

export const nearbyPath = (place: NearbyPlace) => `/cerca/${place.slug}/`;
