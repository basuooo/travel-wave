export const siteConfig = {
  name: "Travel Wave",
  description:
    "Premium travel planning for overseas visas, curated tours, flights, hotels, and domestic holidays across Egypt.",
  url: process.env.APP_URL || "http://localhost:3000",
  locale: "en",
  navigation: [
    { title: "Home", href: "/" },
    { title: "Overseas Visas", href: "/overseas-visas" },
    { title: "Domestic Tourism", href: "/domestic-tourism" },
    { title: "Flights", href: "/flights" },
    { title: "Hotels", href: "/hotels" },
    { title: "About Us", href: "/about" },
    { title: "Blog", href: "/blog" },
    { title: "Contact Us", href: "/contact" }
  ],
  visaMenu: [
    {
      title: "European Union",
      slug: "european-union",
      countries: ["France", "Germany", "Italy", "Spain", "Netherlands", "Greece"]
    },
    {
      title: "Arab Countries",
      slug: "arab-countries",
      countries: ["UAE", "Qatar", "Bahrain", "Saudi Arabia", "Kuwait"]
    },
    {
      title: "Asia",
      slug: "asia",
      countries: ["Turkey", "Thailand", "Malaysia", "Indonesia", "China"]
    },
    {
      title: "Other Countries",
      slug: "other-countries",
      countries: ["USA", "Canada", "Georgia", "Armenia"]
    }
  ],
  domesticMenu: [
    "Hurghada",
    "Sharm El Sheikh",
    "Marsa Alam",
    "Dahab",
    "North Coast",
    "Luxor & Aswan"
  ]
};
