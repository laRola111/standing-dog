"use client";

import dynamic from "next/dynamic";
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

const ScrollProgress = dynamic(() => import("@/components/shared/ScrollProgress"), {
  ssr: false,
});
const SmoothScroll = dynamic(() => import("@/components/shared/SmoothScroll"), {
  ssr: false,
});
const WhatsAppButton = dynamic(() => import("@/components/shared/WhatsAppButton"), {
  ssr: false,
});

export default function Home() {
  return (
    <SmoothScroll>
      <ScrollProgress />
      <Navbar />
      <main>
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
      <WhatsAppButton />
    </SmoothScroll>
  );
}
