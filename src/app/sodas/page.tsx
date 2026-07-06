import type { Metadata } from "next";
import { BASE_URL, BUSINESS } from "@/lib/constants";
import ClientWrapper from "@/components/shared/ClientWrapper";
import SchemaOrg from "@/components/seo/SchemaOrg";
import { getBreadcrumbSchema, getSectionSchema } from "@/data/schema";
import { sodas } from "@/data/menu";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Sodas from "@/components/sections/Sodas";

export const metadata: Metadata = {
  title: "Sodas y Bebidas",
  description:
    "Sodas y bebidas frías en Standing Dog. Coca-Cola, Sprite, Fanta, agua mineral, Boing y más. Perfectas para acompañar tu hot dog o tus snacks favoritos.",
  keywords: [
    "sodas",
    "bebidas frías",
    "refresco",
    "Coca-Cola",
    "Sprite",
    "Fanta",
    "agua mineral",
    "bebidas para hot dog",
    "refrescos street food",
    ...BUSINESS.keywords,
  ],
  alternates: {
    canonical: `${BASE_URL}/sodas`,
  },
  openGraph: {
    title: `Sodas y Bebidas | ${BUSINESS.name}`,
    description:
      "Coca-Cola, Sprite, Fanta, Boing y más bebidas frías en Standing Dog. Perfectas para acompañar tu orden.",
    url: `${BASE_URL}/sodas`,
    images: [
      {
        url: "/images/hotdog.jpg",
        width: 1200,
        height: 766,
        alt: "Bebidas y sodas de Standing Dog Street Food",
      },
    ],
  },
};

export default function SodasPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: "Inicio", url: BASE_URL },
    { name: "Sodas y Bebidas", url: `${BASE_URL}/sodas` },
  ]);

  const sectionSchema = getSectionSchema(
    "Sodas y Bebidas",
    "/sodas",
    sodas.map((s) => ({ name: s.name, description: "Bebida fría en lata." }))
  );

  return (
    <>
      <SchemaOrg schema={[breadcrumb, sectionSchema]} />
      <ClientWrapper>
        <Navbar />
        <main id="main-content" aria-label="Sección de Sodas y Bebidas de Standing Dog">
          <h1 className="sr-only">Sodas y Bebidas de Standing Dog</h1>
          <Sodas />
        </main>
        <Footer />
      </ClientWrapper>
    </>
  );
}
