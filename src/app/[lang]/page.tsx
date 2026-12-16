import { notFound } from "next/navigation";
import WallTeaser from "@/components/wallteaser/WallTeaser";
import Testimonials from "@/components/testimonials/Testimonials";
import { heroContent } from "@/components/hero/hero.content";
import { shellContent } from "@/components/shell/shell.content";
import Button from "@/components/ui/Button";
import Story from "@/components/story/Story";
import Work from "@/components/work/Work";
import { isLocale } from "@/content/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <>
      <main className="bg-white pb-[10svh]">
        {/* Exactly the screen under the nav, so the story starts the moment
            the hero leaves, and a small cue at the foot says there is more. */}
        <section id="hero" className="relative grid min-h-[calc(100svh-var(--nav-h))] place-items-center px-6 pb-20 pt-10">
          <div className="flex flex-col items-center text-center">
            {/* A small greeting sits high, over the name; the name is the
                one big thing, as large as the screen allows: by width on
                phones, by height on short laptops. Tight tracking, since a
                monospace already spaces its letters wide. */}
            <h1 className="text-brand-maroon">
              <span className="block font-sans text-xl font-medium text-brand-maroon/60 sm:text-3xl">{heroContent[lang].greeting}</span>
              <span className="mt-1 block font-[family-name:var(--font-display)] text-[min(22vw,30svh)] font-bold leading-[1.05] tracking-[-0.03em]">
                Álvaro
              </span>
            </h1>
            <p className="mt-4 max-w-[22ch] font-sans text-xl font-medium text-brand-maroon sm:max-w-none sm:text-2xl">
              {heroContent[lang].tagline}
            </p>
            <Button href={`/${lang}/work-with-me`} className="mt-8">
              {heroContent[lang].cta}
            </Button>
          </div>
          <span
            aria-hidden
            className="scroll-cue absolute bottom-5 left-1/2 h-10 w-0.5 -translate-x-1/2 overflow-hidden rounded-full bg-brand-maroon/20 text-brand-maroon"
          />
        </section>
        <Story lang={lang} />
        <Work lang={lang} />
        <Testimonials lang={lang} />
        <WallTeaser lang={lang} />
        <div className="flex justify-center px-6 pb-4 pt-2">
          <Button href={`/${lang}/work-with-me`}>{shellContent[lang].nav.work}</Button>
        </div>
      </main>
    </>
  );
}
