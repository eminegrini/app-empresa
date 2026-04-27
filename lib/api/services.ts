import { mockServices } from "@/data/mockServices";
import type { Service } from "@/types/service";

export async function getServices(): Promise<Service[]> {
  // Futuro: reemplazar por fetch a CMS/API externa con revalidación incremental.
  // const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/services`, {
  //   next: { revalidate: 3600 }
  // });
  // return res.json();
  return mockServices;
}
