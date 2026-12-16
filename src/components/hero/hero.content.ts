import type { Locale } from "@/content/i18n";

// The Home hero's copy, en + es: a small greeting above the name, the name
// itself (written in the page, the same in both languages), one line on
// what I do, and the button.
export const heroContent: Record<Locale, { greeting: string; tagline: string; cta: string }> = {
  en: { greeting: "Hola, soy", tagline: "and I build software for climate.", cta: "Let's build together" },
  es: { greeting: "Hola, soy", tagline: "y construyo software para el clima.", cta: "Construyamos juntos" },
};
