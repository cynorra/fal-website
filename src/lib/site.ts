// Central site configuration. Override via environment variables (.env.local / hosting dashboard).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://horoscopesandcharts.com").replace(/\/$/, "");
export const SITE_NAME = "Horoscopes and Charts";
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@horoscopesandcharts.com";
export const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "";
// Optional: ad unit slot id created in AdSense > Ads > By ad unit > Display ads (responsive)
export const ADSENSE_SLOT_ID = process.env.NEXT_PUBLIC_ADSENSE_SLOT_ID || "";

// Default share image for pages that define their own openGraph block (a page-level openGraph replaces the root one, including the file-based opengraph-image).
export const OG_IMAGES = [{ url: `${SITE_URL}/opengraph-image.png`, width: 1200, height: 630 }];

// Search titles: keep "Page | Site" only while it fits ~60 chars; otherwise drop the site suffix.
export function withSite(title: string): string {
  const full = `${title} | ${SITE_NAME}`;
  return full.length <= 60 || title.length > 60 ? (full.length <= 60 ? full : title) : title;
}
