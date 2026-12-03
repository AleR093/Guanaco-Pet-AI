/** WhatsApp del negocio, solo dígitos ("" si no está configurado). */
export const WHATSAPP = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");
