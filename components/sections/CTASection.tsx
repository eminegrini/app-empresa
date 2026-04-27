import { CalendarDays, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CTASection() {
  return (
    <section className="py-24">
      <div className="section-shell">
        <div className="relative overflow-hidden rounded-[2rem] border border-mint/20 bg-[linear-gradient(135deg,rgba(57,230,193,.18),rgba(244,184,96,.10),rgba(255,255,255,.04))] p-8 shadow-glow sm:p-12 lg:p-16">
          <div className="max-w-3xl">
            <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-5xl">¿Tenés una idea o necesitás mejorar un proceso de tu empresa?</h2>
            <p className="mt-5 text-lg leading-8 text-white/72">Podemos ayudarte a transformarlo en una solución digital profesional.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">Solicitar presupuesto</Button>
              <Button href="https://wa.me/5491100000000" variant="secondary" className="gap-2"><MessageCircle size={18} /> Enviar WhatsApp</Button>
              <Button href="/contact" variant="secondary" className="gap-2"><CalendarDays size={18} /> Agendar reunión</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
