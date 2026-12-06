import Image from "next/image";
import { LiveAge } from "@/components/live-age";
import { PageContainer } from "@/components/page-container";
import { HomeSocialLinks } from "@/components/home-social-links";
import { homePortrait, introduction } from "@/data/home";

export default function Home() {
  return (
    <PageContainer>
      <article>
        <section
          aria-labelledby="introduction-heading"
          className="py-16 sm:py-24"
        >
          <div className="grid gap-10 lg:grid-cols-[20rem_minmax(0,1fr)] lg:items-start lg:gap-12">
            <figure className="w-full max-w-[20rem] sm:max-w-[24rem] lg:max-w-none">
              <Image
                src={homePortrait.src}
                alt={homePortrait.alt}
                width={homePortrait.width}
                height={homePortrait.height}
                preload
                sizes="(min-width: 1024px) 320px, (min-width: 640px) 384px, 320px"
                className="h-auto w-full"
              />
              <figcaption className="mt-4 sm:mt-5">
                <p className="font-serif text-lg leading-tight text-foreground/80 sm:text-xl">
                  {homePortrait.caption}
                </p>
                <p className="mt-3 font-serif text-sm italic leading-snug text-muted sm:text-base">
                  {homePortrait.ageIntro}
                </p>
                <LiveAge className="mt-1 font-mono text-sm leading-relaxed tracking-[0.01em] text-foreground/85 sm:text-base" />
              </figcaption>
            </figure>

            <div className="max-w-[var(--content-width)]">
              <h1
                id="introduction-heading"
                className="text-4xl sm:text-5xl lg:text-6xl"
              >
                {introduction.heading}
              </h1>
              <div className="mt-6 space-y-5 text-base leading-relaxed sm:mt-8 sm:text-lg">
                {introduction.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <HomeSocialLinks className="mt-8" />
            </div>
          </div>
        </section>
      </article>
    </PageContainer>
  );
}
