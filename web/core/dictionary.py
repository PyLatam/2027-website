"""All user-facing copy. Keys are flat and namespaced with dots.

The keys mirror legacy-react/src/i18n/dictionary.ts so the two sites can be
compared side by side, and `core.test_pages` checks every shared key against
the React copy. `ES` is the reference: a test fails if `EN` is missing a key or
has an extra one, so translations can never drift.
"""

import re
from collections.abc import Mapping

from core.locales import Locale

ES: dict[str, str] = {
    "meta.title": "PyCon Latam 2027 — Punta Cana, República Dominicana",
    "meta.description": (
        "PyCon Latam 2027 nos lleva a Punta Cana, República Dominicana del 26 al 29 de "
        "agosto de 2027. La conferencia de la comunidad Python de Latinoamérica."
    ),
    "meta.conduct.title": "Código de conducta — PyCon Latam 2027",
    "meta.conduct.description": (
        "El código de conducta de PyCon Latam 2027: cómo esperamos que nos tratemos y a "
        "quién escribir si necesitas ayuda."
    ),
    "meta.hotel.title": "Hotel — PyCon Latam 2027",
    "meta.hotel.description": (
        "PyCon Latam 2027 se celebra en el Hard Rock Hotel & Casino Punta Cana, República "
        "Dominicana, del 26 al 29 de agosto de 2027."
    ),
    "meta.sponsor.title": "Conviértete en patrocinador — PyCon Latam 2027",
    "meta.sponsor.description": (
        "Patrocina PyCon Latam 2027: conecta con talento, impulsa la innovación y "
        "fortalece la comunidad Python de Latinoamérica. Del 26 al 29 de agosto de 2027 en "
        "Punta Cana, República Dominicana."
    ),
    "meta.about.title": "Acerca de — PyCon Latam 2027",
    "meta.about.description": (
        "Qué es PyCon Latam, la conferencia de la comunidad Python de Latinoamérica: "
        "programa, tracks, fechas y quiénes la hacen posible. Del 26 al 29 de agosto de "
        "2027 en Punta Cana."
    ),
    # Django only: head text the React site keeps as literals in each page's
    # index.html (Open Graph, JSON-LD), rendered here per language.
    "meta.ogDescription": "Nos vemos en Punta Cana, República Dominicana. 26 – 29 de agosto, 2027.",
    "meta.eventDescription": (
        "PyCon Latam 2027 en Punta Cana, República Dominicana. 26 – 29 de agosto de 2027."
    ),
    "meta.conduct.ogDescription": (
        "Cómo esperamos que nos tratemos en PyCon Latam 2027, y a quién escribir si "
        "necesitas ayuda: conducta@pylatam.org."
    ),
    "hero.eyebrow": "PyCon Latam 2027",
    "hero.city": "Punta Cana",
    "hero.country": "República Dominicana",
    "hero.dates": "26 – 29 de agosto, 2027",
    "hero.aria": (
        "PyCon Latam 2027. Punta Cana, República Dominicana del 26 al 29 de agosto de 2027."
    ),
    "venue.country": "República Dominicana",
    "logo.alt": "Logotipo de PyCon Latam RD, Punta Cana",
    "lang.legend": "Idioma",
    "lang.switchTo": "Cambiar idioma a {language}",
    "lang.short.es": "ES",
    "lang.short.en": "EN",
    "skip.toContent": "Saltar al contenido",
    "link.newTab": "(se abre en una pestaña nueva)",
    "brand.name": "PyCon Latam 2027",
    "brand.place": "Punta Cana",
    "nav.label": "Navegación principal",
    "nav.about": "Acerca de",
    "nav.overview": "¿Qué es PyCon Latam?",
    "nav.conduct": "Código de conducta",
    "nav.venue": "Sede",
    "nav.venueOverview": "La sede",
    "nav.hotel": "Hotel",
    "nav.sponsors": "Sponsors",
    "nav.becomeSponsor": "Conviértete en patrocinador",
    "nav.sponsorProspectus": "Prospecto de patrocinio",
    "nav.pastEditions": "Ediciones anteriores",
    "nav.pastEdition": "PyCon Latam {year}",
    "editions.label": "Ediciones de PyCon Latam",
    "about.title": "Acerca de",
    "about.lead": "La conferencia de la comunidad Python de Latinoamérica.",
    "about.more": "Conoce más sobre PyCon Latam",
    "about.glance.label": "PyCon Latam 2027 en cifras",
    "about.glance.since.value": "2019",
    "about.glance.since.label": "Primera edición",
    "about.glance.days.value": "4",
    "about.glance.days.label": "Días de conferencia",
    "about.glance.tracks.value": "3",
    "about.glance.tracks.label": "Tracks",
    "about.glance.keynotes.value": "2",
    "about.glance.keynotes.label": "Charlas magistrales",
    "about.kids.title": "Taller de Python para niños y niñas",
    "about.what.title": "¿Qué es PyCon Latam?",
    "about.what.intro.lead": "¡Nos emociona dar la bienvenida a la comunidad Python mundial al ",
    "about.what.intro.rest": ", en República Dominicana, para celebrar PyCon Latam 2027!",
    "about.what.1": (
        "PyCon Latam es una conferencia internacional impulsada y organizada por la "
        "comunidad Py Latam, que reúne a personas que utilizan, desarrollan y comparten la "
        "pasión por el lenguaje de programación Python."
    ),
    "about.what.2": (
        "Desde su primera edición en 2019, PyCon Latam se ha dedicado a fomentar la "
        "comunicación, la colaboración y la integración entre desarrolladores y "
        "comunidades tecnológicas de toda Latinoamérica, fortaleciendo al mismo tiempo los "
        "vínculos con el ecosistema Python mundial."
    ),
    "about.what.3": (
        "Nuestra conferencia celebra la tecnología, el código abierto, la diversidad y el "
        "poder de la comunidad, creando oportunidades para que personas de diferentes "
        "países, culturas y trayectorias puedan aprender, conectar y crecer juntas."
    ),
    "about.happens.title": "¿Qué sucede en PyCon Latam?",
    "about.happens.1": (
        "Del 26 al 29 de agosto de 2027, PyCon Latam reunirá a la comunidad Python mundial "
        "en el corazón del Caribe para vivir una emocionante experiencia llena de "
        "aprendizaje, innovación, colaboración y networking."
    ),
    "about.happens.2": (
        "El programa de este año contará con dos inspiradoras charlas magistrales "
        "(keynotes), charlas técnicas, talleres prácticos, charlas relámpago (lightning "
        "talks), interesantes paneles de discusión y un área de exposición donde nuestros "
        "patrocinadores presentarán sus tecnologías, productos y servicios innovadores."
    ),
    "about.tracks.intro": (
        "Como parte de nuestro compromiso de conectar a la comunidad Python "
        "latinoamericana con la comunidad internacional, PyCon Latam 2027 contará con tres "
        "tracks de conferencias:"
    ),
    "about.track.es.title": "Track en español",
    "about.track.es.text": "Charlas técnicas y presentaciones impartidas en español.",
    "about.track.en.title": "Track en inglés",
    "about.track.en.text": (
        "Charlas técnicas y presentaciones impartidas en inglés, dando la bienvenida a "
        "entusiastas de Python de todo el mundo."
    ),
    "about.track.ai.title": "Track de Inteligencia Artificial y Ciberseguridad",
    "about.track.ai.text": (
        "Un nuevo espacio especializado y multilingüe dedicado a la inteligencia "
        "artificial, la ciberseguridad, las tecnologías emergentes y sus aplicaciones "
        "dentro del ecosistema Python."
    ),
    "about.happens.3": (
        "Más allá del programa técnico, los asistentes tendrán la oportunidad de "
        "participar en actividades comunitarias, paneles de PyLadies y de profesionales "
        "del sector tecnológico, eventos de networking y nuestra tradicional recepción de "
        "bienvenida."
    ),
    "about.kids.lead": (
        "También nos entusiasma continuar con nuestro taller anual de Python para niños y "
        "niñas, en colaboración con "
    ),
    "about.kids.link": "Nuevo Foundation",
    "about.kids.rest": (
        ", inspirando a las nuevas generaciones a explorar la programación, la tecnología "
        "y el pensamiento computacional en un ambiente divertido, inclusivo y acogedor."
    ),
    "about.happens.4": (
        "Algunas de las experiencias más memorables de PyCon Latam ocurren fuera de las "
        "salas de conferencias. Desde conversaciones espontáneas e intercambios de "
        "conocimientos hasta nuevas amistades y colaboraciones profesionales, nuestra "
        "conferencia crea oportunidades para conectar con personas que comparten tu pasión "
        "por la tecnología."
    ),
    "about.dates.title": "Fechas de PyCon Latam 2027",
    "about.date.1.label": "Recepción de bienvenida",
    "about.date.1.day": "26",
    "about.date.1.when": "Jueves 26 de agosto de 2027",
    "about.date.2.label": "Conferencia principal",
    "about.date.2.day": "27 – 28",
    "about.date.2.when": "Viernes 27 y sábado 28 de agosto de 2027",
    "about.date.3.label": "Networking y regreso a casa",
    "about.date.3.day": "29",
    "about.date.month": "agosto",
    "about.date.3.when": "Domingo 29 de agosto de 2027",
    "about.date.3.note": "Los detalles de la actividad de networking se anunciarán próximamente.",
    "about.who.title": "¿Quiénes asisten a PyCon Latam?",
    "about.who.1": (
        "PyCon Latam da la bienvenida a un público diverso e internacional, desde personas "
        "que están dando sus primeros pasos con Python hasta desarrolladores "
        "experimentados, expertos de la industria, contribuidores de código abierto y "
        "líderes de comunidades tecnológicas."
    ),
    "about.who.2": (
        "Nuestra comunidad reúne a profesionales de la ingeniería de software, la ciencia "
        "de datos, la inteligencia artificial, el aprendizaje automático y la "
        "ciberseguridad, así como a investigadores, educadores, estudiantes, emprendedores "
        "y entusiastas de la tecnología de Latinoamérica y de todo el mundo."
    ),
    "about.who.3": (
        "Ya sea que estés aprendiendo Python, desarrollando soluciones innovadoras, "
        "contribuyendo a proyectos de código abierto o construyendo comunidades "
        "tecnológicas, en PyCon Latam encontrarás un espacio para aprender, compartir y "
        "conectar."
    ),
    "about.who.4": (
        "Para las empresas y organizaciones, PyCon Latam ofrece una valiosa oportunidad de "
        "interactuar directamente con una comunidad apasionada por la tecnología, conectar "
        "con talento internacional, presentar innovaciones y construir relaciones "
        "significativas dentro del ecosistema Python latinoamericano y mundial."
    ),
    "about.who.conduct.lead": (
        "Creemos que la diversidad fortalece nuestra comunidad y estamos comprometidos con "
        "ofrecer una experiencia acogedora, inclusiva, respetuosa y segura para todas las "
        "personas. Invitamos a todos los participantes a contribuir al cumplimiento de "
        "estos valores respetando nuestro "
    ),
    "about.who.conduct.link": "Código de Conducta",
    "about.who.conduct.rest": ".",
    "about.makers.title": "¿Quiénes hacen posible PyCon Latam?",
    "about.makers.1": (
        "PyCon Latam es organizada por la comunidad Py Latam y es posible gracias a un "
        "equipo de personas voluntarias que comparten la pasión por Python, el código "
        "abierto, la educación y la construcción de comunidades."
    ),
    "about.makers.2": (
        "Desde 2019, nuestra conferencia ha conectado a las comunidades Python más allá de "
        "las fronteras, creando espacios para el intercambio de conocimientos, la "
        "colaboración, el desarrollo profesional y la creación de vínculos significativos."
    ),
    "about.makers.3": (
        "En 2027, nuestra trayectoria continúa en República Dominicana, ampliando nuestro "
        "alcance internacional y fortaleciendo los lazos entre Latinoamérica y la "
        "comunidad Python mundial."
    ),
    "about.makers.4": (
        "PyCon Latam es posible gracias al esfuerzo colectivo de nuestro equipo "
        "organizador, voluntarios, ponentes, comunidades colaboradoras, asistentes y al "
        "generoso apoyo de nuestros patrocinadores."
    ),
    "about.makers.5": (
        "Nuestros patrocinadores desempeñan un papel fundamental en la realización de la "
        "conferencia, ayudándonos a crear experiencias de aprendizaje enriquecedoras, "
        "fomentar la innovación y generar oportunidades para el crecimiento continuo de la "
        "comunidad Python."
    ),
    "about.makers.6": (
        "Invitamos a las empresas y organizaciones que comparten nuestro compromiso con la "
        "tecnología, la educación, la diversidad y el código abierto a sumarse y apoyar "
        "nuestra misión."
    ),
    "about.makers.sponsor": (
        "¡Conviértete en patrocinador y forma parte del futuro de Python en Latinoamérica!"
    ),
    "about.closing": "Estamos deseando darte la bienvenida a PyCon Latam 2027.",
    "about.signoff": "¡Nos vemos en Punta Cana!",
    "about.contact.title": "Contacto",
    "about.contact.1": (
        "¿Tienes preguntas sobre PyCon Latam 2027, las oportunidades de patrocinio o "
        "información general sobre la conferencia?"
    ),
    "about.contact.2": "¡Nos encantaría saber de ti!",
    "venue.title": "Sede",
    "venue.tagline": "Un destino. Una comunidad. Una experiencia de conferencia todo incluido.",
    "venue.body": (
        "Todas las actividades de la conferencia se desarrollarán dentro del resort, "
        "incluyendo las charlas magistrales, charlas técnicas, talleres, paneles de "
        "discusión, exposiciones de patrocinadores y actividades de networking."
    ),
    "venue.hotelLink": "Conoce la sede",
    "venue.directions": "Cómo llegar",
    "venue.airport.puj.name": "Aeropuerto Internacional de Punta Cana",
    "venue.airport.puj.time": "aproximadamente 30 minutos",
    "venue.airport.puj.short": "30 min",
    "venue.airport.lrm.name": "Aeropuerto Internacional de La Romana",
    "venue.airport.lrm.time": "aproximadamente 1 hora",
    "venue.airport.lrm.short": "1 h",
    "venue.airport.sdq.name": "Aeropuerto Internacional Las Américas, Santo Domingo",
    "venue.airport.sdq.time": "aproximadamente 3 horas",
    "venue.airport.sdq.short": "3 h",
    "hotel.eyebrow": "Sede de la conferencia",
    "hotel.tagline": "Un destino. Una comunidad. Una experiencia de conferencia todo incluido.",
    "hotel.intro": (
        "Del 26 al 29 de agosto de 2027, PyCon Latam dará la bienvenida a la comunidad "
        "Python internacional en el {venue}, un espectacular resort todo incluido frente "
        "al mar, en {country}."
    ),
    "hotel.imagine": (
        "Imagina asistir a inspiradoras charlas técnicas, conectar con apasionados de "
        "Python de diferentes partes del mundo, compartir ideas durante el almuerzo y "
        "terminar el día frente al mar Caribe, ¡todo sin salir de la sede de la "
        "conferencia!"
    ),
    "hotel.photoAlt": (
        "Vista aérea del resort: la entrada, los edificios, las piscinas y, al fondo, la "
        "playa y el mar Caribe."
    ),
    "hotel.experience.title": "Una experiencia de conferencia única",
    "hotel.experience.1": (
        "PyCon Latam reúne tecnología, aprendizaje, comunidad y networking en un "
        "extraordinario entorno caribeño."
    ),
    "hotel.experience.2": (
        "Todas las actividades de la conferencia se desarrollarán dentro del resort, "
        "incluyendo las charlas magistrales, charlas técnicas, talleres, paneles de "
        "discusión, exposiciones de patrocinadores y actividades de networking."
    ),
    "hotel.experience.3": (
        "Tener el alojamiento y la conferencia en un mismo lugar permite continuar las "
        "conversaciones más allá de las salas de conferencias, intercambiar ideas, "
        "construir nuevas relaciones y conectar con la comunidad Python internacional "
        "durante toda tu estadía."
    ),
    "hotel.photos.spaces": "Fotos de los salones del hotel",
    "hotel.photos.resort": "Fotos del resort",
    "hotel.photo.ballroom": (
        "El gran salón del hotel, con escenario, pantallas e iluminación de concierto."
    ),
    "hotel.photo.eventRoom": "Un salón de eventos montado con mesas redondas y telas en el techo.",
    "hotel.photo.foyer": (
        "El vestíbulo de recepción, con sillones blancos y recuerdos de rock en las paredes."
    ),
    "hotel.essentials.title": "Lo esencial",
    "hotel.essential.1.title": "Resort todo incluido",
    "hotel.essential.1.text": (
        "Alojamiento, gastronomía, bebidas y entretenimiento en un mismo lugar."
    ),
    "hotel.essential.2.title": "Destino frente al mar",
    "hotel.essential.2.text": "Descubre la belleza del Caribe.",
    "hotel.essential.3.title": "Una sola sede",
    "hotel.essential.3.text": "Todas las actividades de la conferencia dentro del resort.",
    "hotel.essential.4.title": "Tarifas exclusivas de alojamiento",
    "hotel.essential.4.text": (
        "Precios especiales negociados para los participantes de PyCon Latam."
    ),
    "hotel.essential.5.title": "Acceso a la conferencia incluido",
    "hotel.essential.5.text": "Sin necesidad de comprar una entrada adicional.",
    "hotel.essential.6.title": "Networking más allá de las charlas",
    "hotel.essential.6.text": "Conecta con la comunidad Python durante toda tu estadía.",
    "hotel.pass.title": "Tu alojamiento es tu entrada a la conferencia",
    "hotel.pass.1": (
        "Hemos negociado tarifas especiales de alojamiento exclusivamente para nuestros "
        "participantes, permitiéndote disfrutar de la experiencia de un resort todo "
        "incluido y acceder al programa completo de PyCon Latam 2027 sin costo adicional."
    ),
    "hotel.pass.2": (
        "No necesitas comprar una entrada por separado. Solo reserva tu alojamiento a "
        "través de nuestro proceso oficial de reservación y prepárate para vivir la "
        "experiencia de PyCon Latam."
    ),
    "hotel.pass.cta": "Consulta las tarifas y regístrate",
    "hotel.discover.title": "Descubre el {venue}",
    "hotel.discover.1": (
        "Descubre un destino donde la hospitalidad caribeña se encuentra con la energía de "
        "la comunidad Python internacional."
    ),
    "hotel.discover.2": (
        "Con sus impresionantes playas, espectaculares piscinas, cómodas habitaciones, "
        "diversas opciones gastronómicas y actividades de entretenimiento, el resort "
        "ofrece un entorno excepcional para aprender, conectar, colaborar y relajarte."
    ),
    "hotel.discover.website": "Explora el resort: sitio web oficial",
    "hotel.discover.gallery": "Ver galería oficial de fotografías del hotel",
    "hotel.photo.poolBeach": (
        "Piscina rodeada de sombrillas y palmeras, con el mar Caribe al fondo."
    ),
    "hotel.photo.terrace": "Terraza del hotel al anochecer, iluminada y reflejada en el agua.",
    "hotel.photo.suite": (
        "Una suite del hotel con dos camas, sala de estar y decoración en tonos arena."
    ),
    "hotel.location.title": "Ubicación y cómo llegar",
    "hotel.location.body": (
        "El {venue} se encuentra a aproximadamente 30 minutos del Aeropuerto Internacional "
        "de Punta Cana (PUJ), nuestro aeropuerto recomendado para los participantes "
        "internacionales."
    ),
    "hotel.location.address": "Dirección",
    "hotel.location.airports": "Aeropuertos internacionales cercanos",
    "hotel.location.approx": "aprox.",
    "hotel.location.recommended": "Recomendado",
    "hotel.location.transport": (
        "Puedes llegar al resort en taxi o mediante servicios de traslado privado. "
        "Recomendamos organizar tu transporte desde el aeropuerto con anticipación. Los "
        "tiempos de traslado pueden variar según el tráfico."
    ),
    "hotel.location.map": "Ver ubicación en Google Maps",
    "hotel.closing.title": "Donde Python se encuentra con el Caribe",
    "hotel.closing.body": (
        "Cuatro días de tecnología, aprendizaje, comunidad, networking y hospitalidad "
        "caribeña, todo en un mismo destino."
    ),
    "hotel.closing.signoff": "¡Nos vemos en Punta Cana, República Dominicana!",
    "sponsor.title": "Conviértete en patrocinador",
    "sponsor.tagline": (
        "Conecta con el talento. Impulsa la innovación. Fortalece la comunidad Python."
    ),
    "sponsor.prospectus": "Ver prospecto de patrocinio",
    "sponsor.intro.1": (
        "Únete a nosotros para apoyar PyCon Latam 2027, un encuentro internacional que "
        "reúne a desarrolladores, profesionales de la tecnología, contribuidores de código "
        "abierto y líderes de comunidades de Latinoamérica y de todo el mundo."
    ),
    "sponsor.intro.2": (
        "Del 26 al 29 de agosto de 2027, la comunidad Python mundial se reunirá en el "
        "{venue}, en {country}, para disfrutar de cuatro días de aprendizaje, "
        "colaboración, innovación y networking."
    ),
    "sponsor.intro.3": (
        "Desde 2019, PyCon Latam ha construido puentes entre las comunidades tecnológicas "
        "de Latinoamérica y el ecosistema Python mundial. Al convertirte en patrocinador, "
        "tu organización pasa a formar parte de esta misión, mientras accede a valiosas "
        "oportunidades para conectar con una comunidad tecnológica apasionada y diversa."
    ),
    "sponsor.why.title": "¿Por qué patrocinar PyCon Latam?",
    "sponsor.why.1.title": "Visibilidad y posicionamiento de marca",
    "sponsor.why.1.text": (
        "Fortalece la presencia de tu marca dentro del ecosistema tecnológico "
        "latinoamericano e internacional. Presenta tus productos, servicios y soluciones "
        "innovadoras ante una comunidad de desarrolladores, profesionales de la tecnología "
        "y potenciales clientes."
    ),
    "sponsor.why.2.title": "Talento y reclutamiento",
    "sponsor.why.2.text": (
        "Conecta con talento emergente y profesionales experimentados en ingeniería de "
        "software, ciencia de datos, inteligencia artificial, aprendizaje automático, "
        "ciberseguridad y otras áreas tecnológicas. Construye relaciones con quienes "
        "podrían convertirse en tus futuros colaboradores y miembros de tu equipo."
    ),
    "sponsor.why.3.title": "Oportunidades de negocio y networking",
    "sponsor.why.3.text": (
        "Interactúa directamente con asistentes, profesionales de la industria, líderes de "
        "comunidades y otras organizaciones patrocinadoras. Descubre nuevas oportunidades "
        "de negocio, establece alianzas estratégicas y construye relaciones que "
        "trasciendan la conferencia."
    ),
    "sponsor.why.4.title": "Alcance internacional",
    "sponsor.why.4.text": (
        "Con tracks dedicados en español e inglés, además de un track especializado y "
        "multilingüe de Inteligencia Artificial y Ciberseguridad, PyCon Latam 2027 ofrece "
        "oportunidades para que tu organización conecte tanto con el público "
        "latinoamericano como con el internacional."
    ),
    "sponsor.why.5.title": "Diversidad e inclusión",
    "sponsor.why.5.text": (
        "Demuestra el compromiso de tu organización con una industria tecnológica más "
        "diversa, equitativa e inclusiva. Tu apoyo nos ayuda a construir un entorno "
        "acogedor donde personas de diferentes trayectorias puedan participar, aprender y "
        "crecer."
    ),
    "sponsor.why.6.title": "Apoyo al código abierto y al crecimiento de la comunidad",
    "sponsor.why.6.text": (
        "Contribuye al desarrollo continuo del ecosistema Python mediante el apoyo a la "
        "educación, el intercambio de conocimientos, las iniciativas comunitarias y las "
        "oportunidades para las nuevas generaciones de profesionales tecnológicos."
    ),
    "sponsor.unique.title": "Una oportunidad única para conectar",
    "sponsor.unique.1": (
        "PyCon Latam 2027 ofrece una experiencia de conferencia diferente, donde todas las "
        "actividades se desarrollan dentro de un resort todo incluido frente al mar."
    ),
    "sponsor.unique.2": (
        "Más allá de las sesiones tradicionales de la conferencia y las exposiciones de "
        "patrocinadores, este formato crea oportunidades de interacción durante todo el "
        "evento, desde conversaciones informales durante las comidas hasta actividades de "
        "networking especialmente organizadas."
    ),
    "sponsor.unique.3": (
        "Es un entorno donde las relaciones profesionales crecen de manera natural, las "
        "ideas se convierten en colaboraciones y las organizaciones pueden construir "
        "vínculos duraderos con la comunidad."
    ),
    "sponsor.unique.photoAlt": (
        "Salón de eventos del hotel montado con mesas redondas, escenario y telas en el techo."
    ),
    "sponsor.impact.title": "Tu patrocinio marca la diferencia",
    "sponsor.impact.1": (
        "PyCon Latam es una conferencia impulsada por la comunidad, que se hace posible "
        "gracias a la dedicación de nuestros voluntarios y al generoso apoyo de nuestros "
        "patrocinadores."
    ),
    "sponsor.impact.2": (
        "Tu contribución nos ayuda a ofrecer una experiencia de conferencia de calidad, al "
        "mismo tiempo que impulsa el crecimiento, la accesibilidad y la sostenibilidad de "
        "la comunidad Python en Latinoamérica."
    ),
    "sponsor.impact.supports": "Las contribuciones de nuestros patrocinadores ayudan a financiar:",
    "sponsor.fund.production.title": "Organización y producción de la conferencia",
    "sponsor.fund.production.1": "Espacios e infraestructura del evento.",
    "sponsor.fund.production.2": "Equipos audiovisuales y servicios técnicos.",
    "sponsor.fund.production.3": "Materiales y comunicación de la conferencia.",
    "sponsor.fund.production.4": "Desarrollo del programa y operación del evento.",
    "sponsor.fund.aid.title": "Ayuda financiera y accesibilidad",
    "sponsor.fund.aid.text": (
        "Contribuyendo a reducir las barreras económicas para miembros de la comunidad "
        "que, de otro modo, no podrían asistir a la conferencia."
    ),
    "sponsor.fund.community.title": "Iniciativas comunitarias y educativas",
    "sponsor.fund.community.lead": (
        "Apoyando actividades que promueven el intercambio de conocimientos, la "
        "diversidad, la inclusión, el desarrollo profesional y la educación tecnológica, "
        "incluyendo nuestro taller anual de Python para niños y niñas en colaboración con "
    ),
    "sponsor.fund.community.rest": ".",
    "sponsor.impact.together": (
        "Juntos podemos crear oportunidades, impulsar el talento y fortalecer el "
        "ecosistema Python en Latinoamérica y más allá de nuestras fronteras."
    ),
    "sponsor.contact.title": "Hagamos posible PyCon Latam 2027 juntos",
    "sponsor.contact.1": (
        "Nos encantaría colaborar con tu organización para crear una experiencia de "
        "conferencia memorable y de gran impacto."
    ),
    "sponsor.contact.2": (
        "Para consultas sobre patrocinio o para conversar sobre cómo tu organización puede "
        "participar, contáctanos a través de:"
    ),
    "sponsor.contact.future": "Forma parte del futuro de Python en Latinoamérica.",
    "sponsor.contact.motto": "Donde Python se encuentra con el Caribe.",
    "coc.title": "Código de conducta",
    "coc.intro": (
        "Valoramos la participación de todos los involucrados en la comunidad Python y "
        "queremos que todos los asistentes tengan una experiencia agradable y "
        "satisfactoria."
    ),
    "coc.psf.lead": "Inspirados en ",
    "coc.psf.link": "el código de conducta de la PSF",
    "coc.psf.rest": (
        ", todos los participantes en la comunidad, incluidos asistentes, ponentes, "
        "voluntarios, patrocinadores y organizadores, deberán mostrar respeto y cortesía a "
        "los demás en cada interacción que se lleve a cabo durante la conferencia. Para "
        "lograr lo anterior, cualquier persona involucrada deberá seguir el siguiente "
        "código de conducta."
    ),
    "coc.short.title": "Versión corta",
    "coc.short.1": "Sé amable con todos.",
    "coc.short.2": "Compórtate profesionalmente.",
    "coc.short.3": "Elige con cuidado tus palabras.",
    "coc.short.4": "Sé respetuoso de puntos de vista y experiencias diferentes.",
    "coc.short.5": "Enfócate en hacer lo mejor para la comunidad.",
    "coc.short.6": "Demuestra empatía en tus interacciones con otros.",
    "coc.long.title": "Versión larga",
    "coc.long.1": (
        "Todos son bienvenidos. Queremos que la experiencia de todos sea buena sin "
        "importar el género, orientación sexual, apariencia física, discapacidades, raza o "
        "religión. Py Latam es una comunidad que no tolera el acoso."
    ),
    "coc.long.2": (
        "Sé respetuoso y amable con los demás. No insultes o expongas a los demás por "
        "alguna característica personal. Sé profesional y evita por completo hacer "
        "comentarios o chistes con tonos sexistas, racistas o sobre religión."
    ),
    "coc.long.3": (
        "Está prohibido intimidar, seguir, acosar, fotografiar, hacer contacto físico "
        "inapropiado y prestar atención sexual no deseada a algún otro participante del "
        "evento. Se espera que los participantes a los que se les indique desistir de "
        "cualquier comportamiento de acoso cumplan de inmediato."
    ),
    "coc.long.4": (
        "Elige con cuidado tus palabras. En esto están incluidos todos los contenidos "
        "generados por y para la comunidad. Deberán ser apropiados para un ambiente "
        "profesional que incluya múltiples experiencias. Lenguaje, implicaciones o "
        "ejemplos con temática sexual no son considerados apropiados en ningún contexto."
    ),
    "coc.long.5": (
        "A los asistentes que sean sorprendidos o denunciados incumpliendo estas reglas se "
        "les pedirá, por uno de los organizadores, que abandonen la conferencia sin "
        "derecho a pedir reembolso de lo invertido."
    ),
    "coc.help.title": "¿Necesitas ayuda?",
    "coc.help.body": (
        "Si eres víctima o testigo de alguien incumpliendo estas reglas, por favor manda "
        "un correo a:"
    ),
    "coc.help.followup": (
        "Alguien del comité se hará responsable de la incidencia. Durante la conferencia, "
        "el equipo estará siempre disponible para ayudar y garantizar la seguridad de "
        "todos. Valoramos mucho tu presencia en el evento y queremos que con tu ayuda sea "
        "un evento exitoso y grato para todos."
    ),
    "footer.contact": "Contacto",
    "footer.generalContact": "Información general",
    "footer.conductContact": "Código de conducta",
    "footer.rights": "Todos los derechos reservados.",
    "social.label": "Redes sociales",
    "social.x": "X (Twitter) de PyCon Latam",
    "social.instagram": "Instagram de PyCon Latam",
    "social.linkedin": "LinkedIn de PyCon Latam",
    "social.facebook": "Facebook de PyCon Latam",
}

