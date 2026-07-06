import type { Metadata, Viewport } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";
import { BASE_URL, BUSINESS } from "@/lib/constants";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

// ─── Viewport config ─────────────────────────────────────────────────────────
export const viewport: Viewport = {
  themeColor: BUSINESS.colors.primary,
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

// ─── Global / Base Metadata ───────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: `${BUSINESS.name} | Street Hot Dogs & Street Food Premium`,
    template: `%s | ${BUSINESS.name}`,
  },
  description: BUSINESS.description,
  keywords: [...BUSINESS.keywords],
  authors: [{ name: BUSINESS.name, url: BASE_URL }],
  creator: BUSINESS.name,
  publisher: BUSINESS.name,
  category: "Food & Restaurants",
  classification: "Restaurant, Street Food, Fast Food",
  referrer: "origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_MX",
    alternateLocale: ["en_US"],
    url: BASE_URL,
    siteName: BUSINESS.name,
    title: `${BUSINESS.name} | Street Hot Dogs & Street Food Premium`,
    description: BUSINESS.shortDescription,
    images: [
      {
        url: "/images/hotdog.jpg",
        width: 1200,
        height: 766,
        alt: `Hot Dog Premium de Standing Dog preparado con mayonesa, mostaza, catsup, cebolla asada y jalapeño`,
        type: "image/jpeg",
      },
      {
        url: "/images/banner.jpg",
        width: 1200,
        height: 400,
        alt: "Banner del menú oficial de Standing Dog Street Food",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@standingdog",
    creator: "@standingdog",
    title: `${BUSINESS.name} | Street Hot Dogs & Street Food Premium`,
    description: BUSINESS.shortDescription,
    images: [
      {
        url: "/images/hotdog.jpg",
        alt: "Hot Dog Premium de Standing Dog",
        width: 1200,
        height: 766,
      },
    ],
  },
  alternates: {
    canonical: BASE_URL,
    languages: {
      "es-MX": BASE_URL,
      "en-US": BASE_URL,
    },
  },
  icons: {
    icon: [
      { url: "/images/logo.png", type: "image/png", sizes: "32x32" },
      { url: "/images/logo.png", type: "image/png", sizes: "16x16" },
    ],
    apple: [{ url: "/images/logo.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/images/logo.png",
    other: [
      { rel: "mask-icon", url: "/images/logo.png", color: BUSINESS.colors.primary },
    ],
  },
  manifest: "/manifest.webmanifest",
  other: {
    // AI Search / LLM optimization hints
    "ai-content-type": "restaurant-menu",
    "ai-business-type": "street-food",
    "ai-location": `${BUSINESS.address.addressLocality}, ${BUSINESS.address.addressRegion}`,
    "ai-cuisine": "American Street Food, Mexican Street Food",
    "ai-specialties": "Hot Dogs, Elotes, Aguas Frescas, Frutas Frescas",
    // Google Site Verification placeholder
    // "google-site-verification": "TU_CÓDIGO_AQUÍ",
  },
};

// ─── Root Layout ─────────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-MX"
      className={`${oswald.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-[#080808] text-white antialiased">
        {/* Skip to main content — keyboard accessibility (WCAG 2.4.1) */}
        <a href="#main-content" className="skip-to-content">
          Saltar al contenido principal
        </a>
        {children}
      </body>
    </html>
  );
}
