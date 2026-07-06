// Server Component — permite generateMetadata() y static rendering
import type { Metadata } from "next";
import { BASE_URL, BUSINESS } from "@/lib/constants";
import ClientWrapper from "@/components/shared/ClientWrapper";
import SchemaOrg from "@/components/seo/SchemaOrg";
import { restaurantSchema } from "@/data/schema";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import MenuCategories from "@/components/sections/MenuCategories";
import HotDogs from "@/components/sections/HotDogs";
import Elotes from "@/components/sections/Elotes";
import FreshFruits from "@/components/sections/FreshFruits";
import AguasFrescas from "@/components/sections/AguasFrescas";
import Snacks from "@/components/sections/Snacks";
import Sodas from "@/components/sections/Sodas";
import AboutUs from "@/components/sections/AboutUs";
import Location from "@/components/sections/Location";

export const metadata: Metadata = {
  title: `${BUSINESS.name} | Street Hot Dogs & Street Food Premium`,
  description: BUSINESS.description,
  keywords: [...BUSINESS.keywords],
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: `${BUSINESS.name} | Street Hot Dogs & Street Food Premium`,
    description: BUSINESS.description,
    url: BASE_URL,
    images: [
      {
        url: "/images/hotdog.jpg",
        width: 1200,
        height: 766,
        alt: "Hot Dog Premium de Standing Dog con mayonesa, mostaza, catsup, cebolla asada y jalapeño",
      },
    ],
  },
};

export default function HomePage() {
  return (
    <>
      {/* JSON-LD — Restaurant, Menu, WebSite, Organization, FAQ */}
      <SchemaOrg schema={restaurantSchema} />

      <ClientWrapper>
        <Navbar />
        <main id="main-content" aria-label="Contenido principal de Standing Dog">
          <Hero />
          <MenuCategories />
          <HotDogs />
          <Elotes />
          <FreshFruits />
          <AguasFrescas />
          <Snacks />
          <Sodas />
          <AboutUs />
          <Location />
        </main>
        <Footer />
      </ClientWrapper>
    </>
  );
}
