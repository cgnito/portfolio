import type { Metadata } from "next";
import { PageContainer } from "@/components/page-container";
import { aboutPage } from "@/data/about";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <PageContainer>
      <article className="pb-16 sm:pb-24">
        <div className="max-w-[var(--content-width)]">
          <header className="py-16 sm:py-24">
            <p className="font-mono text-xs tracking-[0.14em] text-muted">
              {aboutPage.label}
            </p>
            <h1 className="mt-4 text-4xl sm:text-5xl">{aboutPage.heading}</h1>
            <div className="mt-6 space-y-5 text-base leading-relaxed sm:mt-8 sm:text-lg">
              {aboutPage.introduction.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </header>

          {aboutPage.sections.map((section, index) => (
            <section
              key={section.id}
              aria-labelledby={`${section.id}-heading`}
              className={`border-t border-border pt-8 sm:pt-10 ${
                index > 0 ? "mt-12 sm:mt-16" : ""
              }`}
            >
              <h2
                id={`${section.id}-heading`}
                className="text-2xl sm:text-3xl"
              >
                {section.heading}
              </h2>
              <div className="mt-5 space-y-5 text-base leading-relaxed sm:mt-6 sm:text-lg">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}

          <p className="mt-12 border-t border-border pt-8 font-serif text-2xl leading-snug sm:mt-16 sm:pt-10 sm:text-3xl">
            {aboutPage.closing}
          </p>
        </div>
      </article>
    </PageContainer>
  );
}
