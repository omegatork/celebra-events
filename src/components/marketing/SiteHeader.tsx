import Link from "next/link";

/** Header for public content pages (the home page has its own, with the account menu). */
export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-stone-200/80">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-xl bg-[#1A3C34] text-amber-200 flex items-center justify-center font-serif font-bold text-lg">
            C
          </span>
          <span className="font-serif text-xl font-semibold tracking-tight text-[#1A3C34]">
            celebra.events
          </span>
        </Link>
        <div className="flex items-center gap-3 text-sm">
          <Link href="/login" className="hidden sm:inline text-stone-600 hover:text-stone-950">
            Iniciar sesión
          </Link>
          <Link
            href="/registro"
            className="px-4 py-2 rounded-xl bg-[#1A3C34] hover:bg-[#122a24] text-white text-xs uppercase tracking-wider font-semibold"
          >
            Crear mi invitación
          </Link>
        </div>
      </div>
    </header>
  );
}
