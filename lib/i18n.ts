import { cookies } from "next/headers";

export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

export const localeCookieName = "travel-wave-locale";

export async function getCurrentLocale(): Promise<Locale> {
  const store = await cookies();
  const locale = store.get(localeCookieName)?.value;
  return locale === "ar" ? "ar" : "en";
}

export function getDirection(locale: Locale) {
  return locale === "ar" ? "rtl" : "ltr";
}

export const uiDictionary = {
  en: {
    nav: {
      home: "Home",
      visas: "Overseas Visas",
      domestic: "Domestic Tourism",
      flights: "Flights",
      hotels: "Hotels",
      about: "About Us",
      blog: "Blog",
      contact: "Contact Us",
      visaMenu: "Visa Menu",
      startNow: "Start Now",
      visaAndTourism: "Visa and Tourism"
    },
    footer: {
      explore: "Explore",
      contact: "Contact",
      description:
        "A premium travel business focused on overseas visas, domestic tourism, flights, hotels, and personalized travel planning."
    },
    common: {
      languageShort: "AR",
      languageLabel: "العربية",
      contactUs: "Contact Us",
      startJourney: "Start Your Journey"
    }
  },
  ar: {
    nav: {
      home: "الرئيسية",
      visas: "التأشيرات الخارجية",
      domestic: "السياحة الداخلية",
      flights: "الطيران",
      hotels: "الفنادق",
      about: "من نحن",
      blog: "المدونة",
      contact: "اتصل بنا",
      visaMenu: "قائمة التأشيرات",
      startNow: "ابدأ الآن",
      visaAndTourism: "التأشيرات والسياحة"
    },
    footer: {
      explore: "استكشف",
      contact: "تواصل معنا",
      description:
        "شركة سفر متميزة متخصصة في التأشيرات الخارجية والسياحة الداخلية وحجوزات الطيران والفنادق والتخطيط الشخصي للرحلات."
    },
    common: {
      languageShort: "EN",
      languageLabel: "English",
      contactUs: "اتصل بنا",
      startJourney: "ابدأ رحلتك"
    }
  }
} satisfies Record<Locale, Record<string, any>>;
