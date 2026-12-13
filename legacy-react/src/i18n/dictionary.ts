import type { Locale } from './locales';

/**
 * All user-facing copy. Keys are flat and namespaced with dots.
 *
 * `Messages` is derived from the Spanish dictionary, so adding a key to `es`
 * makes TypeScript require it in `en` too — translations can never drift.
 */
const es = {
  'meta.title': 'PyCon Latam 2027 — Punta Cana, República Dominicana',
  'meta.description':
    'PyCon Latam 2027 nos lleva a Punta Cana, República Dominicana del 26 al 29 de agosto de 2027. La conferencia de la comunidad Python de Latinoamérica.',
  'meta.conduct.title': 'Código de conducta — PyCon Latam 2027',
  'meta.conduct.description':
    'El código de conducta de PyCon Latam 2027: cómo esperamos que nos tratemos y a quién escribir si necesitas ayuda.',
  'meta.hotel.title': 'Hotel — PyCon Latam 2027',
  'meta.hotel.description':
    'PyCon Latam 2027 se celebra en el Hard Rock Hotel & Casino Punta Cana, República Dominicana, del 26 al 29 de agosto de 2027.',

  'hero.eyebrow': 'PyCon Latam 2027',
  'hero.city': 'Punta Cana',
  'hero.country': 'República Dominicana',
  'hero.dates': '26 – 29 de agosto, 2027',
  'hero.aria':
    'PyCon Latam 2027. Punta Cana, República Dominicana del 26 al 29 de agosto de 2027.',

  'venue.country': 'República Dominicana',

  'logo.alt': 'Logotipo de PyCon Latam RD, Punta Cana',

  'lang.legend': 'Idioma',
  'lang.switchTo': 'Cambiar idioma a {language}',
  'lang.short.es': 'ES',
  'lang.short.en': 'EN',

  'skip.toContent': 'Saltar al contenido',
  'link.newTab': '(se abre en una pestaña nueva)',

  'brand.name': 'PyCon Latam 2027',
  'brand.place': 'Punta Cana',

  'nav.label': 'Navegación principal',
  'nav.about': 'Acerca de',
  'nav.overview': '¿Qué es PyCon Latam?',
  'nav.conduct': 'Código de conducta',
  'nav.venue': 'Sede',
  'nav.venueOverview': 'La sede',
  'nav.hotel': 'Hotel',
  'nav.pastEditions': 'Ediciones anteriores',
  'nav.pastEdition': 'PyCon Latam {year}',
  'editions.label': 'Ediciones de PyCon Latam',

  'about.title': 'Acerca de',
  'about.lead': 'La conferencia de la comunidad Python de Latinoamérica.',
  'about.body':
    'PyCon Latam es una conferencia organizada por la comunidad Py Latam. Entre sus objetivos está el fomentar y mejorar la comunicación, colaboración e integración entre los desarrolladores de Latinoamérica.',

  'venue.title': 'Sede',
  'venue.body':
    'La conferencia se celebrará dentro del hotel, un resort todo incluido frente a la playa. Ahí serán las charlas, los talleres y los reencuentros.',
  'venue.hotelLink': 'Conoce el hotel',
  'venue.directions': 'Cómo llegar',

  'hotel.title': 'Hotel',
  'hotel.intro':
    'La conferencia tendrá lugar en el {venue}, un resort todo incluido frente a la playa en {city}, {country}.',
  'hotel.body':
    'Las charlas, los talleres y los pasillos estarán dentro del hotel: hospedarte en la sede te permite pasar de una charla a la playa sin salir del resort.',
  'hotel.photoAlt':
    'Vista aérea de los jardines y las piscinas del hotel, rodeados de palmeras y edificios del resort.',
  'hotel.highlights.title': 'Lo esencial',
  'hotel.highlight.1': 'Resort todo incluido',
  'hotel.highlight.2': 'Frente a la playa',
  'hotel.highlight.3': 'La conferencia, dentro del hotel',
  'hotel.directions.title': 'Cómo llegar',
  'hotel.directions.body':
    'El aeropuerto más cercano es el Aeropuerto Internacional de Punta Cana (PUJ).',
  'hotel.directions.link': 'Ver en Google Maps',

  'coc.title': 'Código de conducta',
  'coc.intro':
    'Valoramos la participación de todos los involucrados en la comunidad Python y queremos que todos los asistentes tengan una experiencia agradable y satisfactoria.',
  'coc.psf.lead': 'Inspirados en ',
  'coc.psf.link': 'el código de conducta de la PSF',
  'coc.psf.rest':
    ', todos los participantes en la comunidad, incluidos asistentes, ponentes, voluntarios, patrocinadores y organizadores, deberán mostrar respeto y cortesía a los demás en cada interacción que se lleve a cabo durante la conferencia. Para lograr lo anterior, cualquier persona involucrada deberá seguir el siguiente código de conducta.',
  'coc.short.title': 'Versión corta',
  'coc.short.1': 'Sé amable con todos.',
  'coc.short.2': 'Compórtate profesionalmente.',
  'coc.short.3': 'Elige con cuidado tus palabras.',
  'coc.short.4': 'Sé respetuoso de puntos de vista y experiencias diferentes.',
  'coc.short.5': 'Enfócate en hacer lo mejor para la comunidad.',
  'coc.short.6': 'Demuestra empatía en tus interacciones con otros.',
  'coc.long.title': 'Versión larga',
  'coc.long.1':
    'Todos son bienvenidos. Queremos que la experiencia de todos sea buena sin importar el género, orientación sexual, apariencia física, discapacidades, raza o religión. Py Latam es una comunidad que no tolera el acoso.',
  'coc.long.2':
    'Sé respetuoso y amable con los demás. No insultes o expongas a los demás por alguna característica personal. Sé profesional y evita por completo hacer comentarios o chistes con tonos sexistas, racistas o sobre religión.',
  'coc.long.3':
    'Está prohibido intimidar, seguir, acosar, fotografiar, hacer contacto físico inapropiado y prestar atención sexual no deseada a algún otro participante del evento. Se espera que los participantes a los que se les indique desistir de cualquier comportamiento de acoso cumplan de inmediato.',
  'coc.long.4':
    'Elige con cuidado tus palabras. En esto están incluidos todos los contenidos generados por y para la comunidad. Deberán ser apropiados para un ambiente profesional que incluya múltiples experiencias. Lenguaje, implicaciones o ejemplos con temática sexual no son considerados apropiados en ningún contexto.',
  'coc.long.5':
    'A los asistentes que sean sorprendidos o denunciados incumpliendo estas reglas se les pedirá, por uno de los organizadores, que abandonen la conferencia sin derecho a pedir reembolso de lo invertido.',
  'coc.help.title': '¿Necesitas ayuda?',
  'coc.help.body':
    'Si eres víctima o testigo de alguien incumpliendo estas reglas, por favor manda un correo a:',
  'coc.help.followup':
    'Alguien del comité se hará responsable de la incidencia. Durante la conferencia, el equipo estará siempre disponible para ayudar y garantizar la seguridad de todos. Valoramos mucho tu presencia en el evento y queremos que con tu ayuda sea un evento exitoso y grato para todos.',

  'footer.contact': 'Contacto',
  'footer.conductContact': 'Código de conducta',
  'footer.rights': 'Todos los derechos reservados.',
  'social.label': 'Redes sociales',
  'social.x': 'X (Twitter) de PyCon Latam',
  'social.instagram': 'Instagram de PyCon Latam',
  'social.linkedin': 'LinkedIn de PyCon Latam',
  'social.facebook': 'Facebook de PyCon Latam',
} as const;

