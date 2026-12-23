// Launch pricing. Only list features that exist today (no QR, uploads or online checkout yet).
export const PLANS = [
  {
    name: "Prueba Gratis",
    tagline: "Diseña sin compromiso",
    price: "$0",
    priceNote: "MXN",
    featured: false,
    cta: "Crear mi invitación",
    items: [
      "Crea tu cuenta y tu invitación",
      "Usa el editor completo y previsualiza el resultado",
      "Prueba la invitación como la verán tus invitados",
      "Paga solo si te gusta y quieres compartirla"
    ]
  },
  {
    name: "Esencial",
    tagline: "Invitación Interactiva",
    price: "$299",
    priceNote: "MXN / pago único",
    featured: false,
    cta: "Comenzar con Esencial",
    items: [
      "Sobre animado con sello de lacre y música ambiental",
      "Cuenta regresiva e itinerario",
      "Ubicaciones con botón a Google Maps y Waze",
      "Código de vestimenta, mesa de regalos y CLABE copiable",
      "Confirmación de asistencia con alergias y mensajes"
    ]
  },
  {
    name: "Completo",
    tagline: "Invitación + Gestión de Invitados",
    price: "$449",
    priceNote: "MXN / pago único",
    featured: true,
    cta: "Comenzar con Completo",
    items: [
      "Todo lo incluido en Esencial",
      "Pase personalizado por familia con su nombre y boletos asignados",
      "Asignación de mesa por familia",
      "Enlace de WhatsApp listo para enviar a cada invitado",
      "Lista de invitados y confirmaciones en tiempo real"
    ]
  }
];

/** Paid plan prices, for structured data (keep in sync with PLANS). */
export const PAID_PRICES_MXN = [299, 449];
