import { ContactSection } from "@/components/sections/ContactSection";
import { CTASection } from "@/components/sections/CTASection";
import { HeroSection } from "@/components/sections/HeroSection";
import { MediaShowcaseSection } from "@/components/sections/MediaShowcaseSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { TechnologiesSection } from "@/components/sections/TechnologiesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { getProjects } from "@/lib/api/projects";
import { getServices } from "@/lib/api/services";
import { getTestimonials } from "@/lib/api/testimonials";

export default async function HomePage() {
  const [projects, services, testimonials] = await Promise.all([getProjects(), getServices(), getTestimonials()]);

  return (
    <>
      <HeroSection />
      <MediaShowcaseSection />
      <ServicesSection services={services} />
      <SolutionsSection />
      <ProjectsSection projects={projects} compact />
      <ProcessSection />
      <TechnologiesSection />
      <TestimonialsSection testimonials={testimonials} />
      <CTASection />
      <ContactSection />
    </>
  );
}
