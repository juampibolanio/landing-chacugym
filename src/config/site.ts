// Enlace centralizado de contacto/WhatsApp de lanzamiento para "Reclamar cupo".
const WHATSAPP_NUMBER = "5493624014034";
const WHATSAPP_MESSAGE =
  "Hola! Quiero reclamar uno de los 5 cupos de lanzamiento de ChacuGym.";

export const CLAIM_SPOT_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export const NAV_LINKS = [
  { label: "Funciones", href: "#funciones" },
  { label: "Plataforma", href: "#plataforma" },
  { label: "Beneficios", href: "#beneficios" },
] as const;

export const SITE_CONFIG = {
  name: "ChacuGym",
  developer: "Chacú.IO",
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappMessage: WHATSAPP_MESSAGE,
  claimSpotUrl: CLAIM_SPOT_URL,
  navLinks: NAV_LINKS,
} as const;
