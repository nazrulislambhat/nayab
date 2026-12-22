export const site = {
  name: "Nayab Spaces",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nayabspaces.com",
  description:
    "Nayab Spaces is a premium studio for interiors, design and construction — homes and workplaces shaped with restraint, natural materials and considered light.",
  email: "hello@nayabspaces.com",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  whatsappMessage: "Hi Nayab Spaces, I'd like to discuss a project.",
  city: "[CITY]",
  studioAddress: "[STUDIO ADDRESS]",
  social: {
    instagram: "https://instagram.com/",
    pinterest: "https://pinterest.com/",
  },
} as const;

export function whatsappHref(): string {
  const text = encodeURIComponent(site.whatsappMessage);
  return `https://wa.me/${site.whatsappNumber}?text=${text}`;
}
