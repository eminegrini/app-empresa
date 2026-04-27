import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050b0c]">
      <div className="section-shell grid gap-10 py-12 md:grid-cols-[1.2fr_.8fr_.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-mint text-sm font-black text-ink">NX</span>
            <span className="font-semibold">Nexo Digital Studio</span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/58">
            Desarrollo de software a medida, plataformas web, apps móviles, automatizaciones y consultoría tecnológica para empresas.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Navegación</h3>
          <div className="mt-4 grid gap-2 text-sm text-white/58">
            <Link href="/services">Servicios</Link>
            <Link href="/projects">Proyectos</Link>
            <Link href="/contact">Contacto</Link>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Contacto</h3>
          <div className="mt-4 grid gap-2 text-sm text-white/58">
            <a href="mailto:hola@nexodigital.dev">hola@nexodigital.dev</a>
            <a href="https://wa.me/5491100000000">WhatsApp comercial</a>
            <span>Buenos Aires, Argentina</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/42">© 2026 Nexo Digital Studio. Todos los derechos reservados.</div>
    </footer>
  );
}
