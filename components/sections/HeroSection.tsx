"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import Image from "next/image";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import { Button } from "@/components/ui/Button";

const metrics = [
  ["30 días", "primer MVP funcional"],
  ["100%", "adaptado a tu operación"],
  ["API ready", "listo para integrar"]
];

const serviceTags = ["Desarrollo web", "Apps móviles", "Sistemas a medida", "Automatizaciones"];

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-28 sm:pt-32">
      <AnimatedBackground />
      <div className="section-shell relative z-10 grid items-center gap-12 pb-20 lg:grid-cols-[0.92fr_1.08fr]">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-mint/20 bg-mint/10 px-4 py-2 text-sm text-mint">
            <span className="h-2 w-2 rounded-full bg-mint" />
            Desarrollo de software a medida para empresas
          </div>
          <h1 className="max-w-3xl text-balance text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl lg:leading-[0.98]">
            Servicios de software para empresas que quieren crecer
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            Desarrollamos plataformas web, aplicaciones móviles, sistemas a medida, dashboards, e-commerce, automatizaciones e integraciones para transformar procesos reales en soluciones digitales profesionales.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {serviceTags.map((item) => (
              <span key={item} className="rounded-full border border-white/10 bg-white/[0.055] px-3 py-1.5 text-xs font-medium text-white/68">
                {item}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" className="gap-2">
              Solicitar presupuesto <ArrowRight size={18} />
            </Button>
            <Button href="/projects" variant="secondary" className="gap-2">
              <PlayCircle size={18} /> Ver proyectos
            </Button>
          </div>
          <div className="mt-7 grid max-w-2xl gap-2 sm:grid-cols-3">
            {metrics.map(([value, label]) => (
              <div key={label} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-3">
                <strong className="text-sm text-white sm:text-base">{value}</strong>
                <span className="ml-2 text-xs text-white/55">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative hidden lg:block"
          aria-label="Imágenes representativas de desarrollo de software, diseño y sistemas empresariales"
        >
          <div className="relative ml-auto aspect-[4/3] max-w-2xl overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] shadow-glow">
            <Image
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=80"
              alt="Equipo trabajando en estrategia y desarrollo de software"
              fill
              priority
              sizes="50vw"
              className="object-cover opacity-82"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
            <div className="absolute left-7 top-7">
              <span className="rounded-full border border-mint/25 bg-mint/12 px-3 py-1 text-xs font-semibold text-mint">
                Desarrollo + diseño + automatización
              </span>
            </div>
          </div>
          <div className="absolute -bottom-8 -left-8 w-72 overflow-hidden rounded-[1.5rem] border border-white/10 bg-ink shadow-amber xl:-left-10">
            <div className="relative aspect-[16/10]">
              <Image
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80"
                alt="Dashboard de métricas y datos empresariales"
                fill
                sizes="288px"
                className="object-cover"
              />
            </div>
            <div className="border-t border-white/10 p-4">
              <p className="text-sm font-semibold">Dashboards e integraciones</p>
              <p className="mt-1 text-xs text-white/50">Datos claros para tomar mejores decisiones.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
