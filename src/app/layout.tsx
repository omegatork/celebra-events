import type { Metadata } from "next";
import "./globals.css";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL, robotsFor } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Plataforma de ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  // Indexable in production; private pages opt out (next.config headers, /e/ pages). Stage and local never.
  robots: robotsFor(true),
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "es_MX"
  },
  twitter: { card: "summary_large_image" }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const appEnv = process.env.NEXT_PUBLIC_APP_ENV || "development";

  return (
    <html lang="es">
      <body className="antialiased bg-stone-50 text-stone-900">
        {appEnv === "staging" && (
          <div className="bg-amber-500 text-stone-950 text-xs font-semibold tracking-wider uppercase text-center py-1.5 px-4">
            Entorno de Pruebas (STAGE • 192.168.100.240) — Los cambios aquí no afectan Producción
          </div>
        )}
        {children}
      </body>
    </html>
  );
}
