import type { Metadata } from "next";
import { BASE_URL, BUSINESS } from "@/lib/constants";
import ClientWrapper from "@/components/shared/ClientWrapper";
import SchemaOrg from "@/components/seo/SchemaOrg";
import { getBreadcrumbSchema, getSectionSchema } from "@/data/schema";
import { elotes } from "@/data/menu";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Elotes from "@/components/sections/Elotes";

export const metadata: Metadata = {
  title: "Elotes",
  description:
    "Elotes preparados al estilo tradicional en Standing Dog. Elote en mazorca y elote en vaso con sazón especial. Frescos, deliciosos y preparados al momento.",
  keywords: [
    "elotes preparados",
    "elote en vaso",
    "corn in a cup",
    "elote con crema",
    "elote con chile",
    "elote con queso",
    "elote street food",
    "elotes mexicanos",
    "elote preparado tradicional",
    ...BUSINESS.keywords,
  ],
  alternates: {
    canonical: `${BASE_URL}/elotes`,
  },
  openGraph: {
    title: `Elotes | ${BUSINESS.name}`,
    description:
      "Elotes preparados al estilo tradicional. Elote en mazorca y en vaso con sazón especial. Preparados al momento en Standing Dog.",
    url: `${BASE_URL}/elotes`,
    images: [
      {
        url: "/images/elote.jpg",
        width: 1200,
        height: 523,
        alt: "Elote preparado de Standing Dog con crema, queso y sazón especial",
      },
    ],
  },
  twitter: {
    title: `Elotes | ${BUSINESS.name}`,
    description: "Elotes preparados al estilo tradicional mexicano.",
    images: ["/images/elote.jpg"],
  },
};

export default function ElotesPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: "Inicio", url: BASE_URL },
    { name: "Elotes", url: `${BASE_URL}/elotes` },
  ]);

  const sectionSchema = getSectionSchema(
    "Elotes",
    "/elotes",
    elotes.map((e) => ({ name: e.name, description: e.description, image: e.image }))
  );

  return (
    <>
      <SchemaOrg schema={[breadcrumb, sectionSchema]} />
      <ClientWrapper>
        <Navbar />
        <main id="main-content" aria-label="Sección de Elotes de Standing Dog">
          <h1 className="sr-only">Elotes de Standing Dog — Preparados al Estilo Tradicional</h1>
          <Elotes />
        </main>
        <Footer />
      </ClientWrapper>
    </>
  );
}
