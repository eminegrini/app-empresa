"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";

const technologies = ["React", "Next.js", "React Native", "Node.js", "TypeScript", "PostgreSQL", "Supabase", "Firebase", "APIs REST", "Cloudinary", "MercadoPago", "Docker", "AWS", "Azure", "Vercel"];

export function TechnologiesSection() {
  return (
    <section id="technologies" className="py-24">
      <div className="section-shell">
        <SectionTitle eyebrow="Stack" title="Tecnologías modernas, mantenibles y listas para escalar" description="Elegimos herramientas confiables según el producto, el presupuesto, el equipo y la etapa del negocio." />
        <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3">
          {technologies.map((tech, index) => (
            <motion.span key={tech} initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.025 }} className="rounded-full border border-white/10 bg-white/[0.045] px-5 py-3 text-sm font-medium text-white/76 hover:border-mint/35 hover:text-white">
              {tech}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
