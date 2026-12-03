/**
 * Centralized ANOTYPE Brand & WhatsApp Ordering Config
 * Set NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local (with country code, e.g. 919876543210).
 */
export const BRAND = {
  name: "ANOTYPE",
  tagline: "Digital Invitations · Every Celebration",
  handle: "@anotype.official",
  email: "contact@anotype.com",
  instagramUrl: "https://www.instagram.com/anotype.official/",
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "910000000000").replace(/\D/g, ""),
} as const;

export function whatsappOrderUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
