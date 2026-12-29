"use client";
import { WHATSAPP_GRUPOBITS } from "../lib/settings";

/**
 * Lleva un número argentino al formato internacional que pide WhatsApp
 * (549 + código de área + número, sin 0 ni 15).
 *   "3513873029"       → "5493513873029"
 *   "0351 15 387-3029" → "5493513873029"
 *   "+54 351 387 3029" → "5493513873029"
 *   "5493513873029"    → "5493513873029" (sin cambios)
 */
export function normalizeWhatsapp(raw = "") {
  let n = String(raw).replace(/\D/g, "");
  if (!n) return "";
  if (n.startsWith("00")) n = n.slice(2);
  if (n.startsWith("549")) return n;
  if (n.startsWith("54")) n = n.slice(2);
  if (n.startsWith("0")) n = n.slice(1);
  // Quita el "15" de celular que va después del código de área (2 a 4 dígitos)
  if (n.length === 12) {
    for (const areaLen of [2, 3, 4]) {
      if (n.slice(areaLen, areaLen + 2) === "15") {
        n = n.slice(0, areaLen) + n.slice(areaLen + 2);
        break;
      }
    }
  }
  return `549${n}`;
}

export default function WhatsappHref({ message = "" }) {
  const phone = normalizeWhatsapp(WHATSAPP_GRUPOBITS); // → 5493541383392
  // encodeURIComponent para que no se rompa el mensaje en la URL
  const url = `https://api.whatsapp.com/send/?phone=${phone}&text=${encodeURIComponent(
    message
  )}`;

  return url;
}
