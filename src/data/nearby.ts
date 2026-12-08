import roma from './nearby-roma.json';
import condesa from './nearby-condesa.json';
import reforma from './nearby-reforma.json';
import centro from './nearby-centro.json';

export type Rating = { value: number; count: number; date: string; url: string; platform?: string };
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
};

export const nearbyGroups: { name: string; places: NearbyPlace[] }[] = [
  { name: 'Roma y Juárez', places: roma },
  { name: 'Roma, Condesa y San Miguel Chapultepec', places: condesa },
  { name: 'Reforma y Chapultepec', places: reforma },
  { name: 'Alameda y Centro Histórico', places: centro },
];

export const nearbyPath = (place: NearbyPlace) => `/cerca/${place.slug}/`;