EN: dict[str, str] = {
    "meta.title": "PyCon Latam 2027 — Punta Cana, Dominican Republic",
    "meta.description": (
        "PyCon Latam 2027 takes us to Punta Cana, Dominican Republic from August 26 to 29, "
        "2027. The conference of the Latin American Python community."
    ),
    "meta.conduct.title": "Code of conduct — PyCon Latam 2027",
    "meta.conduct.description": (
        "The PyCon Latam 2027 code of conduct: how we expect to treat each other, and who "
        "to write to if you need help."
    ),
    "meta.hotel.title": "Hotel — PyCon Latam 2027",
    "meta.hotel.description": (
        "PyCon Latam 2027 takes place at the Hard Rock Hotel & Casino Punta Cana, "
        "Dominican Republic, from August 26 to 29, 2027."
    ),
    "meta.sponsor.title": "Become a Sponsor — PyCon Latam 2027",
    "meta.sponsor.description": (
        "Sponsor PyCon Latam 2027: connect with talent, drive innovation and empower the "
        "Latin American Python community. August 26 to 29, 2027 in Punta Cana, Dominican "
        "Republic."
    ),
    "meta.about.title": "About — PyCon Latam 2027",
    "meta.about.description": (
        "What PyCon Latam is, the conference of the Latin American Python community: "
        "program, tracks, dates and who makes it possible. August 26 to 29, 2027 in Punta "
        "Cana."
    ),
    # Django only: head text the React site keeps as literals in each page's
    # index.html (Open Graph, JSON-LD), rendered here per language.
    "meta.ogDescription": "See you in Punta Cana, Dominican Republic. August 26 – 29, 2027.",
    "meta.eventDescription": (
        "PyCon Latam 2027 in Punta Cana, Dominican Republic. August 26 – 29, 2027."
    ),
    "meta.conduct.ogDescription": (
        "How we expect to treat each other at PyCon Latam 2027, and who to write to if you "
        "need help: conducta@pylatam.org."
    ),
    "hero.eyebrow": "PyCon Latam 2027",
    "hero.city": "Punta Cana",
    "hero.country": "Dominican Republic",
    "hero.dates": "August 26 – 29, 2027",
    "hero.aria": "PyCon Latam 2027. Punta Cana, Dominican Republic from August 26 to 29, 2027.",
    "venue.country": "Dominican Republic",
    "logo.alt": "PyCon Latam RD logo, Punta Cana",
    "lang.legend": "Language",
    "lang.switchTo": "Switch language to {language}",
    "lang.short.es": "ES",
    "lang.short.en": "EN",
    "skip.toContent": "Skip to content",
    "link.newTab": "(opens in a new tab)",
    "brand.name": "PyCon Latam 2027",
    "brand.place": "Punta Cana",
    "nav.label": "Main navigation",
    "nav.about": "About",
    "nav.overview": "What is PyCon Latam?",
    "nav.conduct": "Code of conduct",
    "nav.venue": "Venue",
    "nav.venueOverview": "The venue",
    "nav.hotel": "Hotel",
    "nav.sponsors": "Sponsors",
    "nav.becomeSponsor": "Become a Sponsor",
    "nav.sponsorProspectus": "Sponsorship prospectus",
    "nav.pastEditions": "Past editions",
    "nav.pastEdition": "PyCon Latam {year}",
    "editions.label": "PyCon Latam editions",
    "about.title": "About",
    "about.lead": "The conference of the Latin American Python community.",
    "about.more": "More about PyCon Latam",
    "about.glance.label": "PyCon Latam 2027 at a glance",
    "about.glance.since.value": "2019",
    "about.glance.since.label": "First edition",
    "about.glance.days.value": "4",
    "about.glance.days.label": "Conference days",
    "about.glance.tracks.value": "3",
    "about.glance.tracks.label": "Tracks",
    "about.glance.keynotes.value": "2",
    "about.glance.keynotes.label": "Keynote speakers",
    "about.kids.title": "Python workshop for children",
    "about.what.title": "What is PyCon Latam?",
    "about.what.intro.lead": "We are excited to welcome the global Python community to the ",
    "about.what.intro.rest": " in the Dominican Republic for PyCon Latam 2027!",
    "about.what.1": (
        "PyCon Latam is an international, community-driven conference organized by the Py "
        "Latam community, bringing together people who use, develop, and share a passion "
        "for the Python programming language."
    ),
    "about.what.2": (
        "Since its first edition in 2019, PyCon Latam has been dedicated to fostering "
        "communication, collaboration, and integration among developers and technology "
        "communities across Latin America, while strengthening connections with the global "
        "Python ecosystem."
    ),
    "about.what.3": (
        "Our conference celebrates technology, open source, diversity, and the power of "
        "community, creating opportunities for people from different countries, cultures, "
        "and backgrounds to learn, connect, and grow together."
    ),
    "about.happens.title": "What happens at PyCon Latam?",
    "about.happens.1": (
        "From August 26 to 29, 2027, PyCon Latam will bring the global Python community "
        "together in the heart of the Caribbean for an exciting experience filled with "
        "learning, innovation, collaboration, and networking."
    ),
    "about.happens.2": (
        "This year's program will feature two inspiring keynote speakers, technical talks, "
        "hands-on workshops, lightning talks, engaging panel discussions, and an "
        "exhibition area featuring our sponsors and their innovative technologies, "
        "products, and services."
    ),
    "about.tracks.intro": (
        "As part of our commitment to connecting the Latin American and international "
        "Python communities, PyCon Latam 2027 will feature three dedicated conference "
        "tracks:"
    ),
    "about.track.es.title": "Spanish Track",
    "about.track.es.text": "Technical talks and presentations delivered in Spanish.",
    "about.track.en.title": "English Track",
    "about.track.en.text": (
        "Technical talks and presentations delivered in English, welcoming Python "
        "enthusiasts from around the world."
    ),
    "about.track.ai.title": "AI & Cybersecurity Track",
    "about.track.ai.text": (
        "A new specialized, multilingual track dedicated to artificial intelligence, "
        "cybersecurity, emerging technologies, and their applications within the Python "
        "ecosystem."
    ),
    "about.happens.3": (
        "Beyond the technical program, attendees will have opportunities to participate in "
        "community activities, PyLadies and industry panel discussions, networking events, "
        "and our traditional Welcome Reception."
    ),
    "about.kids.lead": (
        "We are also excited to continue our annual Python workshop for children, in "
        "collaboration with "
    ),
    "about.kids.link": "Nuevo Foundation",
    "about.kids.rest": (
        ", inspiring the next generation to explore programming, technology, and "
        "computational thinking in a fun, inclusive, and welcoming environment."
    ),
    "about.happens.4": (
        "Some of the most memorable experiences at PyCon Latam happen beyond the "
        "conference rooms. From spontaneous conversations and knowledge sharing to new "
        "friendships and professional collaborations, our conference creates meaningful "
        "opportunities to connect with people who share your passion for technology."
    ),
    "about.dates.title": "PyCon Latam 2027 Dates",
    "about.date.1.label": "Welcome Reception",
    "about.date.1.day": "26",
    "about.date.1.when": "Thursday, August 26, 2027",
    "about.date.2.label": "Main Conference",
    "about.date.2.day": "27 – 28",
    "about.date.2.when": "Friday, August 27 and Saturday, August 28, 2027",
    "about.date.3.label": "Networking & Departure",
    "about.date.3.day": "29",
    "about.date.month": "August",
    "about.date.3.when": "Sunday, August 29, 2027",
    "about.date.3.note": "Networking activity details to be announced.",
    "about.who.title": "Who attends PyCon Latam?",
    "about.who.1": (
        "PyCon Latam welcomes a diverse and international audience, from people taking "
        "their first steps with Python to experienced developers, industry experts, "
        "open-source contributors, and community leaders."
    ),
    "about.who.2": (
        "Our community brings together software engineers, data scientists, AI and machine "
        "learning professionals, cybersecurity specialists, researchers, educators, "
        "students, entrepreneurs, and technology enthusiasts from Latin America and around "
        "the world."
    ),
    "about.who.3": (
        "Whether you are learning Python, developing innovative solutions, contributing to "
        "open-source projects, or building technology communities, you will find a place "
        "to learn, share, and connect at PyCon Latam."
    ),
    "about.who.4": (
        "For companies and organizations, PyCon Latam offers a valuable opportunity to "
        "engage directly with a passionate technology community, connect with "
        "international talent, showcase innovations, and build meaningful relationships "
        "within the Latin American and global Python ecosystems."
    ),
    "about.who.conduct.lead": (
        "We believe that diversity strengthens our community and are committed to "
        "providing a welcoming, inclusive, respectful, and safe conference experience for "
        "everyone. We invite all participants to help us uphold these values by following "
        "our "
    ),
    "about.who.conduct.link": "Code of Conduct",
    "about.who.conduct.rest": ".",
    "about.makers.title": "Who makes PyCon Latam possible?",
    "about.makers.1": (
        "PyCon Latam is organized by the Py Latam community and made possible by a "
        "dedicated team of volunteers who share a passion for Python, open source, "
        "education, and community building."
    ),
    "about.makers.2": (
        "Since 2019, our conference has connected Python communities across borders, "
        "creating spaces for knowledge sharing, collaboration, professional development, "
        "and meaningful connections."
    ),
    "about.makers.3": (
        "In 2027, our journey continues in the Dominican Republic as we expand our "
        "international reach and strengthen the connections between Latin America and the "
        "global Python community."
    ),
    "about.makers.4": (
        "PyCon Latam is made possible through the collective efforts of our organizers, "
        "volunteers, speakers, community partners, attendees, and the generous support of "
        "our sponsors."
    ),
    "about.makers.5": (
        "Our sponsors play an essential role in making the conference possible, helping us "
        "create meaningful learning experiences, foster innovation, and provide "
        "opportunities for the continued growth of the Python community."
    ),
    "about.makers.6": (
        "We invite companies and organizations that share our commitment to technology, "
        "education, diversity, and open source to join us in supporting this mission."
    ),
    "about.makers.sponsor": (
        "Become a sponsor and be part of the future of Python in Latin America."
    ),
    "about.closing": "We can't wait to welcome you to PyCon Latam 2027.",
    "about.signoff": "See you in Punta Cana!",
    "about.contact.title": "Contact",
    "about.contact.1": (
        "Have questions about PyCon Latam 2027, sponsorship opportunities, or general "
        "conference information?"
    ),
    "about.contact.2": "We would love to hear from you!",
    "venue.title": "Venue",
    "venue.tagline": "One destination. One community. An all-inclusive conference experience.",
    "venue.body": (
        "All conference activities will take place within the resort, including keynotes, "
        "technical talks, workshops, panel discussions, sponsor exhibitions, and "
        "networking events."
    ),
    "venue.hotelLink": "Explore the venue",
    "venue.directions": "Getting there",
    "venue.airport.puj.name": "Punta Cana International Airport",
    "venue.airport.puj.time": "approximately 30 minutes",
    "venue.airport.puj.short": "30 min",
    "venue.airport.lrm.name": "La Romana International Airport",
    "venue.airport.lrm.time": "approximately 1 hour",
    "venue.airport.lrm.short": "1 h",
    "venue.airport.sdq.name": "Las Américas International Airport, Santo Domingo",
    "venue.airport.sdq.time": "approximately 3 hours",
    "venue.airport.sdq.short": "3 h",
    "hotel.eyebrow": "Conference Venue",
    "hotel.tagline": "One destination. One community. An all-inclusive conference experience.",
    "hotel.intro": (
        "From August 26 to 29, 2027, PyCon Latam will welcome the global Python community "
        "to the {venue}, a spectacular all-inclusive beachfront resort in the {country}."
    ),
    "hotel.imagine": (
        "Imagine attending inspiring technical talks, connecting with Python enthusiasts "
        "from around the world, sharing ideas over lunch, and ending your day by the "
        "Caribbean Sea — all without leaving the conference venue."
    ),
    "hotel.photoAlt": (
        "Aerial view of the resort: the entrance, the buildings, the pools and, beyond "
        "them, the beach and the Caribbean Sea."
    ),
    "hotel.experience.title": "A Unique Conference Experience",
    "hotel.experience.1": (
        "PyCon Latam brings together technology, learning, community, and networking in an "
        "extraordinary Caribbean setting."
    ),
    "hotel.experience.2": (
        "All conference activities will take place within the resort, including keynotes, "
        "technical talks, workshops, panel discussions, sponsor exhibitions, and "
        "networking events."
    ),
    "hotel.experience.3": (
        "Having the conference and accommodations in one location allows conversations to "
        "continue beyond the conference rooms, creating opportunities to exchange ideas, "
        "build new relationships, and connect with the international Python community "
        "throughout your stay."
    ),
    "hotel.photos.spaces": "Photos of the hotel event spaces",
    "hotel.photos.resort": "Photos of the resort",
    "hotel.photo.ballroom": "The hotel ballroom, with a stage, screens and concert lighting.",
    "hotel.photo.eventRoom": (
        "An event room set with round tables and draped fabric on the ceiling."
    ),
    "hotel.photo.foyer": (
        "The reception foyer, with white lounge seating and rock memorabilia on the walls."
    ),
    "hotel.essentials.title": "The Essentials",
    "hotel.essential.1.title": "All-Inclusive Resort",
    "hotel.essential.1.text": "Accommodation, dining, beverages, and entertainment in one place.",
    "hotel.essential.2.title": "Beachfront Destination",
    "hotel.essential.2.text": "Experience the beauty of the Caribbean.",
    "hotel.essential.3.title": "One Conference Venue",
    "hotel.essential.3.text": "All conference activities take place within the resort.",
    "hotel.essential.4.title": "Exclusive Hotel Rates",
    "hotel.essential.4.text": (
        "Special accommodation rates negotiated for PyCon Latam participants."
    ),
    "hotel.essential.5.title": "Conference Access Included",
    "hotel.essential.5.text": "No separate conference ticket required.",
    "hotel.essential.6.title": "Networking Beyond the Sessions",
    "hotel.essential.6.text": "Connect with the Python community throughout your stay.",
    "hotel.pass.title": "Your Hotel Stay Is Your Conference Pass",
    "hotel.pass.1": (
        "We have negotiated special accommodation rates exclusively for our participants, "
        "allowing you to enjoy the all-inclusive resort experience and access the full "
        "PyCon Latam 2027 conference program at no additional cost."
    ),
    "hotel.pass.2": (
        "No separate conference ticket required. Simply book your stay through our "
        "official reservation process and get ready to experience PyCon Latam."
    ),
    "hotel.pass.cta": "Explore Rates & Registration",
    "hotel.discover.title": "Discover the {venue}",
    "hotel.discover.1": (
        "Discover a destination where Caribbean hospitality meets the energy of the global "
        "Python community."
    ),
    "hotel.discover.2": (
        "With its stunning beaches, spectacular swimming pools, comfortable "
        "accommodations, diverse dining options, and entertainment, the resort offers an "
        "exceptional setting to learn, connect, collaborate, and unwind."
    ),
    "hotel.discover.website": "Explore the Resort – Official Website",
    "hotel.discover.gallery": "View the Official Hotel Photo Gallery",
    "hotel.photo.poolBeach": (
        "A pool ringed by parasols and palm trees, with the Caribbean Sea behind it."
    ),
    "hotel.photo.terrace": "A hotel terrace at dusk, lit up and reflected in the water.",
    "hotel.photo.suite": "A hotel suite with two beds, a lounge area and sand-toned decor.",
    "hotel.location.title": "Location & Getting Here",
    "hotel.location.body": (
        "The {venue} is located approximately 30 minutes from Punta Cana International "
        "Airport (PUJ), our recommended airport for international attendees."
    ),
    "hotel.location.address": "Conference Venue Address",
    "hotel.location.airports": "Nearby International Airports",
    "hotel.location.approx": "approx.",
    "hotel.location.recommended": "Recommended",
    "hotel.location.transport": (
        "The resort can be reached by taxi or private airport transfer. We recommend "
        "arranging your airport transport in advance. Travel times may vary with traffic."
    ),
    "hotel.location.map": "View Location on Google Maps",
    "hotel.closing.title": "Where Python Meets the Caribbean",
    "hotel.closing.body": (
        "Four days of technology, learning, community, networking, and Caribbean "
        "hospitality — all in one destination."
    ),
    "hotel.closing.signoff": "See you in Punta Cana, Dominican Republic!",
    "sponsor.title": "Become a Sponsor",
    "sponsor.tagline": "Connect with talent. Drive innovation. Empower the Python community.",
    "sponsor.prospectus": "View the sponsorship prospectus",
    "sponsor.intro.1": (
        "Join us in supporting PyCon Latam 2027, an international gathering of developers, "
        "technology professionals, open-source contributors, and community leaders from "
        "Latin America and around the world."
    ),
    "sponsor.intro.2": (
        "From August 26 to 29, 2027, the global Python community will come together at the "
        "{venue} in the {country} for four days of learning, collaboration, innovation, "
        "and networking."
    ),
    "sponsor.intro.3": (
        "Since 2019, PyCon Latam has been building bridges between Latin American "
        "technology communities and the global Python ecosystem. By becoming a sponsor, "
        "your organization becomes part of this mission while gaining valuable "
        "opportunities to connect with a passionate and diverse technology community."
    ),
    "sponsor.why.title": "Why Sponsor PyCon Latam?",
    "sponsor.why.1.title": "Brand Visibility & Awareness",
    "sponsor.why.1.text": (
        "Strengthen your brand's presence within the Latin American and international "
        "technology ecosystems. Showcase your products, services, and innovative solutions "
        "to a community of developers, technology professionals, and potential customers."
    ),
    "sponsor.why.2.title": "Talent & Recruitment",
    "sponsor.why.2.text": (
        "Connect with emerging and experienced talent across software engineering, data "
        "science, artificial intelligence, machine learning, cybersecurity, and other "
        "technology fields. Build relationships with professionals who could become your "
        "future employees and collaborators."
    ),
    "sponsor.why.3.title": "Business & Networking Opportunities",
    "sponsor.why.3.text": (
        "Engage directly with attendees, industry professionals, community leaders, and "
        "other sponsoring organizations. Discover new business opportunities, establish "
        "strategic partnerships, and build meaningful relationships beyond the conference."
    ),
    "sponsor.why.4.title": "International Reach",
    "sponsor.why.4.text": (
        "With dedicated Spanish and English tracks, along with a specialized multilingual "
        "AI & Cybersecurity track, PyCon Latam 2027 creates opportunities for your "
        "organization to engage with both Latin American and international audiences."
    ),
    "sponsor.why.5.title": "Diversity & Inclusion",
    "sponsor.why.5.text": (
        "Demonstrate your organization's commitment to creating a more diverse, equitable, "
        "and inclusive technology industry. Your support helps us build a welcoming "
        "environment where people from different backgrounds can participate, learn, and "
        "thrive."
    ),
    "sponsor.why.6.title": "Support Open Source & Community Growth",
    "sponsor.why.6.text": (
        "Contribute to the continued development of the Python ecosystem by supporting "
        "education, knowledge sharing, community initiatives, and opportunities for the "
        "next generation of technology professionals."
    ),
    "sponsor.unique.title": "A Unique Opportunity to Connect",
    "sponsor.unique.1": (
        "PyCon Latam 2027 offers a distinctive conference experience where the entire "
        "event takes place within an all-inclusive beachfront resort."
    ),
    "sponsor.unique.2": (
        "Beyond traditional conference sessions and sponsor exhibitions, this format "
        "creates opportunities for meaningful interactions throughout the event, from "
        "informal conversations over meals to dedicated networking activities."
    ),
    "sponsor.unique.3": (
        "It is an environment where professional relationships can grow naturally, ideas "
        "can turn into collaborations, and organizations can build lasting connections "
        "with the community."
    ),
    "sponsor.unique.photoAlt": (
        "A hotel event room set with round tables, a stage and draped fabric on the ceiling."
    ),
    "sponsor.impact.title": "Your Sponsorship Makes a Difference",
    "sponsor.impact.1": (
        "PyCon Latam is a community-driven conference made possible by the dedication of "
        "volunteers and the generous support of our sponsors."
    ),
    "sponsor.impact.2": (
        "Your contribution helps us deliver a high-quality conference experience while "
        "supporting the growth, accessibility, and sustainability of the Python community "
        "in Latin America."
    ),
    "sponsor.impact.supports": "Sponsorship contributions help support:",
    "sponsor.fund.production.title": "Conference Production",
    "sponsor.fund.production.1": "Conference facilities and event infrastructure.",
    "sponsor.fund.production.2": "Audiovisual equipment and technical services.",
    "sponsor.fund.production.3": "Conference materials and communications.",
    "sponsor.fund.production.4": "Program development and event operations.",
    "sponsor.fund.aid.title": "Financial Aid & Accessibility",
    "sponsor.fund.aid.text": (
        "Helping reduce financial barriers for community members who might otherwise be "
        "unable to attend the conference."
    ),
    "sponsor.fund.community.title": "Community & Educational Initiatives",
    "sponsor.fund.community.lead": (
        "Supporting activities that promote knowledge sharing, diversity, inclusion, "
        "professional development, and technology education, including our annual Python "
        "workshop for children in collaboration with "
    ),
    "sponsor.fund.community.rest": ".",
    "sponsor.impact.together": (
        "Together, we can create opportunities, empower individuals, and strengthen the "
        "Python ecosystem across Latin America and beyond."
    ),
    "sponsor.contact.title": "Let's Make PyCon Latam 2027 Possible Together",
    "sponsor.contact.1": (
        "We would love to work with your organization to create a memorable and impactful "
        "conference experience."
    ),
    "sponsor.contact.2": (
        "For sponsorship inquiries or to discuss how your organization can get involved, "
        "please contact us at:"
    ),
    "sponsor.contact.future": "Be part of the future of Python in Latin America.",
    "sponsor.contact.motto": "Where Python Meets the Caribbean.",
    "coc.title": "Code of conduct",
    "coc.intro": (
        "We value the participation of everyone involved in the Python community, and we "
        "want every attendee to have a pleasant and fulfilling experience."
    ),
    "coc.psf.lead": "Inspired by ",
    "coc.psf.link": "the PSF Code of Conduct",
    "coc.psf.rest": (
        ", all participants in the community, including attendees, speakers, volunteers, "
        "sponsors and organisers, must show respect and courtesy to others in every "
        "interaction during the conference. To that end, everyone involved must follow the "
        "code of conduct below."
    ),
    "coc.short.title": "Short version",
    "coc.short.1": "Be kind to everyone.",
    "coc.short.2": "Behave professionally.",
    "coc.short.3": "Choose your words carefully.",
    "coc.short.4": "Be respectful of different viewpoints and experiences.",
    "coc.short.5": "Focus on what is best for the community.",
    "coc.short.6": "Show empathy in your interactions with others.",
    "coc.long.title": "Long version",
    "coc.long.1": (
        "Everyone is welcome. We want everyone to have a good experience regardless of "
        "gender, sexual orientation, physical appearance, disability, race or religion. Py "
        "Latam is a community that does not tolerate harassment."
    ),
    "coc.long.2": (
        "Be respectful and kind to others. Do not insult or put down others for any "
        "personal characteristic. Be professional and completely avoid comments or jokes "
        "with sexist, racist or religious overtones."
    ),
    "coc.long.3": (
        "Intimidating, stalking, harassing or photographing another participant, "
        "inappropriate physical contact and unwelcome sexual attention are prohibited. "
        "Participants asked to stop any harassing behaviour are expected to comply "
        "immediately."
    ),
    "coc.long.4": (
        "Choose your words carefully. This includes all content created by and for the "
        "community, which must be appropriate for a professional environment that brings "
        "together many backgrounds. Sexual language, innuendo or examples are not "
        "appropriate in any context."
    ),
    "coc.long.5": (
        "Attendees caught or reported breaking these rules will be asked by one of the "
        "organisers to leave the conference, without the right to a refund."
    ),
    "coc.help.title": "Need help?",
    "coc.help.body": (
        "If you are the victim of, or witness to, someone breaking these rules, please email:"
    ),
    "coc.help.followup": (
        "A member of the committee will take responsibility for the incident. During the "
        "conference, the team will always be available to help and keep everyone safe. We "
        "truly value your presence at the event, and with your help we want it to be a "
        "successful and enjoyable event for everyone."
    ),
    "footer.contact": "Contact",
    "footer.generalContact": "General enquiries",
    "footer.conductContact": "Code of conduct",
    "footer.rights": "All rights reserved.",
    "social.label": "Social media",
    "social.x": "PyCon Latam on X (Twitter)",
    "social.instagram": "PyCon Latam on Instagram",
    "social.linkedin": "PyCon Latam on LinkedIn",
    "social.facebook": "PyCon Latam on Facebook",
}

DICTIONARIES: dict[Locale, dict[str, str]] = {"es": ES, "en": EN}

_PLACEHOLDER = re.compile(r"\{(\w+)\}")


def interpolate(template: str, values: Mapping[str, str] | None = None) -> str:
    """Replace `{placeholder}` tokens; unknown placeholders are left as-is."""
    values = values or {}
    return _PLACEHOLDER.sub(lambda m: values.get(m.group(1), m.group(0)), template)


def translate(locale: Locale, key: str, values: Mapping[str, str] | None = None) -> str:
    """Look up a message. A missing key raises, so a typo fails loudly."""
    return interpolate(DICTIONARIES[locale][key], values)
