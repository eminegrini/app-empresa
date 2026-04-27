"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/services", label: "Servicios" },
  { href: "/#solutions", label: "Soluciones" },
  { href: "/projects", label: "Proyectos" },
  { href: "/#process", label: "Proceso" },
  { href: "/#technologies", label: "Tecnologías" },
  { href: "/contact", label: "Contacto" }
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4">
      <nav className={cn("mx-auto max-w-7xl rounded-full px-4 py-3 transition duration-300", scrolled ? "glass" : "border border-white/8 bg-ink/35 backdrop-blur-md")}>
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3" aria-label="Nexo Digital Studio">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-mint text-sm font-black text-ink">NX</span>
            <span className="hidden text-sm font-semibold tracking-wide text-white sm:block">Nexo Digital Studio</span>
          </Link>
          <div className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="rounded-full px-3 py-2 text-sm text-white/68 transition hover:bg-white/8 hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
          <div className="hidden lg:block">
            <Button href="/contact">Solicitar presupuesto</Button>
          </div>
          <button className="grid h-11 w-11 place-items-center rounded-full border border-white/12 lg:hidden" onClick={() => setOpen((value) => !value)} aria-label="Abrir menú">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {open ? (
          <div className="mt-4 grid gap-2 border-t border-white/10 pt-4 lg:hidden">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-sm text-white/78 hover:bg-white/8">
                {link.label}
              </Link>
            ))}
            <Button href="/contact" className="mt-2 w-full">Solicitar presupuesto</Button>
          </div>
        ) : null}
      </nav>
    </header>
  );
}
