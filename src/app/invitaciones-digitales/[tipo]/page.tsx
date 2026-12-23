import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, Eye, Sparkles } from "lucide-react";
import SiteHeader from "@/components/marketing/SiteHeader";
import SiteFooter from "@/components/marketing/SiteFooter";
import { LANDING_PAGES, landingPage } from "@/lib/landing";
import { PLANS } from "@/lib/plans";
import { SITE_URL, pageOpenGraph } from "@/lib/site";

// One page per event type, built at deploy time (no database needed).
export const dynamicParams = false;

export function generateStaticParams() {
  return LANDING_PAGES.map((p) => ({ tipo: p.slug }));
}

export function generateMetadata({ params }: { params: { tipo: string } }): Metadata {
  const page = landingPage(params.tipo);
  if (!page) return {};
  const path = `/invitaciones-digitales/${page.slug}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: path },
    openGraph: pageOpenGraph({ title: page.metaTitle, description: page.metaDescription, path })
  };
}

export default function LandingPage({ params }: { params: { tipo: string } }) {
  const page = landingPage(params.tipo);
  if (!page) notFound();

  const path = `/invitaciones-digitales/${page.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a }
        }))
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: page.label, item: `${SITE_URL}${path}` }
        ]
      }
    ]
  };
  const others = LANDING_PAGES.filter((p) => p.slug !== page.slug);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-900">
      <SiteHeader />

      <main className="flex-1">
        <section className="py-16 sm:py-24 px-6">
          <div className="max-w-4xl mx-auto text-center space-y-7">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/80 border border-amber-300/60 text-amber-950 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5 text-amber-700" />
              Invitaciones digitales • {page.eyebrow}
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#1A3C34] leading-[1.1]">
              {page.h1}
            </h1>
            <div className="space-y-4 text-base sm:text-lg text-stone-600 leading-relaxed text-left sm:text-center">
              {page.intro.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/registro"
                className="px-7 py-4 rounded-2xl bg-[#1A3C34] hover:bg-[#122a24] text-white text-xs uppercase tracking-widest font-semibold shadow-lg transition"
              >
                Crear mi invitación gratis
              </Link>
              <Link
                href={`/demo/${page.demo}`}
                className="px-7 py-4 rounded-2xl bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 text-xs uppercase tracking-widest font-semibold transition inline-flex items-center gap-2"
              >
                <Eye className="w-4 h-4 text-amber-700" />
                {page.demoLabel}
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-white border-y border-stone-200/80 py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-serif text-3xl text-center text-[#1A3C34] mb-10">
              Lo que incluye tu invitación
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {page.highlights.map((h) => (
                <div key={h.title} className="p-6 rounded-3xl bg-[#FAF8F5] border border-stone-200/80 space-y-2">
                  <h3 className="font-serif text-lg text-stone-900">{h.title}</h3>
                  <p className="text-sm text-stone-600 leading-relaxed">{h.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-6 py-16">
          <h2 className="font-serif text-3xl text-center text-[#1A3C34] mb-10">Precios</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-3xl p-6 flex flex-col gap-4 ${
                  plan.featured ? "bg-[#1A3C34] text-white" : "bg-white border border-stone-200"
                }`}
              >
                <div>
                  <p className={`text-xs uppercase tracking-widest ${plan.featured ? "text-amber-200" : "text-stone-400"}`}>
                    {plan.name}
                  </p>
                  <p className={`text-3xl font-serif font-bold mt-1 ${plan.featured ? "text-amber-200" : "text-[#1A3C34]"}`}>
                    {plan.price}{" "}
                    <span className={`text-sm font-sans font-normal ${plan.featured ? "text-stone-300" : "text-stone-500"}`}>
                      {plan.priceNote}
                    </span>
                  </p>
                </div>
                <ul className={`space-y-2 text-sm flex-1 ${plan.featured ? "text-stone-200" : "text-stone-600"}`}>
                  {plan.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${plan.featured ? "text-amber-300" : "text-emerald-700"}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-stone-500 mt-6">
            Pago único por evento, sin mensualidades. Pagas solo cuando tu invitación esté lista para compartir.
          </p>
        </section>

        <section className="bg-white border-t border-stone-200/80 py-16 px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-serif text-3xl text-center text-[#1A3C34] mb-8">Preguntas frecuentes</h2>
            <div className="divide-y divide-stone-200 border-y border-stone-200">
              {page.faqs.map((f) => (
                <details key={f.q} className="group py-4">
                  <summary className="cursor-pointer list-none flex justify-between gap-4 font-medium text-stone-900">
                    {f.q}
                    <span className="text-stone-400 group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="mt-2 text-sm text-stone-600 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>

            <div className="text-center mt-12 space-y-4">
              <Link
                href="/registro"
                className="inline-block px-7 py-4 rounded-2xl bg-[#1A3C34] hover:bg-[#122a24] text-white text-xs uppercase tracking-widest font-semibold shadow-lg transition"
              >
                Crear mi invitación gratis
              </Link>
              <p className="text-sm text-stone-500">
                Ver también:{" "}
                {others.map((o, i) => (
                  <span key={o.slug}>
                    {i > 0 && " • "}
                    <Link href={`/invitaciones-digitales/${o.slug}`} className="underline hover:text-stone-900">
                      {o.label}
                    </Link>
                  </span>
                ))}
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
