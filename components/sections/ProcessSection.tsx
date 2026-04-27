"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";

const steps = ["Descubrimiento y análisis", "Diseño de solución", "Diseño UX/UI", "Desarrollo", "Testing y optimización", "Lanzamiento", "Mantenimiento y mejora continua"];

export function ProcessSection() {
  return (
    <section id="process" className="border-y border-white/10 bg-white/[0.025] py-24">
      <div className="section-shell">
        <SectionTitle eyebrow="Proceso" title="Un método claro para reducir riesgo y acelerar resultados" description="Cada etapa deja decisiones, entregables y prioridades visibles. Avanzamos con foco en impacto, calidad técnica y velocidad de validación." />
        <div className="relative grid gap-4 lg:grid-cols-7">
          {steps.map((step, index) => (
            <motion.div key={step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }} className="rounded-2xl border border-white/10 bg-ink/70 p-5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-mint text-sm font-bold text-ink">{index + 1}</span>
              <h3 className="mt-5 text-sm font-semibold leading-5">{step}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
