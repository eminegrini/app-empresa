import type { Metadata } from "next";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { CTASection } from "@/components/sections/CTASection";
import { getProjects } from "@/lib/api/projects";

export const metadata: Metadata = {
  title: "Proyectos y soluciones digitales",
  description: "Ejemplos de aplicaciones web, móviles, dashboards, marketplaces, automatizaciones y plataformas SaaS que podemos construir para empresas."
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="pt-24">
      <ProjectsSection projects={projects} />
      <CTASection />
    </div>
  );
}
