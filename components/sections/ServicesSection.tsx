"use client";

import {
  ArrowRight,
  Cable,
  Code2,
  Globe2,
  LayoutDashboard,
  Lightbulb,
  PenTool,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Workflow,
  Zap,
  type LucideIcon
} from "lucide-react";
import { motion } from "framer-motion";
import type { Service } from "@/types/service";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function ServicesSection({ services }: { services: Service[] }) {
  const iconMap: Record<string, LucideIcon> = {
    Cable,
    Globe2,
    LayoutDashboard,
    Lightbulb,
    PenTool,
    ShieldCheck,
    ShoppingBag,
    Smartphone,
    Workflow,
    Zap
  };

  return (
    <section id="services" className="py-24">
      <div className="section-shell">
        <SectionTitle eyebrow="Servicios" title="Todo lo que tu empresa necesita para digitalizarse bien" description="Mostramos claramente qué hacemos: diseñamos, desarrollamos, integramos y mantenemos soluciones digitales profesionales para procesos comerciales, operativos y administrativos." />
        <div className="mb-8 grid gap-4 lg:grid-cols-3">
          {[
            ["Software a medida", "Sistemas internos, CRMs, ERPs, turnos, stock, reservas y paneles creados para tu forma de trabajar."],
            ["Canales digitales", "Sitios web, plataformas, e-commerce, marketplaces y apps móviles preparados para vender y escalar."],
            ["Automatización e integración", "APIs, pagos, WhatsApp, reportes, webhooks y conexiones entre herramientas para reducir tareas manuales."]
          ].map(([title, description]) => (
            <div key={title} className="rounded-[1.5rem] border border-cobalt/20 bg-[linear-gradient(135deg,rgba(59,130,246,.14),rgba(57,230,193,.07))] p-6">
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/64">{description}</p>
            </div>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] ?? Code2;
            return (
              <motion.div key={service.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ delay: index * 0.04 }}>
                <Card className="group h-full transition duration-300 hover:-translate-y-1 hover:border-cobalt/35 hover:shadow-[0_0_44px_rgba(59,130,246,0.18)]">
                  <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-cobalt/12 text-cobalt transition group-hover:bg-mint group-hover:text-ink">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-semibold">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/58">{service.description}</p>
                  <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-mint">
                    Ver enfoque <ArrowRight size={15} />
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
        <div className="mt-10 flex justify-center">
          <Button href="/contact" className="gap-2">
            Consultar por un servicio <ArrowRight size={18} />
          </Button>
        </div>
      </div>
    </section>
  );
}
