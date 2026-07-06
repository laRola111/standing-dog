import type { Metadata } from "next";
import { BASE_URL, BUSINESS } from "@/lib/constants";
import ClientWrapper from "@/components/shared/ClientWrapper";
import SchemaOrg from "@/components/seo/SchemaOrg";
import { getBreadcrumbSchema, getSectionSchema } from "@/data/schema";
import { snacks } from "@/data/menu";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Snacks from "@/components/sections/Snacks";

export const metadata: Metadata = {
  title: "Snacks",
  description:
    "Los mejores snacks y botanas en Standing Dog. Papas fritas, tostitos, duritos, cacahuates, Cheetos preparados y palomitas. Perfectos para acompañar tu hot dog favorito.",
  keywords: [
    "snacks mexicanos",
    "botanas",
    "papas fritas",
    "duritos",
    "cacahuates preparados",
    "cheetos con chamoy",
    "tostitos con dip",
    "palomitas",
    "snacks street food",
    "antojitos",
    "Mexican snacks",
    ...BUSINESS.keywords,
  ],
  alternates: {
    canonical: `${BASE_URL}/snacks`,
  },
  openGraph: {
    title: `Snacks | ${BUSINESS.name}`,
    description:
      "Snacks y botanas perfectos para acompañar tu hot dog. Papas fritas, duritos, cacahuates, Cheetos y más en Standing Dog.",
    url: `${BASE_URL}/snacks`,
    images: [
      {
        url: "/images/hotdog.jpg",
        width: 1200,
        height: 766,
        alt: "Snacks y hot dogs de Standing Dog Street Food",
      },
    ],
  },
  twitter: {
    title: `Snacks | ${BUSINESS.name}`,
    description: "Botanas y snacks perfectos para acompañar tu orden.",
    images: ["/images/hotdog.jpg"],
  },
};

export default function SnacksPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: "Inicio", url: BASE_URL },
    { name: "Snacks", url: `${BASE_URL}/snacks` },
  ]);

  const sectionSchema = getSectionSchema(
    "Snacks",
    "/snacks",
    snacks.map((s) => ({ name: s.name, description: s.description, image: s.image }))
  );

  return (
    <>
      <SchemaOrg schema={[breadcrumb, sectionSchema]} />
      <ClientWrapper>
        <Navbar />
        <main id="main-content" aria-label="Sección de Snacks de Standing Dog">
          <h1 className="sr-only">Snacks y Botanas de Standing Dog</h1>
          <Snacks />
        </main>
        <Footer />
      </ClientWrapper>
    </>
  );
}
