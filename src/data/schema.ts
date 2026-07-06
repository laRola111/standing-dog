import { BASE_URL, BUSINESS } from "@/lib/constants";
import { hotDogs, elotes, fruits, aguasFrescas, snacks, sodas } from "./menu";

// ─── Restaurant + LocalBusiness Schema ──────────────────────────────────────
export const restaurantSchema = {
  "@context": "https://schema.org",
  "@graph": [
    // WebSite
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: BUSINESS.name,
      description: BUSINESS.description,
      inLanguage: "es-MX",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${BASE_URL}/?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },

    // Organization
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: BUSINESS.name,
      legalName: BUSINESS.legalName,
      url: BASE_URL,
      logo: {
        "@type": "ImageObject",
        "@id": `${BASE_URL}/#logo`,
        url: `${BASE_URL}/images/logo.png`,
        contentUrl: `${BASE_URL}/images/logo.png`,
        width: 400,
        height: 400,
        caption: "Standing Dog Logo",
      },
      image: `${BASE_URL}/images/logo.png`,
      description: BUSINESS.description,
      telephone: BUSINESS.phone,
      email: BUSINESS.email,
      sameAs: [BUSINESS.social.instagram, BUSINESS.social.facebook, BUSINESS.social.twitter],
    },

    // Restaurant / LocalBusiness / FoodEstablishment
    {
      "@type": ["Restaurant", "LocalBusiness", "FoodEstablishment"],
      "@id": `${BASE_URL}/#restaurant`,
      name: BUSINESS.name,
      description: BUSINESS.description,
      url: BASE_URL,
      image: [
        `${BASE_URL}/images/hotdog.jpg`,
        `${BASE_URL}/images/elote.jpg`,
        `${BASE_URL}/images/mango.jpg`,
      ],
      logo: `${BASE_URL}/images/logo.png`,
      telephone: BUSINESS.phone,
      email: BUSINESS.email,
      priceRange: BUSINESS.priceRange,
      currenciesAccepted: BUSINESS.currenciesAccepted,
      paymentAccepted: BUSINESS.paymentAccepted,
      servesCuisine: BUSINESS.servesCuisine,
      openingHours: BUSINESS.openingHours,
      openingHoursSpecification: BUSINESS.openingHoursSpecification,
      address: {
        "@type": "PostalAddress",
        streetAddress: BUSINESS.address.streetAddress,
        addressLocality: BUSINESS.address.addressLocality,
        addressRegion: BUSINESS.address.addressRegion,
        addressCountry: BUSINESS.address.addressCountry,
        postalCode: BUSINESS.address.postalCode,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: BUSINESS.geo.latitude,
        longitude: BUSINESS.geo.longitude,
      },
      hasMap: `https://maps.google.com/?q=${BUSINESS.name}`,
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.8",
        reviewCount: "120",
        bestRating: "5",
        worstRating: "1",
      },
      menu: `${BASE_URL}/#menu`,
      hasMenu: `${BASE_URL}/#menu`,
      acceptsReservations: false,
      keywords: BUSINESS.keywords.join(", "),
      parentOrganization: { "@id": `${BASE_URL}/#organization` },
    },

    // Full Menu
    {
      "@type": "Menu",
      "@id": `${BASE_URL}/#menu`,
      name: "Menú Completo Standing Dog",
      description: "El menú completo de Standing Dog con hot dogs, elotes, frutas frescas, aguas frescas y snacks.",
      url: `${BASE_URL}/#menu`,
      inLanguage: "es-MX",
      hasMenuSection: [
        // ── Hot Dogs ──
        {
          "@type": "MenuSection",
          "@id": `${BASE_URL}/#menu-hot-dogs`,
          name: "Hot Dogs",
          description: "Auténticos hot dogs estilo americano con los mejores ingredientes.",
          url: `${BASE_URL}/hot-dogs`,
          hasMenuItem: hotDogs.map((item) => ({
            "@type": "MenuItem",
            name: item.name,
            description: `${item.description}. Ingredientes: ${item.ingredients.join(", ")}.`,
            image: item.image.startsWith("/") ? `${BASE_URL}${item.image}` : item.image,
            suitableForDiet: ["https://schema.org/HalalDiet"],
            nutrition: { "@type": "NutritionInformation" },
          })),
        },
        // ── Elotes ──
        {
          "@type": "MenuSection",
          "@id": `${BASE_URL}/#menu-elotes`,
          name: "Elotes",
          description: "Elotes preparados al estilo tradicional mexicano.",
          url: `${BASE_URL}/elotes`,
          hasMenuItem: elotes.map((item) => ({
            "@type": "MenuItem",
            name: item.name,
            description: item.description,
            image: item.image.startsWith("/") ? `${BASE_URL}${item.image}` : item.image,
          })),
        },
        // ── Frutas Frescas ──
        {
          "@type": "MenuSection",
          "@id": `${BASE_URL}/#menu-frutas`,
          name: "Frutas Frescas",
          description: "Frutas naturales frescas preparadas con chamoy, chile y limón.",
          url: `${BASE_URL}/frutas`,
          hasMenuItem: fruits.map((item) => ({
            "@type": "MenuItem",
            name: item.name,
            description: item.description,
            image: item.image.startsWith("/") ? `${BASE_URL}${item.image}` : item.image,
          })),
        },
        // ── Aguas Frescas ──
        {
          "@type": "MenuSection",
          "@id": `${BASE_URL}/#menu-aguas`,
          name: "Aguas Frescas",
          description: "Bebidas naturales hechas con frutas frescas del día.",
          url: `${BASE_URL}/aguas-frescas`,
          hasMenuItem: aguasFrescas.map((item) => ({
            "@type": "MenuItem",
            name: item.name,
            description: item.description,
            image: item.image.startsWith("/") ? `${BASE_URL}${item.image}` : item.image,
          })),
        },
        // ── Snacks ──
        {
          "@type": "MenuSection",
          "@id": `${BASE_URL}/#menu-snacks`,
          name: "Snacks",
          description: "Los mejores antojitos y botanas para acompañar tu hot dog.",
          url: `${BASE_URL}/snacks`,
          hasMenuItem: snacks.map((item) => ({
            "@type": "MenuItem",
            name: item.name,
            description: item.description,
            image: item.image.startsWith("/") ? `${BASE_URL}${item.image}` : item.image,
          })),
        },
        // ── Sodas ──
        {
          "@type": "MenuSection",
          "@id": `${BASE_URL}/#menu-sodas`,
          name: "Sodas y Bebidas",
          description: "Bebidas frías para acompañar tu orden.",
          url: `${BASE_URL}/sodas`,
          hasMenuItem: sodas.map((item) => ({
            "@type": "MenuItem",
            name: item.name,
            description: "Bebida fría en lata o botella.",
          })),
        },
      ],
    },

    // BreadcrumbList for home
    {
      "@type": "BreadcrumbList",
      "@id": `${BASE_URL}/#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Inicio",
          item: BASE_URL,
        },
      ],
    },

    // FAQPage
    {
      "@type": "FAQPage",
      "@id": `${BASE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "¿Qué tipo de comida vende Standing Dog?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Standing Dog es un negocio de street food americano que vende hot dogs estilo americano, elotes preparados, frutas frescas en vaso, aguas frescas naturales y snacks variados.",
          },
        },
        {
          "@type": "Question",
          name: "¿Cuáles son los ingredientes de los hot dogs de Standing Dog?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Los hot dogs de Standing Dog incluyen mayonesa, mostaza, catsup, cebolla asada y jalapeño asado. El Standing Dog Especial agrega salsa especial de la casa.",
          },
        },
        {
          "@type": "Question",
          name: "¿Standing Dog tiene aguas frescas?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sí, Standing Dog ofrece 9 sabores de aguas frescas: sandía, melón, piña, mango, pepino con limón, horchata, fresa cremosa, vaso de mango y vaso de sandía.",
          },
        },
        {
          "@type": "Question",
          name: "¿Cuál es el horario de Standing Dog?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Standing Dog está abierto de lunes a viernes de 10:00 AM a 9:00 PM, y sábados y domingos de 10:00 AM a 10:00 PM.",
          },
        },
        {
          "@type": "Question",
          name: "¿Puedo hacer pedidos por WhatsApp en Standing Dog?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sí, puedes comunicarte con Standing Dog a través de WhatsApp al número +15551234567 para hacer pedidos o consultas.",
          },
        },
      ],
    },
  ],
};

// ─── Page-specific schemas ───────────────────────────────────────────────────

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function getSectionSchema(
  sectionName: string,
  sectionPath: string,
  menuItems: { name: string; description: string; image?: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "MenuSection",
    name: sectionName,
    url: `${BASE_URL}${sectionPath}`,
    hasMenuItem: menuItems.map((item) => ({
      "@type": "MenuItem",
      name: item.name,
      description: item.description,
      ...(item.image
        ? { image: item.image.startsWith("/") ? `${BASE_URL}${item.image}` : item.image }
        : {}),
    })),
  };
}
