"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { Project } from "@/types/project";

const filters = [
  { label: "Todos", value: "all" },
  { label: "Web", value: "web" },
  { label: "Mobile", value: "mobile" },
  { label: "Dashboards", value: "dashboard" },
  { label: "E-commerce", value: "ecommerce" },
  { label: "Automatización", value: "automation" },
  { label: "SaaS", value: "saas" }
];

export function ProjectsSection({ projects, compact = false }: { projects: Project[]; compact?: boolean }) {
  const [active, setActive] = useState("all");
  const visibleProjects = useMemo(() => (active === "all" ? projects : projects.filter((project) => project.projectType === active)), [active, projects]);

  return (
    <section id="projects" className="py-24">
      <div className="section-shell">
        <SectionTitle eyebrow="Proyectos" title="Soluciones que podemos construir" description="Ejemplos de sistemas, plataformas y aplicaciones preparados para cargarse desde un CMS, panel externo o API sin tocar la web principal." />
        <div className="mb-9 flex flex-wrap justify-center gap-2">
          {filters.map((filter) => (
            <button key={filter.value} onClick={() => setActive(filter.value)} className={`rounded-full border px-4 py-2 text-sm transition ${active === filter.value ? "border-mint bg-mint text-ink" : "border-white/12 bg-white/[0.04] text-white/68 hover:text-white"}`}>
              {filter.label}
            </button>
          ))}
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.slice(0, compact ? 6 : visibleProjects.length).map((project, index) => (
            <motion.article key={project.id} layout initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="group overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/[0.045]">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={project.imageUrl} alt={`Vista conceptual de ${project.title}`} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                <Badge className="absolute left-4 top-4 bg-ink/70">{project.category}</Badge>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/60">{project.shortDescription}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span key={tech} className="rounded-full bg-white/8 px-3 py-1 text-xs text-white/58">{tech}</span>
                  ))}
                </div>
                <Button href={`/projects/${project.slug}`} variant="ghost" className="mt-5 px-0">
                  Ver detalle <ArrowRight className="ml-2" size={16} />
                </Button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
