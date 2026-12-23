// Content for the per-event landing pages (/invitaciones-digitales/<slug>).
// Each page targets what people in Mexico actually search for. Only describe features that exist.

export type DemoKind = "boda" | "xv";

export interface LandingPage {
  slug: string;
  /** Short name used in links between pages and in the footer. */
  label: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string[];
  demo: DemoKind;
  demoLabel: string;
  highlights: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
}

const COMMON_FAQS = [
  {
    q: "¿Mis invitados necesitan descargar una app?",
    a: "No. La invitación es una página web que se abre directo desde WhatsApp, en cualquier celular o computadora."
  },
  {
    q: "¿Cuánto cuesta?",
    a: "Puedes crear y probar tu invitación gratis. Para compartirla, el plan Esencial cuesta $299 MXN y el Completo, con pases personalizados por familia, $449 MXN. Es un pago único, sin mensualidades."
  },
  {
    q: "¿Cómo pago?",
    a: "Con Mercado Pago (tarjeta u OXXO), PayPal o transferencia SPEI. Pagas solo cuando tu invitación esté lista para compartir."
  }
];

export const LANDING_PAGES: LandingPage[] = [
  {
    slug: "boda",
    label: "Invitaciones de boda",
    metaTitle: "Invitaciones Digitales para Boda con Confirmación por WhatsApp",
    metaDescription:
      "Crea tu invitación digital de boda: sobre con sello de lacre, música, cuenta regresiva, ubicación en Google Maps, mesa de regalos y confirmación de asistencia por familia. Desde $299 MXN.",
    eyebrow: "Bodas",
    h1: "Invitaciones digitales para boda que tus invitados no van a olvidar",
    intro: [
      "Tu invitación de boda llega por WhatsApp y se abre como un sobre real con sello de lacre y su canción de fondo. Ahí tus invitados encuentran todo: la cuenta regresiva, el itinerario de la ceremonia y la recepción, cómo llegar con Google Maps o Waze, el código de vestimenta y la mesa de regalos o la CLABE para la lluvia de sobres.",
      "Cada familia recibe su propio pase con su nombre, su mesa y el número exacto de boletos. Ellos confirman con un toque y tú ves en tiempo real quién viene, cuántos son y quién tiene alguna alergia, sin perseguir a nadie por mensaje."
    ],
    demo: "boda",
    demoLabel: "Ver ejemplo de invitación de boda",
    highlights: [
      {
        title: "Pases por familia",
        desc: "“Familia Hernández — 4 pases — Mesa 7”. Cada quien ve solo su pase, sin poder agregar acompañantes de más."
      },
      {
        title: "Confirmación en tiempo real",
        desc: "Tu lista de invitados se actualiza sola cuando alguien confirma, con alergias y mensajes para los novios."
      },
      {
        title: "Mesa de regalos y CLABE",
        desc: "Enlace a tu mesa de regalos y CLABE con botón para copiar, para que la lluvia de sobres sea sencilla."
      },
      {
        title: "Ceremonia y recepción",
        desc: "Dos ubicaciones con su horario y botón para abrir el mapa, más el itinerario completo del día."
      }
    ],
    faqs: [
      {
        q: "¿Puedo controlar cuántas personas vienen por familia?",
        a: "Sí. Con el plan Completo asignas los pases de cada familia y su mesa. Cada familia recibe un enlace único y solo puede confirmar los boletos que le asignaste."
      },
      {
        q: "¿Puedo cambiar la información después de enviarla?",
        a: "Sí. Si cambia un horario o la dirección, lo editas y tus invitados ven la versión nueva con el mismo enlace."
      },
      ...COMMON_FAQS
    ]
  },
  {
    slug: "xv-anos",
    label: "Invitaciones de XV años",
    metaTitle: "Invitaciones Digitales para XV Años con Música y Confirmación",
    metaDescription:
      "Invitación digital para XV años con sobre animado, música, cuenta regresiva, itinerario, código de vestimenta y confirmación de asistencia por WhatsApp. Desde $299 MXN.",
    eyebrow: "XV Años",
    h1: "Invitaciones digitales para XV años, tan especiales como la quinceañera",
    intro: [
      "Una invitación de XV años que se abre como un sobre con sello de lacre y su canción favorita de fondo. Incluye la misa, la recepción, el vals y el resto del itinerario, con botón para llegar en Google Maps o Waze y el código de vestimenta para que todos lleguen listos.",
      "Envíala por WhatsApp con el nombre de cada familia y sus boletos. Tus invitados confirman desde el celular, dejan mensajes para la quinceañera y tú sabes al momento cuántas personas van a llegar."
    ],
    demo: "xv",
    demoLabel: "Ver ejemplo de invitación de XV años",
    highlights: [
      {
        title: "Su canción de fondo",
        desc: "La música empieza al abrir el sobre, para que la invitación se sienta como el inicio de la fiesta."
      },
      {
        title: "Itinerario de la noche",
        desc: "Misa, recepción, vals, cena y fiesta, cada momento con su hora para que nadie se pierda nada."
      },
      {
        title: "Libro de firmas",
        desc: "Los invitados dejan felicitaciones al confirmar y se muestran en la invitación como recuerdo."
      },
      {
        title: "Boletos por familia",
        desc: "Cada familia ve su nombre y sus boletos; tú controlas el cupo del salón sin sorpresas."
      }
    ],
    faqs: [
      {
        q: "¿Puedo poner la misa y la recepción en lugares distintos?",
        a: "Sí. La invitación muestra las dos ubicaciones con su horario y un botón para abrir cada una en Google Maps o Waze."
      },
      {
        q: "¿Se puede elegir el color de la invitación?",
        a: "Sí. Eliges entre varias paletas de color y personalizas todos los textos, la foto de portada y la música."
      },
      ...COMMON_FAQS
    ]
  },
  {
    slug: "bautizo",
    label: "Invitaciones de bautizo",
    metaTitle: "Invitaciones Digitales para Bautizo con Confirmación de Asistencia",
    metaDescription:
      "Crea la invitación digital para el bautizo: padres y padrinos, iglesia y recepción con mapa, cuenta regresiva y confirmación de asistencia por WhatsApp. Desde $299 MXN.",
    eyebrow: "Bautizos",
    h1: "Invitaciones digitales para bautizo, listas para enviar por WhatsApp",
    intro: [
      "Comparte el bautizo con una invitación digital elegante: el nombre del bebé, sus papás y padrinos, la iglesia y el lugar de la recepción con botón a Google Maps o Waze, y una cuenta regresiva para el gran día.",
      "La envías por WhatsApp a cada familia con su nombre y su número de lugares. Ellos confirman con un toque y tú ves al momento cuántas personas van a acompañarlos, ideal para organizar la comida y el lugar."
    ],
    demo: "boda",
    demoLabel: "Ver una invitación de ejemplo",
    highlights: [
      {
        title: "Papás y padrinos",
        desc: "Un espacio para nombrar a los papás y padrinos, con una frase o versículo especial."
      },
      {
        title: "Iglesia y recepción",
        desc: "Las dos ubicaciones con su horario y su mapa, para que nadie llegue tarde a la ceremonia."
      },
      {
        title: "Cuenta de invitados",
        desc: "Sabes cuántas personas confirmaron y quién tiene alguna alergia, para planear la comida sin desperdicio."
      },
      {
        title: "Lista en minutos",
        desc: "Llenas los datos en el editor, la previsualizas como la verán tus invitados y la compartes."
      }
    ],
    faqs: [
      {
        q: "¿Sirve también para primera comunión o presentación?",
        a: "Sí. Todos los textos se pueden cambiar, así que puedes usarla para primera comunión, presentación o cualquier celebración familiar."
      },
      {
        q: "¿Puedo ver la invitación antes de pagar?",
        a: "Sí. Creas tu cuenta gratis, armas la invitación completa y la previsualizas como la verán tus invitados. Pagas solo si quieres compartirla."
      },
      ...COMMON_FAQS
    ]
  }
];

export function landingPage(slug: string): LandingPage | undefined {
  return LANDING_PAGES.find((p) => p.slug === slug);
}
