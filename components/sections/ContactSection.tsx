"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/SectionTitle";

const projectTypes = ["Web profesional", "App móvil", "Sistema a medida", "E-commerce", "Dashboard", "Automatización", "Consultoría"];
const budgets = ["Menos de USD 1.000", "USD 1.000 - 3.000", "USD 3.000 - 8.000", "USD 8.000+", "Necesito orientación"];

export function ContactSection() {
  const [status, setStatus] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "");
    if (!email.includes("@")) {
      setStatus("Ingresá un email válido para que podamos responderte.");
      return;
    }
    // Futuro: enviar a API propia, Resend, EmailJS, Supabase o webhook de Make/Zapier.
    // await fetch("/api/contact", { method: "POST", body: JSON.stringify(Object.fromEntries(form)) });
    setStatus("Solicitud preparada. Conectá este submit a tu API o herramienta de automatización.");
    event.currentTarget.reset();
  }

  return (
    <section id="contact" className="py-24">
      <div className="section-shell">
        <SectionTitle eyebrow="Contacto" title="Contanos qué necesitás construir o mejorar" description="Respondemos con próximos pasos claros: alcance inicial, riesgos, tiempos estimados y una propuesta de ejecución." />
        <form onSubmit={handleSubmit} className="mx-auto grid max-w-4xl gap-5 rounded-[1.5rem] border border-white/10 bg-white/[0.045] p-5 sm:p-8 md:grid-cols-2">
          <Field label="Nombre" name="name" required />
          <Field label="Email" name="email" type="email" required />
          <Field label="Teléfono" name="phone" required />
          <Field label="Empresa" name="company" />
          <Select label="Tipo de proyecto" name="projectType" options={projectTypes} />
          <Select label="Presupuesto estimado" name="budget" options={budgets} />
          <label className="grid gap-2 md:col-span-2">
            <span className="text-sm font-medium text-white/78">Mensaje</span>
            <textarea name="message" required rows={5} className="rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 text-white placeholder:text-white/30" placeholder="Objetivo, problema a resolver, sistemas actuales o fecha ideal de lanzamiento." />
          </label>
          <div className="flex flex-col gap-4 md:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-white/52">{status ?? "Tus datos se usan solo para responder esta consulta."}</p>
            <Button type="submit" className="gap-2"><Send size={17} /> Enviar consulta</Button>
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-medium text-white/78">{label}</span>
      <input name={name} type={type} required={required} className="h-12 rounded-2xl border border-white/10 bg-ink/70 px-4 text-white placeholder:text-white/30" />
    </label>
  );
}

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-medium text-white/78">{label}</span>
      <select name={name} className="h-12 rounded-2xl border border-white/10 bg-ink/70 px-4 text-white">
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}
