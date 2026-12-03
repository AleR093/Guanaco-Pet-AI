import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { WHATSAPP } from "@/lib/whatsapp";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="font-serif text-lg font-semibold">
          GuanacoPet AI 🇸🇻
        </Link>
        <Link href="/#transformar" className="rounded-full border border-white/15 bg-anil px-4 py-1.5 text-sm font-semibold hover:bg-anil-claro">
          Probalo
        </Link>
      </div>
    </header>
  );
}

const link = "py-2 underline-offset-4 hover:text-foreground hover:underline";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 px-4 pb-28 pt-8 text-center text-sm text-zinc-400">
      <nav aria-label="Enlaces del sitio" className="flex flex-wrap items-center justify-center gap-x-5">
        <Link href="/terminos" className={link}>Términos y Condiciones</Link>
        <Link href="/privacidad" className={link}>Privacidad</Link>
        {WHATSAPP && (
          <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className={`${link} inline-flex items-center gap-1.5`}>
            <MessageCircle className="h-4 w-4" /> Soporte por WhatsApp
          </a>
        )}
      </nav>
      <p className="mt-3 text-xs text-zinc-500">Hecho con ❤️ en El Salvador 🇸🇻 · Chuchos y Mishis</p>
    </footer>
  );
}