export type MessageKey = keyof typeof es;
export type Messages = Record<MessageKey, string>;

const en: Messages = {
  'meta.title': 'PyCon Latam 2027 — Punta Cana, Dominican Republic',
  'meta.description':
    'PyCon Latam 2027 takes us to Punta Cana, Dominican Republic from August 26 to 29, 2027. The conference of the Latin American Python community.',
  'meta.conduct.title': 'Code of conduct — PyCon Latam 2027',
  'meta.conduct.description':
    'The PyCon Latam 2027 code of conduct: how we expect to treat each other, and who to write to if you need help.',
  'meta.hotel.title': 'Hotel — PyCon Latam 2027',
  'meta.hotel.description':
    'PyCon Latam 2027 takes place at the Hard Rock Hotel & Casino Punta Cana, Dominican Republic, from August 26 to 29, 2027.',

  'hero.eyebrow': 'PyCon Latam 2027',
  'hero.city': 'Punta Cana',
  'hero.country': 'Dominican Republic',
  'hero.dates': 'August 26 – 29, 2027',
  'hero.aria':
    'PyCon Latam 2027. Punta Cana, Dominican Republic from August 26 to 29, 2027.',

  'venue.country': 'Dominican Republic',

  'logo.alt': 'PyCon Latam RD logo, Punta Cana',

  'lang.legend': 'Language',
  'lang.switchTo': 'Switch language to {language}',
  'lang.short.es': 'ES',
  'lang.short.en': 'EN',

  'skip.toContent': 'Skip to content',
  'link.newTab': '(opens in a new tab)',

  'brand.name': 'PyCon Latam 2027',
  'brand.place': 'Punta Cana',

  'nav.label': 'Main navigation',
  'nav.about': 'About',
  'nav.overview': 'What is PyCon Latam?',
  'nav.conduct': 'Code of conduct',
  'nav.venue': 'Venue',
  'nav.venueOverview': 'The venue',
  'nav.hotel': 'Hotel',
  'nav.pastEditions': 'Past editions',
  'nav.pastEdition': 'PyCon Latam {year}',
  'editions.label': 'PyCon Latam editions',

  'about.title': 'About',
  'about.lead': 'The conference of the Latin American Python community.',
  'about.body':
    'PyCon Latam is a conference organised by the Py Latam community. Among its goals is to encourage and improve communication, collaboration and integration among developers across Latin America.',

  'venue.title': 'Venue',
  'venue.body':
    'The conference takes place inside the hotel, an all-inclusive beachfront resort. That is where the talks, the workshops and the reunions will be.',
  'venue.hotelLink': 'About the hotel',
  'venue.directions': 'Getting there',

  'hotel.title': 'Hotel',
  'hotel.intro':
    'The conference takes place at the {venue}, an all-inclusive beachfront resort in {city}, {country}.',
  'hotel.body':
    'Talks, workshops and hallway chats all happen inside the hotel: staying at the venue lets you go from a talk to the beach without leaving the resort.',
  'hotel.photoAlt':
    'Aerial view of the hotel gardens and pools, ringed by palm trees and the resort buildings.',
  'hotel.highlights.title': 'The essentials',
  'hotel.highlight.1': 'All-inclusive resort',
  'hotel.highlight.2': 'On the beach',
  'hotel.highlight.3': 'The conference, inside the hotel',
  'hotel.directions.title': 'Getting there',
  'hotel.directions.body':
    'The nearest airport is Punta Cana International Airport (PUJ).',
  'hotel.directions.link': 'View on Google Maps',

  'coc.title': 'Code of conduct',
  'coc.intro':
    'We value the participation of everyone involved in the Python community, and we want every attendee to have a pleasant and fulfilling experience.',
  'coc.psf.lead': 'Inspired by ',
  'coc.psf.link': 'the PSF Code of Conduct',
  'coc.psf.rest':
    ', all participants in the community, including attendees, speakers, volunteers, sponsors and organisers, must show respect and courtesy to others in every interaction during the conference. To that end, everyone involved must follow the code of conduct below.',
  'coc.short.title': 'Short version',
  'coc.short.1': 'Be kind to everyone.',
  'coc.short.2': 'Behave professionally.',
  'coc.short.3': 'Choose your words carefully.',
  'coc.short.4': 'Be respectful of different viewpoints and experiences.',
  'coc.short.5': 'Focus on what is best for the community.',
  'coc.short.6': 'Show empathy in your interactions with others.',
  'coc.long.title': 'Long version',
  'coc.long.1':
    'Everyone is welcome. We want everyone to have a good experience regardless of gender, sexual orientation, physical appearance, disability, race or religion. Py Latam is a community that does not tolerate harassment.',
  'coc.long.2':
    'Be respectful and kind to others. Do not insult or put down others for any personal characteristic. Be professional and completely avoid comments or jokes with sexist, racist or religious overtones.',
  'coc.long.3':
    'Intimidating, stalking, harassing or photographing another participant, inappropriate physical contact and unwelcome sexual attention are prohibited. Participants asked to stop any harassing behaviour are expected to comply immediately.',
  'coc.long.4':
    'Choose your words carefully. This includes all content created by and for the community, which must be appropriate for a professional environment that brings together many backgrounds. Sexual language, innuendo or examples are not appropriate in any context.',
  'coc.long.5':
    'Attendees caught or reported breaking these rules will be asked by one of the organisers to leave the conference, without the right to a refund.',
  'coc.help.title': 'Need help?',
  'coc.help.body':
    'If you are the victim of, or witness to, someone breaking these rules, please email:',
  'coc.help.followup':
    'A member of the committee will take responsibility for the incident. During the conference, the team will always be available to help and keep everyone safe. We truly value your presence at the event, and with your help we want it to be a successful and enjoyable event for everyone.',

  'footer.contact': 'Contact',
  'footer.conductContact': 'Code of conduct',
  'footer.rights': 'All rights reserved.',
  'social.label': 'Social media',
  'social.x': 'PyCon Latam on X (Twitter)',
  'social.instagram': 'PyCon Latam on Instagram',
  'social.linkedin': 'PyCon Latam on LinkedIn',
  'social.facebook': 'PyCon Latam on Facebook',
};

export const DICTIONARIES: Record<Locale, Messages> = { es, en };

/** Replaces `{placeholder}` tokens with the given values. */
export function interpolate(
  template: string,
  values: Readonly<Record<string, string>> = {},
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}
