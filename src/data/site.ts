export type Photo = {
  src: string;
  localName: string;
  alt: string;
  credit: string;
  license: string;
  source: string;
  date: string;
  width: number;
  height: number;
};

/**
 * Nombre del sitio para SEO (formato «atractivo + ciudad + guía turística»).
 * Es la única fuente del og:site_name y del sufijo de los títulos de páginas internas.
 */
export const SITE_NAME = 'Fuente de Cibeles Ciudad de México — Guía turística';

export function withSiteName(page: string): string {
  return `${page} | ${SITE_NAME}`;
}

export const attraction = {
  // Nombres
  name: 'Fuente de Cibeles',
  formalName: 'Fuente de Cibeles — Plaza Villa de Madrid',
  shortName: 'Fuente de Cibeles',
  englishName: 'Cibeles Fountain',
  slug: 'fuente-de-cibeles',

  // Jerarquía geográfica (full → barrio → alcaldía → ciudad → país)
  country: 'México',
  countryCode: 'MX',
  city: 'Ciudad de México',
  region: 'Ciudad de México',
  regionShort: 'CDMX',
  borough: 'Cuauhtémoc',
  neighborhood: 'Roma Norte',

  type: 'Fuente monumental y arte público',
  address: 'Pl. Villa de Madrid, Roma Nte., Cuauhtémoc, 06700 Ciudad de México, CDMX, México',
  streetAddress: 'Pl. Villa de Madrid, Roma Nte.',
  postalCode: '06700',
  plusCode: 'CRCM+2F Ciudad de México, CDMX, México',
  latitude: 19.4200098,
  longitude: -99.1663115,
  rating: 4.6,
  reviewCount: 22778,

  // Mapas
  mapUrl: 'https://maps.app.goo.gl/Wc3EJ1uiKpjejoFE9',
  mapEmbedSrc:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d950!2d-99.1663115!3d19.4200098!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1ff378aa470c1%3A0xbd10aad29abc63c3!2sFuente%20de%20Cibeles!5e1!3m2!1sen!2s!4v1788742591749!5m2!1sen!2s',

  // Referencias oficiales / autoridades
  govUrl: 'https://mexicocity.cdmx.gob.mx/venues/cibeles/?lang=en',
  govLabel: 'Gobierno de la Ciudad de México — portal turístico',
  boroughUrl: 'https://mexicocity.cdmx.gob.mx/venues/colonia-roma/',
  boroughLabel: 'Gobierno de la Ciudad de México — ficha de Roma Norte',
  wikidataUrl: 'https://www.wikidata.org/wiki/Q129506',
  imagePath: '/images/fuente-cibeles-vista-general.jpg'
} as const;

export const photos: [Photo, Photo, Photo, Photo] = [
  {
    src: '/images/fuente-cibeles-vista-general.jpg',
    localName: 'fuente-cibeles-vista-general.jpg',
    alt: 'Fuente de Cibeles (réplica de la fuente de Madrid) en la Plaza Villa de Madrid, Roma Norte, Ciudad de México — vista general',
    credit: 'Carlos Valenzuela',
    license: 'CC BY-SA 4.0',
    date: '2019-10-31',
    width: 1600, height: 1198,
    source: 'https://commons.wikimedia.org/wiki/File:FuenteDeLasCibelesp4v2.jpg'
  },
  {
    src: '/images/fuente-cibeles-escultura.jpg',
    localName: 'fuente-cibeles-escultura.jpg',
    alt: 'Vista amplia de la Fuente de Cibeles de Ciudad de México con letras CDMX en primer plano',
    credit: 'Carlos Valenzuela',
    license: 'CC BY-SA 4.0',
    date: '2019-10-31',
    width: 1600, height: 1134,
    source: 'https://commons.wikimedia.org/wiki/File:FuenteDeLasCibelesP2v2.jpg'
  },
  {
    src: '/images/fuente-cibeles-plaza.jpg',
    localName: 'fuente-cibeles-plaza.jpg',
    alt: 'Contexto urbano arbolado de la Fuente de Cibeles y su plaza en Roma Norte, Ciudad de México',
    credit: 'Ximena Herand',
    license: 'CC BY-SA 4.0',
    date: '2015-01-14',
    width: 1600, height: 1067,
    source: 'https://commons.wikimedia.org/wiki/File:Vista_general_de_la_Fuente_de_los_Cibeles_Ciudad_de_M%C3%A9xico.jpg'
  },
  {
    src: '/images/fuente-cibeles-frontal.jpg',
    localName: 'fuente-cibeles-frontal.jpg',
    alt: 'Vista frontal de la Fuente de Cibeles (réplica madrileña) en la Ciudad de México',
    credit: 'Luis Mejía Castañeda',
    license: 'CC BY-SA 4.0',
    date: '2016-09-26',
    width: 1600, height: 1067,
    source: 'https://commons.wikimedia.org/wiki/File:Fuente_de_los_Cibeles_en_la_CDMX_vista_de_frente.jpg'
  }
];

export const faqs = [
 {q:'¿Es la Fuente de Cibeles de Madrid?',a:'No. Esta guía corresponde a la réplica en Plaza Villa de Madrid, Roma Norte, Cuauhtémoc, Ciudad de México. El portal turístico del Gobierno de la Ciudad de México la distingue del original madrileño y fecha su inauguración en 1980.'},
 {q:'¿Dónde está la Fuente de Cibeles de CDMX?',a:'En Plaza Villa de Madrid, Roma Norte, Cuauhtémoc, 06700 CDMX. El punto de la ficha de Maps revisada el 26 de octubre de 2026 es 19.4200098, -99.1663115; úsalo para identificar el destino y revisa la ruta vigente.'},
 {q:'¿Está abierta las 24 horas?',a:'Google Maps mostraba 24 horas los siete días al revisarse el 26 de octubre de 2026. Es una ficha de terceros: no garantiza accesos sin restricciones, seguridad nocturna ni que los chorros estén funcionando. Respeta obras, eventos y señalización local.'},
 {q:'¿Cuánto cuesta visitarla?',a:'No hemos confirmado un tarifario ni una política general vigente de acceso. Se trata de una fuente en una plaza urbana; no confundas un boleto de autobús turístico, consumo o tour con una entrada al monumento. Confirma las condiciones de cualquier servicio por separado.'},
 {q:'¿Cómo llegar en transporte público?',a:'Traza el recorrido hasta Plaza Villa de Madrid y consulta los avisos vigentes de Metro y Metrobús. Compara la estación o parada y el tramo final según tu punto de partida y movilidad; no se garantiza un tiempo de caminata ni una ruta libre de obras.'},
 {q:'¿Cuánto tiempo reservar?',a:'Elige una visita breve o un paseo más amplio según tus intereses y el recorrido real. La observación de la fuente no implica que cafés, galerías o otros servicios estén abiertos. Deja margen para traslados y cruces.'},
 {q:'¿Qué ver alrededor?',a:'El portal turístico oficial describe Plaza Río de Janeiro y el camellón de Álvaro Obregón en la colonia Roma. Puedes considerarlos por separado, comprobando la ruta y condiciones de cada lugar; esta guía no promete un circuito continuo accesible.'},
 {q:'¿Se pueden tomar fotografías?',a:'Hazlo desde lugares donde esté permitido permanecer y sigue la señalización e instrucciones vigentes. No te detengas en la calzada ni uses un paso peatonal como lugar de posado. No hemos confirmado permisos de sesiones profesionales.'}
] as const;
