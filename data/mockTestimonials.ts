import type { Testimonial } from "@/types/testimonial";

export const mockTestimonials: Testimonial[] = [
  {
    id: "t-01",
    name: "Marina Alvarez",
    role: "Directora de operaciones",
    company: "Logisur",
    quote: "Pasamos de controlar stock con planillas a tener trazabilidad por sucursal. El equipo entendió el negocio antes de escribir una línea de código."
  },
  {
    id: "t-02",
    name: "Federico Ruiz",
    role: "Founder",
    company: "Turnify",
    quote: "Nos ayudaron a convertir una idea SaaS en una plataforma vendible, con pagos, usuarios, métricas y una base técnica preparada para crecer."
  },
  {
    id: "t-03",
    name: "Camila Torres",
    role: "Gerente comercial",
    company: "Reserva Norte",
    quote: "La app de reservas redujo consultas repetidas y mejoró la experiencia del cliente. El panel nos dio control real sobre la operación diaria."
  }
];
