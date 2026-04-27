import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.tuempresa.dev";

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Empresa de desarrollo de software a medida | Soluciones digitales",
    template: "%s | Desarrollo de software a medida"
  },
  description:
    "Desarrollamos software a medida, aplicaciones móviles, plataformas web, sistemas administrativos, automatizaciones e integraciones para empresas que quieren crecer.",
  keywords: [
    "desarrollo de software a medida",
    "empresa de desarrollo de software",
    "desarrollo de aplicaciones móviles",
    "desarrollo web profesional",
    "sistemas para empresas",
    "automatización de procesos",
    "desarrollo de sistemas administrativos",
    "soluciones digitales para empresas",
    "consultoría tecnológica"
  ],
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: siteUrl,
    title: "Software a medida para empresas que quieren crecer",
    description: "Aplicaciones web, móviles, sistemas internos, automatizaciones e integraciones listas para escalar.",
    siteName: "Nexo Digital Studio"
  },
  twitter: {
    card: "summary_large_image",
    title: "Desarrollo de software a medida para empresas",
    description: "Creamos soluciones digitales profesionales para vender más, operar mejor y escalar."
  },
  alternates: {
    canonical: siteUrl
  }
};

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareCompany",
    name: "Nexo Digital Studio",
    url: siteUrl,
    description: defaultMetadata.description,
    areaServed: "Latinoamérica",
    serviceType: [
      "Desarrollo de software a medida",
      "Desarrollo web profesional",
      "Aplicaciones móviles",
      "Automatización de procesos",
      "Consultoría tecnológica"
    ]
  };
}

export function servicesJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: [
      "Desarrollo web",
      "Aplicaciones móviles",
      "Sistemas a medida",
      "Automatización de procesos",
      "Integraciones con APIs",
      "Consultoría tecnológica"
    ].map((name, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name
      }
    }))
  };
}
