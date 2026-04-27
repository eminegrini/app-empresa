export type Project = {
  id: string;
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  description: string;
  imageUrl: string;
  technologies: string[];
  features: string[];
  industry: string;
  projectType: "web" | "mobile" | "dashboard" | "ecommerce" | "automation" | "saas";
  featured: boolean;
};
