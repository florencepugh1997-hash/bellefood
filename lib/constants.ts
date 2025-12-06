// WhatsApp configuration - can be imported by both server and client components
export const WHATSAPP_NUMBER = "2349137421838"
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`
export const WHATSAPP_DEFAULT_MESSAGE = "Hello BelleFood! I would like to place an order."

// Pre-built URL for general ordering
export const WHATSAPP_ORDER_URL = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(WHATSAPP_DEFAULT_MESSAGE)}`
