"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";

const solutions = [
  "Sistemas de gestión empresarial",
  "Apps de reservas y turnos",
  "Plataformas de pedidos",
  "Sistemas de stock e inventario",
  "Dashboards de métricas",
  "Apps para choferes y pasajeros",
  "Marketplaces multivendedor",
  "Sistemas SaaS",
  "Automatizaciones internas"
];

export function SolutionsSection() {
  return (
    <section id="solutions" className="border-y border-white/10 bg-white/[0.025] py-24">
      <div className="section-shell">
        <SectionTitle eyebrow="Soluciones" title="Tecnología aplicada a problemas concretos de negocio" description="No vendemos plantillas. Diseñamos sistemas alrededor de tus operaciones, clientes, equipos y objetivos comerciales." />
        <div className="grid gap-3 md:grid-cols-3">
          {solutions.map((solution, index) => (
            <motion.div key={solution} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.035 }} className="group flex items-center justify-between rounded-2xl border border-white/10 bg-ink/55 p-5 transition hover:border-amber/40 hover:bg-white/[0.06]">
              <span className="font-medium text-white/86">{solution}</span>
              <ArrowUpRight className="text-white/35 transition group-hover:text-amber" size={18} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
