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
  'venue.tagline':
    'Un destino. Una comunidad. Una experiencia de conferencia todo incluido.',
  'venue.body':
    'Todas las actividades de la conferencia se desarrollarán dentro del resort, incluyendo las charlas magistrales, charlas técnicas, talleres, paneles de discusión, exposiciones de patrocinadores y actividades de networking.',
  'venue.hotelLink': 'Conoce la sede',
  'venue.directions': 'Cómo llegar',

  'venue.airport.puj.name': 'Aeropuerto Internacional de Punta Cana',
  'venue.airport.puj.time': 'aproximadamente 30 minutos',
  'venue.airport.lrm.name': 'Aeropuerto Internacional de La Romana',
  'venue.airport.lrm.time': 'aproximadamente 1 hora',
  'venue.airport.sdq.name': 'Aeropuerto Internacional Las Américas, Santo Domingo',
  'venue.airport.sdq.time': 'aproximadamente 3 horas',

  'hotel.eyebrow': 'Sede de la conferencia',
  'hotel.tagline':
    'Un destino. Una comunidad. Una experiencia de conferencia todo incluido.',
  'hotel.intro':
    'Del 26 al 29 de agosto de 2027, PyCon Latam dará la bienvenida a la comunidad Python internacional en el {venue}, un espectacular resort todo incluido frente al mar, en {country}.',
  'hotel.imagine':
    'Imagina asistir a inspiradoras charlas técnicas, conectar con apasionados de Python de diferentes partes del mundo, compartir ideas durante el almuerzo y terminar el día frente al mar Caribe, ¡todo sin salir de la sede de la conferencia!',
  'hotel.photoAlt':
    'Vista aérea de los jardines y las piscinas del hotel, rodeados de palmeras y edificios del resort.',

  'hotel.experience.title': 'Una experiencia de conferencia única',
  'hotel.experience.1':
    'PyCon Latam reúne tecnología, aprendizaje, comunidad y networking en un extraordinario entorno caribeño.',
  'hotel.experience.2':
    'Todas las actividades de la conferencia se desarrollarán dentro del resort, incluyendo las charlas magistrales, charlas técnicas, talleres, paneles de discusión, exposiciones de patrocinadores y actividades de networking.',
  'hotel.experience.3':
    'Tener el alojamiento y la conferencia en un mismo lugar permite continuar las conversaciones más allá de las salas de conferencias, intercambiar ideas, construir nuevas relaciones y conectar con la comunidad Python internacional durante toda tu estadía.',
  'hotel.photos.spaces': 'Fotos de los salones del hotel',
  'hotel.photos.resort': 'Fotos del resort',
  'hotel.photo.ballroom':
    'El gran salón del hotel, con escenario, pantallas e iluminación de concierto.',
  'hotel.photo.eventRoom':
    'Un salón de eventos montado con mesas redondas y telas en el techo.',
  'hotel.photo.foyer':
    'El vestíbulo de recepción, con sillones blancos y recuerdos de rock en las paredes.',

  'hotel.essentials.title': 'Lo esencial',
  'hotel.essential.1.title': 'Resort todo incluido',
  'hotel.essential.1.text':
    'Alojamiento, gastronomía, bebidas y entretenimiento en un mismo lugar.',
  'hotel.essential.2.title': 'Destino frente al mar',
  'hotel.essential.2.text': 'Descubre la belleza del Caribe.',
  'hotel.essential.3.title': 'Una sola sede',
  'hotel.essential.3.text': 'Todas las actividades de la conferencia dentro del resort.',
  'hotel.essential.4.title': 'Tarifas exclusivas de alojamiento',
  'hotel.essential.4.text':
    'Precios especiales negociados para los participantes de PyCon Latam.',
  'hotel.essential.5.title': 'Acceso a la conferencia incluido',
  'hotel.essential.5.text': 'Sin necesidad de comprar una entrada adicional.',
  'hotel.essential.6.title': 'Networking más allá de las charlas',
  'hotel.essential.6.text': 'Conecta con la comunidad Python durante toda tu estadía.',

  'hotel.pass.title': 'Tu alojamiento es tu entrada a la conferencia',
  'hotel.pass.1':
    'Hemos negociado tarifas especiales de alojamiento exclusivamente para nuestros participantes, permitiéndote disfrutar de la experiencia de un resort todo incluido y acceder al programa completo de PyCon Latam 2027 sin costo adicional.',
  'hotel.pass.2':
    'No necesitas comprar una entrada por separado. Solo reserva tu alojamiento a través de nuestro proceso oficial de reservación y prepárate para vivir la experiencia de PyCon Latam.',
  'hotel.pass.cta': 'Consulta las tarifas y regístrate',

  'hotel.discover.title': 'Descubre el {venue}',
  'hotel.discover.1':
    'Descubre un destino donde la hospitalidad caribeña se encuentra con la energía de la comunidad Python internacional.',
  'hotel.discover.2':
    'Con sus impresionantes playas, espectaculares piscinas, cómodas habitaciones, diversas opciones gastronómicas y actividades de entretenimiento, el resort ofrece un entorno excepcional para aprender, conectar, colaborar y relajarte.',
  'hotel.discover.website': 'Explora el resort: sitio web oficial',
  'hotel.discover.gallery': 'Ver galería oficial de fotografías del hotel',
  'hotel.photo.poolBeach':
    'Piscina rodeada de sombrillas y palmeras, con el mar Caribe al fondo.',
  'hotel.photo.terrace':
    'Terraza del hotel al anochecer, iluminada y reflejada en el agua.',
  'hotel.photo.suite':
    'Una suite del hotel con dos camas, sala de estar y decoración en tonos arena.',

  'hotel.location.title': 'Ubicación y cómo llegar',
  'hotel.location.body':
    'El {venue} se encuentra a aproximadamente 30 minutos del Aeropuerto Internacional de Punta Cana (PUJ), nuestro aeropuerto recomendado para los participantes internacionales.',
  'hotel.location.address': 'Dirección',
  'hotel.location.airports': 'Aeropuertos internacionales cercanos',
  'hotel.location.transport':
    'Puedes llegar al resort en taxi o mediante servicios de traslado privado. Recomendamos organizar tu transporte desde el aeropuerto con anticipación. Los tiempos de traslado pueden variar según el tráfico.',
  'hotel.location.map': 'Ver ubicación en Google Maps',

  'hotel.closing.title': 'Donde Python se encuentra con el Caribe',
  'hotel.closing.body':
    'Cuatro días de tecnología, aprendizaje, comunidad, networking y hospitalidad caribeña, todo en un mismo destino.',
  'hotel.closing.signoff': '¡Nos vemos en Punta Cana, República Dominicana!',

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
  'venue.tagline':
    'One destination. One community. An all-inclusive conference experience.',
  'venue.body':
    'All conference activities will take place within the resort, including keynotes, technical talks, workshops, panel discussions, sponsor exhibitions, and networking events.',
  'venue.hotelLink': 'Explore the venue',
  'venue.directions': 'Getting there',

  'venue.airport.puj.name': 'Punta Cana International Airport',
  'venue.airport.puj.time': 'approximately 30 minutes',
  'venue.airport.lrm.name': 'La Romana International Airport',
  'venue.airport.lrm.time': 'approximately 1 hour',
  'venue.airport.sdq.name': 'Las Américas International Airport, Santo Domingo',
  'venue.airport.sdq.time': 'approximately 3 hours',

  'hotel.eyebrow': 'Conference Venue',
  'hotel.tagline':
    'One destination. One community. An all-inclusive conference experience.',
  'hotel.intro':
    'From August 26 to 29, 2027, PyCon Latam will welcome the global Python community to the {venue}, a spectacular all-inclusive beachfront resort in the {country}.',
  'hotel.imagine':
    'Imagine attending inspiring technical talks, connecting with Python enthusiasts from around the world, sharing ideas over lunch, and ending your day by the Caribbean Sea — all without leaving the conference venue.',
  'hotel.photoAlt':
    'Aerial view of the hotel gardens and pools, ringed by palm trees and the resort buildings.',

  'hotel.experience.title': 'A Unique Conference Experience',
  'hotel.experience.1':
    'PyCon Latam brings together technology, learning, community, and networking in an extraordinary Caribbean setting.',
  'hotel.experience.2':
    'All conference activities will take place within the resort, including keynotes, technical talks, workshops, panel discussions, sponsor exhibitions, and networking events.',
  'hotel.experience.3':
    'Having the conference and accommodations in one location allows conversations to continue beyond the conference rooms, creating opportunities to exchange ideas, build new relationships, and connect with the international Python community throughout your stay.',
  'hotel.photos.spaces': 'Photos of the hotel event spaces',
  'hotel.photos.resort': 'Photos of the resort',
  'hotel.photo.ballroom':
    'The hotel ballroom, with a stage, screens and concert lighting.',
  'hotel.photo.eventRoom':
    'An event room set with round tables and draped fabric on the ceiling.',
  'hotel.photo.foyer':
    'The reception foyer, with white lounge seating and rock memorabilia on the walls.',

  'hotel.essentials.title': 'The Essentials',
  'hotel.essential.1.title': 'All-Inclusive Resort',
  'hotel.essential.1.text':
    'Accommodation, dining, beverages, and entertainment in one place.',
  'hotel.essential.2.title': 'Beachfront Destination',
  'hotel.essential.2.text': 'Experience the beauty of the Caribbean.',
  'hotel.essential.3.title': 'One Conference Venue',
  'hotel.essential.3.text': 'All conference activities take place within the resort.',
  'hotel.essential.4.title': 'Exclusive Hotel Rates',
  'hotel.essential.4.text':
    'Special accommodation rates negotiated for PyCon Latam participants.',
  'hotel.essential.5.title': 'Conference Access Included',
  'hotel.essential.5.text': 'No separate conference ticket required.',
  'hotel.essential.6.title': 'Networking Beyond the Sessions',
  'hotel.essential.6.text': 'Connect with the Python community throughout your stay.',

  'hotel.pass.title': 'Your Hotel Stay Is Your Conference Pass',
  'hotel.pass.1':
    'We have negotiated special accommodation rates exclusively for our participants, allowing you to enjoy the all-inclusive resort experience and access the full PyCon Latam 2027 conference program at no additional cost.',
  'hotel.pass.2':
    'No separate conference ticket required. Simply book your stay through our official reservation process and get ready to experience PyCon Latam.',
  'hotel.pass.cta': 'Explore Rates & Registration',

  'hotel.discover.title': 'Discover the {venue}',
  'hotel.discover.1':
    'Discover a destination where Caribbean hospitality meets the energy of the global Python community.',
  'hotel.discover.2':
    'With its stunning beaches, spectacular swimming pools, comfortable accommodations, diverse dining options, and entertainment, the resort offers an exceptional setting to learn, connect, collaborate, and unwind.',
  'hotel.discover.website': 'Explore the Resort – Official Website',
  'hotel.discover.gallery': 'View the Official Hotel Photo Gallery',
  'hotel.photo.poolBeach':
    'A pool ringed by parasols and palm trees, with the Caribbean Sea behind it.',
  'hotel.photo.terrace': 'A hotel terrace at dusk, lit up and reflected in the water.',
  'hotel.photo.suite': 'A hotel suite with two beds, a lounge area and sand-toned decor.',

  'hotel.location.title': 'Location & Getting Here',
  'hotel.location.body':
    'The {venue} is located approximately 30 minutes from Punta Cana International Airport (PUJ), our recommended airport for international attendees.',
  'hotel.location.address': 'Conference Venue Address',
  'hotel.location.airports': 'Nearby International Airports',
  'hotel.location.transport':
    'The resort can be reached by taxi or private airport transfer. We recommend arranging your airport transport in advance. Travel times may vary with traffic.',
  'hotel.location.map': 'View Location on Google Maps',

  'hotel.closing.title': 'Where Python Meets the Caribbean',
  'hotel.closing.body':
    'Four days of technology, learning, community, networking, and Caribbean hospitality — all in one destination.',
  'hotel.closing.signoff': 'See you in Punta Cana, Dominican Republic!',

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
