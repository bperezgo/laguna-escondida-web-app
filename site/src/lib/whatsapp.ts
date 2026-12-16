/**
 * WhatsApp business number: country code plus number, no spaces or symbols.
 *
 * Kept here on purpose. It used to come from PUBLIC_WHATSAPP_NUMBER and from
 * the CMS, and the two drifted: production served a placeholder in some links
 * and an old number in others. The number is public (it is printed on the
 * menu), so one constant in code is the single source.
 */
export const WHATSAPP_NUMBER = '573105347097';

/** Build a wa.me link with an optional prefilled message. */
export function whatsappHref(message = ''): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
