/**
 * Centralized ANOTYPE Brand & WhatsApp Ordering Config
 * Set NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local (with country code, e.g. 919328702403).
 */
export const BRAND = {
  name: "ANOTYPE",
  tagline: "Digital Invitations · Every Celebration",
  handle: "@anotype.official",
  email: "contact@anotype.com",
  instagramUrl: "https://www.instagram.com/anotype.official/",
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919328702403").replace(/\D/g, ""),
  whatsappDisplay: "+91 93287 02403",
} as const;

export function whatsappOrderUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
