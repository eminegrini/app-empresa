import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { getProjectBySlug, getProjects } from "@/lib/api/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      images: [project.imageUrl]
    }
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    industry: project.industry,
    keywords: project.technologies.join(", ")
  };

  return (
    <article className="pt-32">
      <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="section-shell">
        <div className="mx-auto max-w-4xl text-center">
          <Badge>{project.category}</Badge>
          <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-6xl">{project.title}</h1>
          <p className="mt-6 text-lg leading-8 text-white/68">{project.description}</p>
        </div>
        <div className="relative mt-12 aspect-[16/8] overflow-hidden rounded-[2rem] border border-white/10">
          <Image src={project.imageUrl} alt={`Imagen principal de ${project.title}`} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
        </div>
        <div className="mx-auto grid max-w-6xl gap-6 py-16 lg:grid-cols-[.85fr_1.15fr]">
          <aside className="glass h-fit rounded-[1.5rem] p-6">
            <h2 className="text-lg font-semibold">Resumen técnico</h2>
            <dl className="mt-5 grid gap-4 text-sm">
              <div><dt className="text-white/45">Industria</dt><dd className="mt-1 text-white/84">{project.industry}</dd></div>
              <div><dt className="text-white/45">Tipo</dt><dd className="mt-1 text-white/84">{project.projectType}</dd></div>
              <div><dt className="text-white/45">Tecnologías</dt><dd className="mt-2 flex flex-wrap gap-2">{project.technologies.map((tech) => <span key={tech} className="rounded-full bg-white/8 px-3 py-1 text-xs text-white/65">{tech}</span>)}</dd></div>
            </dl>
          </aside>
          <div className="grid gap-6">
            <section className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6">
              <h2 className="text-2xl font-semibold">Problema que resuelve</h2>
              <p className="mt-4 leading-8 text-white/66">{project.shortDescription} La solución centraliza información, reduce pasos manuales y crea una base digital preparada para medir, vender y operar mejor.</p>
            </section>
            <section className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6">
              <h2 className="text-2xl font-semibold">Funcionalidades principales</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li key={feature} className="rounded-2xl border border-white/10 bg-ink/60 p-4 text-sm text-white/72">{feature}</li>
                ))}
              </ul>
            </section>
            <section className="rounded-[1.5rem] border border-mint/20 bg-mint/10 p-6">
              <h2 className="text-2xl font-semibold">¿Querés una solución similar?</h2>
              <p className="mt-3 text-white/68">Podemos adaptar este enfoque a tus procesos, presupuesto y etapa de crecimiento.</p>
              <Button href="/contact" className="mt-6">Pedir una solución similar</Button>
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}
