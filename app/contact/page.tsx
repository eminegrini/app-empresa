import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contacto y presupuesto",
  description: "Solicitá un presupuesto para desarrollo de software a medida, aplicaciones móviles, plataformas web, automatizaciones o consultoría tecnológica."
};

export default function ContactPage() {
  return (
    <div className="pt-24">
      <ContactSection />
    </div>
  );
}
