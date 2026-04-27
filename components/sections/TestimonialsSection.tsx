"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { Testimonial } from "@/types/testimonial";

export function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section className="border-y border-white/10 bg-white/[0.025] py-24">
      <div className="section-shell">
        <SectionTitle eyebrow="Clientes" title="Relaciones construidas con claridad técnica y foco comercial" description="Trabajamos cerca de fundadores, gerentes y equipos operativos para que el software realmente mejore el negocio." />
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div key={testimonial.id} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}>
              <Card className="h-full">
                <Quote className="mb-6 text-amber" size={28} />
                <p className="text-base leading-7 text-white/74">“{testimonial.quote}”</p>
                <div className="mt-7 border-t border-white/10 pt-5">
                  <strong className="block">{testimonial.name}</strong>
                  <span className="mt-1 block text-sm text-white/50">{testimonial.role}, {testimonial.company}</span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
