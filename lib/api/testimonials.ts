import { mockTestimonials } from "@/data/mockTestimonials";
import type { Testimonial } from "@/types/testimonial";

export async function getTestimonials(): Promise<Testimonial[]> {
  // Futuro: traer testimonios aprobados desde Supabase, Strapi, Sanity, Directus o API propia.
  // const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/testimonials`, {
  //   next: { revalidate: 3600 }
  // });
  // return res.json();
  return mockTestimonials;
}
