export const site = {
  name: "Nayab Spaces",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nayabspaces.com",
  /** Short positioning line, used in titles and the share image. */
  tagline: "Design, construction and interiors for homes and workplaces",
  /** Search and share description: aim for 120 to 160 characters. */
  description:
    "Nayab Spaces is a design, construction and interiors studio for homes and workplaces: architectural design, site construction and turnkey interiors, from first sketch to handover.",
  email: "studio@nayabspaces.com",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  whatsappMessage: "Hi Nayab Spaces, I'd like to discuss a project.",
  studioAddress: "Electronic City",
  /** Full studio address, as shown in the contact section and footer. */
  studioLines: ["G 603, Godrej Nurture", "Electronic City Phase 1", "Bengaluru 560100"],
  phones: ["998 602 1234", "998 604 1234"],
  city: "Bengaluru",
  region: "Karnataka",
  country: "IN",
  social: {
    instagram: "https://instagram.com/",
    pinterest: "https://pinterest.com/",
  },
} as const;

/** "Electronic City, Bengaluru, Karnataka": for places that show the address on one line. */
export const studioAddressLine = `${site.studioAddress}, ${site.city}, ${site.region}`;

/** True while a value is still a "[PLACEHOLDER]" or a bare social homepage, so it can be left out of metadata. */
export function isPlaceholder(value: string): boolean {
  if (value.includes("[") || value.trim() === "") return true;
  try {
    const url = new URL(value);
    return url.pathname === "/" || url.pathname === "";
  } catch {
    return false;
  }
}

export function whatsappHref(): string {
  const text = encodeURIComponent(site.whatsappMessage);
  return `https://wa.me/${site.whatsappNumber}?text=${text}`;
}
