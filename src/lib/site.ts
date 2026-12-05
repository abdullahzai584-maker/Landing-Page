/** Central place for brand + contact links so the landing page stays easy to update. */
export const siteConfig = {
  name: "OUR SERVICE",
  whatsappNumber: "923213091550",
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
