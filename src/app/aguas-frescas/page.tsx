import type { Metadata } from "next";
import { BASE_URL, BUSINESS } from "@/lib/constants";
import ClientWrapper from "@/components/shared/ClientWrapper";
import SchemaOrg from "@/components/seo/SchemaOrg";
import { getBreadcrumbSchema, getSectionSchema } from "@/data/schema";
import { aguasFrescas } from "@/data/menu";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AguasFrescas from "@/components/sections/AguasFrescas";

export const metadata: Metadata = {
  title: "Aguas Frescas",
  description:
    "Aguas frescas naturales hechas diariamente en Standing Dog. Sandía, melón, piña, mango, pepino con limón, horchata, fresa cremosa y más. Refrescantes y 100% naturales.",
  keywords: [
    "aguas frescas",
    "agua de sandía",
    "agua de melón",
    "agua de piña",
    "agua de mango",
    "agua de pepino con limón",
    "horchata",
    "agua de horchata",
    "fresa cremosa",
    "bebidas naturales",
    "aguas frescas mexicanas",
    "bebidas de fruta natural",
    "fresh agua fresca",
    ...BUSINESS.keywords,
  ],
  alternates: {
    canonical: `${BASE_URL}/aguas-frescas`,
  },
  openGraph: {
    title: `Aguas Frescas | ${BUSINESS.name}`,
    description:
      "9 sabores de aguas frescas hechas con frutas naturales en Standing Dog. Sandía, melón, piña, mango, horchata y más.",
    url: `${BASE_URL}/aguas-frescas`,
    images: [
      {
        url: "/images/sandia.jpg",
        width: 542,
        height: 900,
        alt: "Agua fresca de sandía de Standing Dog preparada con sandía natural",
      },
    ],
  },
  twitter: {
    title: `Aguas Frescas | ${BUSINESS.name}`,
    description: "9 sabores de aguas frescas naturales. Refrescantes y deliciosas.",
    images: ["/images/sandia.jpg"],
  },
};

export default function AguasFrescasPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: "Inicio", url: BASE_URL },
    { name: "Aguas Frescas", url: `${BASE_URL}/aguas-frescas` },
  ]);

  const sectionSchema = getSectionSchema(
    "Aguas Frescas",
    "/aguas-frescas",
    aguasFrescas.map((a) => ({ name: a.name, description: a.description, image: a.image }))
  );

  return (
    <>
      <SchemaOrg schema={[breadcrumb, sectionSchema]} />
      <ClientWrapper>
        <Navbar />
        <main id="main-content" aria-label="Sección de Aguas Frescas de Standing Dog">
          <h1 className="sr-only">Aguas Frescas de Standing Dog — 9 Sabores Naturales</h1>
          <AguasFrescas />
        </main>
        <Footer />
      </ClientWrapper>
    </>
  );
}
