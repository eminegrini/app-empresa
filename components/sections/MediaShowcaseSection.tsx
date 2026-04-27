import Image from "next/image";
import { ArrowUpRight, PlayCircle } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

const mediaItems = [
  {
    title: "Estrategia y análisis",
    description: "Relevamos procesos, prioridades y oportunidades antes de diseñar la solución.",
    imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80"
  },
  {
    title: "Diseño y desarrollo",
    description: "Creamos interfaces claras, rápidas y preparadas para usuarios reales.",
    imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80"
  },
  {
    title: "Sistemas y datos",
    description: "Construimos dashboards, integraciones y paneles para operar mejor.",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80"
  }
];

export function MediaShowcaseSection() {
  return (
    <section className="border-y border-white/10 bg-[linear-gradient(135deg,rgba(59,130,246,.08),rgba(57,230,193,.04),rgba(244,184,96,.05))] py-20">
      <div className="section-shell">
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Badge>Experiencia visual</Badge>
            <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Tecnología, diseño y ejecución para mostrar tus servicios con nivel profesional
            </h2>
            <p className="mt-4 text-base leading-7 text-white/65">
              Sumamos imágenes representativas del trabajo que hacemos: análisis, producto digital, desarrollo, sistemas, métricas e integraciones.
            </p>
          </div>
          <a
            href="https://www.pexels.com/video/coding-session-in-modern-office-36628017/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white transition hover:border-mint/40 hover:bg-white/[0.1]"
          >
            Ver video de referencia <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
          <div className="group relative min-h-[420px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink">
            <Image
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=80"
              alt="Equipo profesional trabajando en una solución digital para una empresa"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover opacity-78 transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />
            <div className="absolute bottom-0 left-0 max-w-2xl p-6 sm:p-8">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/12 bg-ink/70 px-4 py-2 text-sm font-semibold text-mint backdrop-blur">
                <PlayCircle size={17} /> Showreel de servicios
              </div>
              <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">Del diagnóstico al software funcionando</h3>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/68">
                Mostrá tu empresa con una narrativa visual clara: consultoría, diseño UX/UI, desarrollo, automatización, integraciones y soporte continuo.
              </p>
            </div>
          </div>

          <div className="grid gap-5">
            {mediaItems.map((item) => (
              <article key={item.title} className="grid grid-cols-[120px_1fr] overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/[0.045] sm:grid-cols-[180px_1fr]">
                <div className="relative min-h-36">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="180px"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/60">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
