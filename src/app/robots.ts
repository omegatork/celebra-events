import type { MetadataRoute } from "next";
import { SITE_URL, isProduction } from "@/lib/site";

// /e/ (invitations) is not blocked here on purpose: crawlers must be able to read their noindex
// tag, and WhatsApp/Facebook need to fetch them to build the link preview.
export default function robots(): MetadataRoute.Robots {
  if (!isProduction) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/dashboard", "/cuenta", "/admin/"]
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL
  };
}
