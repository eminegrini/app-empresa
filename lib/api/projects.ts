import { mockProjects } from "@/data/mockProjects";
import type { Project } from "@/types/project";

export async function getProjects(): Promise<Project[]> {
  // Futuro: conectar Supabase, Strapi, Sanity, Directus o una API REST propia.
  // const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/projects`, {
  //   next: { revalidate: 3600 }
  // });
  // if (!res.ok) throw new Error("No se pudieron cargar los proyectos");
  // return res.json();
  return mockProjects;
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getProjects();
  return projects.filter((project) => project.featured);
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug);
}
