import type { Metadata } from "next";
import { BASE_URL, BUSINESS } from "@/lib/constants";
import ClientWrapper from "@/components/shared/ClientWrapper";
import SchemaOrg from "@/components/seo/SchemaOrg";
import { getBreadcrumbSchema, getSectionSchema } from "@/data/schema";
import { hotDogs } from "@/data/menu";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HotDogs from "@/components/sections/HotDogs";

export const metadata: Metadata = {
  title: "Hot Dogs",
  description:
    "Descubre los auténticos hot dogs estilo americano de Standing Dog. Preparados con mayonesa, mostaza, catsup, cebolla asada y jalapeño. Ingredientes frescos, sabor premium.",
  keywords: [
    "hot dogs americanos",
    "hot dog con jalapeño",
    "hot dog con cebolla asada",
    "street hot dog",
    "hot dog premium",
    "hot dog de autor",
    "hot dog con mayonesa",
    "comida callejera hot dog",
    "hot dog estilo americano",
    ...BUSINESS.keywords,
  ],
  alternates: {
    canonical: `${BASE_URL}/hot-dogs`,
  },
  openGraph: {
    title: `Hot Dogs | ${BUSINESS.name}`,
    description:
      "Los mejores hot dogs estilo americano con ingredientes frescos. Mayonesa, mostaza, catsup, cebolla asada y jalapeño. Ven a probarlos.",
    url: `${BASE_URL}/hot-dogs`,
    images: [
      {
        url: "/images/hotdog.jpg",
        width: 1200,
        height: 766,
        alt: "Hot Dog Premium de Standing Dog preparado con mayonesa, mostaza, catsup, cebolla asada y jalapeño",
      },
    ],
  },
  twitter: {
    title: `Hot Dogs | ${BUSINESS.name}`,
    description: "Auténticos hot dogs americanos con ingredientes frescos.",
    images: ["/images/hotdog.jpg"],
  },
};

export default function HotDogsPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: "Inicio", url: BASE_URL },
    { name: "Hot Dogs", url: `${BASE_URL}/hot-dogs` },
  ]);

  const sectionSchema = getSectionSchema(
    "Hot Dogs",
    "/hot-dogs",
    hotDogs.map((d) => ({
      name: d.name,
      description: `${d.description}. Ingredientes: ${d.ingredients.join(", ")}.`,
      image: d.image,
    }))
  );

  return (
    <>
      <SchemaOrg schema={[breadcrumb, sectionSchema]} />
      <ClientWrapper>
        <Navbar />
        <main id="main-content" aria-label="Sección de Hot Dogs de Standing Dog">
          {/* Visually hidden h1 for semantic hierarchy */}
          <h1 className="sr-only">Hot Dogs de Standing Dog — Street Food Premium</h1>
          <HotDogs />
        </main>
        <Footer />
      </ClientWrapper>
    </>
  );
}
