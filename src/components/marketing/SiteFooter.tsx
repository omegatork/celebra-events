import Link from "next/link";
import { LANDING_PAGES } from "@/lib/landing";

/** Public footer: links every landing page so visitors and search engines can find them. */
export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-stone-200 bg-white py-10 px-6 text-xs text-stone-500">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row gap-6 sm:items-start sm:justify-between">
        <div className="space-y-1.5">
          <Link href="/" className="font-serif text-base text-[#1A3C34] font-semibold">
            celebra.events
          </Link>
          <p>Invitaciones Digitales Interactivas • México & LatAm</p>
        </div>
        <nav aria-label="Invitaciones por tipo de evento" className="flex flex-col gap-2">
          <span className="uppercase tracking-widest text-[10px] text-stone-400 font-semibold">
            Invitaciones digitales
          </span>
          {LANDING_PAGES.map((p) => (
            <Link key={p.slug} href={`/invitaciones-digitales/${p.slug}`} className="hover:text-stone-900">
              {p.label}
            </Link>
          ))}
        </nav>
        <nav aria-label="Más" className="flex flex-col gap-2">
          <span className="uppercase tracking-widest text-[10px] text-stone-400 font-semibold">
            Prueba
          </span>
          <Link href="/demo/boda" className="hover:text-stone-900">Ejemplo de boda</Link>
          <Link href="/demo/xv" className="hover:text-stone-900">Ejemplo de XV años</Link>
          <Link href="/registro" className="hover:text-stone-900">Crear mi invitación gratis</Link>
        </nav>
      </div>
    </footer>
  );
}
