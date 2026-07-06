// ─── Configuración central del negocio ────────────────────────────────────────
// Actualiza estos valores con los datos reales del cliente

export const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL ?? "https://www.standingdogatx.com";

export const BUSINESS = {
  name: "Standing Dog",
  legalName: "Standing Dog Street Food",
  tagline: "El auténtico street food americano",
  description:
    "Standing Dog es tu destino de comida callejera americana en la ciudad. Preparamos hot dogs estilo americano, elotes con sazón especial, aguas frescas naturales, frutas frescas y snacks con ingredientes frescos todos los días.",
  shortDescription:
    "Hot Dogs, Elotes, Frutas Frescas y Aguas Frescas preparados con ingredientes frescos.",
  phone: "+15551234567",
  phoneFormatted: "(555) 123-4567",
  email: "hola@standingdog.com",
  address: {
    streetAddress: "Calle Principal #123",
    addressLocality: "Tu Ciudad",
    addressRegion: "Estado",
    addressCountry: "MX",
    postalCode: "00000",
  },
  geo: {
    latitude: "0.000000",
    longitude: "0.000000",
  },
  openingHours: [
    "Mo-Fr 10:00-21:00",
    "Sa-Su 10:00-22:00",
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "10:00",
      closes: "22:00",
    },
  ],
  priceRange: "$",
  currenciesAccepted: "MXN",
  paymentAccepted: "Cash, Credit Card",
  servesCuisine: [
    "American Street Food",
    "Hot Dogs",
    "Elotes",
    "Mexican Street Food",
    "Aguas Frescas",
  ],
  social: {
    instagram: "https://www.instagram.com/standingdog",
    facebook: "https://www.facebook.com/standingdog",
    twitter: "https://twitter.com/standingdog",
    whatsapp: "https://wa.me/15551234567",
  },
  colors: {
    primary: "#ff6200",
    background: "#080808",
  },
  keywords: [
    "Standing Dog",
    "hot dogs americanos",
    "street food",
    "comida callejera",
    "elotes preparados",
    "elotes en vaso",
    "aguas frescas",
    "frutas frescas",
    "snacks mexicanos",
    "fast food premium",
    "hot dog con jalapeño",
    "corn in a cup",
    "agua de sandía",
    "agua de mango",
    "agua de horchata",
    "comida rápida",
    "restaurante familiar",
    "hot dogs estilo americano",
  ],
} as const;

export const PAGES = {
  home: { path: "/", title: "Inicio" },
  hotDogs: { path: "/hot-dogs", title: "Hot Dogs" },
  elotes: { path: "/elotes", title: "Elotes" },
  frutas: { path: "/frutas", title: "Frutas Frescas" },
  aguasFrescas: { path: "/aguas-frescas", title: "Aguas Frescas" },
  snacks: { path: "/snacks", title: "Snacks" },
  sodas: { path: "/sodas", title: "Sodas" },
} as const;
