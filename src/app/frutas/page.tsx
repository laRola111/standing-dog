import type { Metadata } from "next";
import { BASE_URL, BUSINESS } from "@/lib/constants";
import ClientWrapper from "@/components/shared/ClientWrapper";
import SchemaOrg from "@/components/seo/SchemaOrg";
import { getBreadcrumbSchema, getSectionSchema } from "@/data/schema";
import { fruits } from "@/data/menu";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FreshFruits from "@/components/sections/FreshFruits";

export const metadata: Metadata = {
  title: "Frutas Frescas",
  description:
    "Frutas frescas naturales en vaso en Standing Dog. Mango, sandía, melón, pepino, piña y más preparadas con chamoy, chile y limón. Frescas y naturales cada día.",
  keywords: [
    "frutas frescas en vaso",
    "vaso de mango",
    "vaso de sandía",
    "vaso de melón",
    "vaso de pepino",
    "frutas con chamoy",
    "frutas con chile",
    "frutas naturales",
    "fruit cup",
    "vaso de fruta",
    "fruta preparada",
    ...BUSINESS.keywords,
  ],
  alternates: {
    canonical: `${BASE_URL}/frutas`,
  },
  openGraph: {
    title: `Frutas Frescas | ${BUSINESS.name}`,
    description:
      "Frutas naturales en vaso preparadas con chamoy, chile y limón. Mango, sandía, melón, pepino y más en Standing Dog.",
    url: `${BASE_URL}/frutas`,
    images: [
      {
        url: "/images/mango.jpg",
        width: 600,
        height: 900,
        alt: "Vaso de mango fresco de Standing Dog con chamoy y chile",
      },
    ],
  },
  twitter: {
    title: `Frutas Frescas | ${BUSINESS.name}`,
    description: "Frutas naturales en vaso con chamoy, chile y limón.",
    images: ["/images/mango.jpg"],
  },
};

export default function FrutasPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: "Inicio", url: BASE_URL },
    { name: "Frutas Frescas", url: `${BASE_URL}/frutas` },
  ]);

  const sectionSchema = getSectionSchema(
    "Frutas Frescas",
    "/frutas",
    fruits.map((f) => ({ name: f.name, description: f.description, image: f.image }))
  );

  return (
    <>
      <SchemaOrg schema={[breadcrumb, sectionSchema]} />
      <ClientWrapper>
        <Navbar />
        <main id="main-content" aria-label="Sección de Frutas Frescas de Standing Dog">
          <h1 className="sr-only">Frutas Frescas de Standing Dog — Naturales y Preparadas</h1>
          <FreshFruits />
        </main>
        <Footer />
      </ClientWrapper>
    </>
  );
}
