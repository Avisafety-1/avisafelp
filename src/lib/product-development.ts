import type { Locale } from "@/lib/locales";
import { AVIPILOT_CONTENT } from "@/content/avipilot";
import { AVIDOCK_CONTENT } from "@/content/avidock";

export const DEVELOPMENT_STATUS: Record<Locale, string> = {
  no: "Under utvikling",
  en: "Under development",
  nl: "In ontwikkeling",
  de: "In Entwicklung",
  da: "Under udvikling",
  sv: "Under utveckling",
  fi: "Kehitteillä",
  pl: "W trakcie rozwoju",
};

export function productDevelopmentHead(product: "AviPilot" | "AviDock", lang: Locale) {
  const description = product === "AviPilot" ? AVIPILOT_CONTENT[lang].intro : AVIDOCK_CONTENT[lang].intro;
  return {
    meta: [
      { title: `${product} | AviSafe` },
      { name: "description", content: description },
      { property: "og:title", content: `${product} | AviSafe` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, follow" },
    ],
  };
}