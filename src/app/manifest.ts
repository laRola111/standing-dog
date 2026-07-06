import type { MetadataRoute } from "next";
import { BUSINESS } from "@/lib/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Standing Dog | Street Food Premium",
    short_name: "Standing Dog",
    description: BUSINESS.shortDescription,
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: BUSINESS.colors.background,
    theme_color: BUSINESS.colors.primary,
    categories: ["food", "restaurants", "lifestyle"],
    lang: "es-MX",
    icons: [
      {
        src: "/images/logo.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/images/logo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    screenshots: [
      {
        src: "/images/hotdog.jpg",
        sizes: "1200x766",
        type: "image/jpeg",
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        form_factor: "wide" as any,
        label: "Standing Dog Hot Dog Premium",
      },
    ],
    shortcuts: [
      {
        name: "Ver Menú",
        short_name: "Menú",
        description: "Ver el menú completo de Standing Dog",
        url: "/#menu",
        icons: [{ src: "/images/logo.png", sizes: "96x96" }],
      },
      {
        name: "Hot Dogs",
        short_name: "Hot Dogs",
        description: "Ver todos los hot dogs disponibles",
        url: "/hot-dogs",
        icons: [{ src: "/images/logo.png", sizes: "96x96" }],
      },
    ],
  };
}
