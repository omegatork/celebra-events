import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { LANDING_PAGES } from "@/lib/landing";
import { listDemoEvents } from "@/modules/events/repository";

export const dynamic = "force-dynamic";

// Public marketing pages plus the demo invitations. Customer invitations are never listed.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const demos = await listDemoEvents().catch(() => []);
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    ...LANDING_PAGES.map((p) => ({
      url: `${SITE_URL}/invitaciones-digitales/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.9
    })),
    ...demos.map((e) => ({
      url: `${SITE_URL}/e/${e.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6
    }))
  ];
}
