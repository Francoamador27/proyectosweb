// Transforma la respuesta de /api/settings al formato que usan los componentes
// (mismo shape que el Provider original de la app Vite).
const API_BASE = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");

// WhatsApp de Grupo Bits: fijo en el código. Todos los botones de WhatsApp
// del sitio usan este número, sin importar lo que diga el admin.
export const WHATSAPP_GRUPOBITS = "3541383392";
// Mismo número para los botones de "Llamar" (formato internacional para que
// el tel: funcione desde cualquier celular).
export const TELEFONO_GRUPOBITS = "+54 9 3541 38-3392";

export function absoluteApiUrl(path) {
  if (!path) return null;
  if (/^https?:\/\//.test(path)) return path;
  return `${API_BASE}${path.startsWith("/") ? "" : "/"}${path}`;
}

export function buildSiteContext(settings) {
  const logoUrl = absoluteApiUrl(settings?.logo);
  return {
    settings,
    logoUrl,
    company: {
      name: settings?.company_name || "Grupo Bits",
      logo: logoUrl,
      address: settings?.address || "",
      business_hours: settings?.business_hours || "",
      domain: process.env.NEXT_PUBLIC_SITE_URL || "",
    },
    contact: {
      email: settings?.contact_email || "",
      whatsapp: WHATSAPP_GRUPOBITS,
      phone: TELEFONO_GRUPOBITS,
      sender_name: settings?.sender_name || "",
      map_iframe: settings?.google_map_iframe || "",
    },
    social: {
      instagram: settings?.instagram || "",
      facebook: settings?.facebook || "",
    },
  };
}
