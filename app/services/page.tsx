import type { Metadata } from "next";
import { CTASection } from "@/components/sections/CTASection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TechnologiesSection } from "@/components/sections/TechnologiesSection";
import { getServices } from "@/lib/api/services";

export const metadata: Metadata = {
  title: "Servicios de desarrollo de software",
  description: "Desarrollo web profesional, aplicaciones móviles, sistemas a medida, e-commerce, dashboards, automatizaciones, integraciones y consultoría tecnológica."
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <div className="pt-24">
      <ServicesSection services={services} />
      <TechnologiesSection />
      <CTASection />
    </div>
  );
}
