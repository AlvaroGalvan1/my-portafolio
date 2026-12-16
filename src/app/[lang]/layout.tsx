import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION } from "@/content/site";
import { BCP47, LOCALES, isLocale } from "@/content/i18n";
import Footer from "@/components/shell/Footer";
import Nav from "@/components/shell/Nav";
import "../globals.css";

// The site's face: one monospace in three weights. It took over from
// Geist (body), Geist Mono (labels) and Bungee (display): globals.css points
// those three variables at this one, so the whole site reads in one voice
// without touching every component that names them.
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
});

// The phone's browser chrome (the status bar on iOS, the address bar on
// Android) takes this colour, so the top of the screen runs straight into
// the white bar instead of a coloured strip above it.
export const viewport: Viewport = {
  themeColor: "#ffffff",
};

// Both languages, both built. Two static pages rather than one page that
// swaps its strings in the browser — see content/i18n.ts for why that
// choice was made and what it buys.
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

// A portfolio is a link people paste to each other, so the unfurled card
// is often the first thing anyone sees of it — before the site itself.
// This shipped as title "Alvaro Galvan" / description "Portfolio" with no
// image, which unfurls as a blank box reading "Portfolio".
//
// `metadataBase` is what makes the relative URLs below resolve to absolute
// ones in the rendered tags; without it Next warns and social crawlers get
// paths they can't fetch. The origin lives in content/site.ts so the custom
// domain is a one-line change.
//
// One string, three places: the browser tab, the OG card and the Twitter
// card. It used to be the same template literal written out three times,
// which is how a title gets changed in two of them and not the third.
//
// `alternates.languages` is the part a crawler needs that a human never
// sees: it tells Google the two URLs are the same page in two languages
// rather than duplicate content, and it is what puts the Spanish result in
// front of a Spanish searcher.
export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: SITE_TITLE[lang],
      // Any future route can set a bare title and still be attributed.
      template: `%s — ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION[lang],
    alternates: {
      canonical: `/${lang}`,
      languages: Object.fromEntries(
        LOCALES.map((locale) => [BCP47[locale], `/${locale}`]),
      ),
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: SITE_TITLE[lang],
      description: SITE_DESCRIPTION[lang],
      url: `/${lang}`,
      locale: BCP47[lang].replace("-", "_"),
    },
    twitter: {
      card: "summary_large_image",
      title: SITE_TITLE[lang],
      description: SITE_DESCRIPTION[lang],
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    // `data-scroll-behavior="smooth"`: globals.css asks for smooth
    // scrolling, which is right for in-page jumps and wrong for a page
    // change. Since Next 16 the router no longer switches it off on its own,
    // so tapping "Work with me" at the bottom of Home animated the whole
    // 7,000px climb back to the top. This attribute puts the instant jump back.
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      className={`${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Nav lang={lang} />
        {/* Every page crossfades into the next. Route changes are React
            transitions, so this animates with no further wiring; the bar and
            footer sit outside it and stay put. Motion is switched off for
            prefers-reduced-motion in globals.css. */}
        <ViewTransition>{children}</ViewTransition>
        <Footer lang={lang} />
        {/* Vercel Web Analytics. Imported from `@vercel/analytics/next`
            rather than `/react`: that entry is the one built for the App
            Router, and it already carries its own "use client", so it drops
            into this server component without a client boundary here.

            Collects nothing until Web Analytics is switched on in the
            Vercel dashboard (Project → Analytics → Enable). No cookies, no
            PII, so there's nothing to add to a privacy policy. */}
        <Analytics />
      </body>
    </html>
  );
}
