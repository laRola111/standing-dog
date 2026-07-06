import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";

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

export const metadata: Metadata = {
  title: "Standing Dog | Menú Digital Premium",
  description:
    "Descubre el auténtico sabor americano en Standing Dog. Hot Dogs, Elotes, Frutas Frescas, Aguas Frescas, Snacks y más. El mejor street food de tu ciudad.",
  keywords: [
    "Standing Dog",
    "hot dogs",
    "elotes",
    "street food",
    "comida americana",
    "menú digital",
    "aguas frescas",
    "frutas",
  ],
  authors: [{ name: "Standing Dog" }],
  creator: "Standing Dog",
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "https://standingdog.com",
    siteName: "Standing Dog",
    title: "Standing Dog | Menú Digital Premium",
    description:
      "Auténtico street food americano. Hot Dogs, Elotes, Frutas Frescas y más.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Standing Dog Menu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Standing Dog | Menú Digital Premium",
    description: "Auténtico street food americano. Hot Dogs, Elotes y más.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${oswald.variable} ${inter.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#080808" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              name: "Standing Dog",
              description:
                "Auténtico street food americano. Hot Dogs, Elotes, Frutas Frescas y más.",
              servesCuisine: ["American", "Mexican Street Food"],
              priceRange: "$",
              hasMenu: "https://standingdog.com/#menu",
            }),
          }}
        />
      </head>
      <body className="bg-[#080808] text-white antialiased">{children}</body>
    </html>
  );
}
