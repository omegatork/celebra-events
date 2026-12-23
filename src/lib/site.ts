export const SITE_NAME = "celebra.events";
export const SITE_TAGLINE = "Invitaciones Digitales Interactivas";
export const SITE_DESCRIPTION =
  "Crea invitaciones digitales interactivas para bodas, XV años y bautizos: sobre con sello de lacre, música, cuenta regresiva, confirmación de asistencia y pases personalizados por WhatsApp.";

/** Only production is indexed by search engines; stage and local stay hidden. */
export const isProduction = (process.env.NEXT_PUBLIC_APP_ENV || "development") === "production";

/**
 * Public base URL used in previews, sitemap and canonical links. Stage and local point here too,
 * which is what search engines expect. Set SITE_URL when moving to an own domain.
 */
export const SITE_URL = (process.env.SITE_URL?.trim() || "https://celebra.omegatork.com").replace(/\/+$/, "");

/** robots value for a page: never index outside production. */
export function robotsFor(indexable: boolean) {
  return indexable && isProduction
    ? { index: true, follow: true }
    : { index: false, follow: false };
}

/**
 * Preview image for an invitation. Unsplash photos are resized to the 1200x630 card size so
 * WhatsApp (which skips heavy images) shows them; other links are used as they are.
 */
export function previewImage(url: string): string {
  try {
    const u = new URL(url);
    if (u.hostname === "images.unsplash.com") {
      u.searchParams.set("auto", "format");
      u.searchParams.set("fit", "crop");
      u.searchParams.set("w", "1200");
      u.searchParams.set("h", "630");
      u.searchParams.set("q", "70");
    }
    return u.toString();
  } catch {
    return url;
  }
}

/** "20 de marzo de 2027" in Mexico City time, or "" when the date is missing or invalid. */
export function longDate(dateISO: string): string {
  const d = new Date(dateISO);
  if (!dateISO || Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Mexico_City"
  });
}

/** Open Graph block for a public page (a page's openGraph replaces the layout's, so repeat the basics). */
export function pageOpenGraph(o: { title: string; description: string; path: string; images?: string[] }) {
  return {
    type: "website" as const,
    siteName: SITE_NAME,
    locale: "es_MX",
    title: o.title,
    description: o.description,
    url: `${SITE_URL}${o.path}`,
    ...(o.images ? { images: o.images } : {})
  };
}
