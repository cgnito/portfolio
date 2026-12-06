import type { Metadata } from "next";
import { PageContainer } from "@/components/page-container";
import { WritingList } from "@/components/writing-list";
import { writingPage } from "@/data/writing";
import { getPublishedArticles } from "@/lib/writing";

export const metadata: Metadata = {
  title: "Writing",
};

export default function WritingPage() {
  const entries = getPublishedArticles();

  return (
    <PageContainer>
      <article className="pb-16 sm:pb-24">
        <header className="py-16 sm:py-24">
          <p className="font-mono text-xs tracking-[0.14em] text-muted">
            {writingPage.label}
          </p>
          <h1 className="mt-4 max-w-[var(--content-width)] text-4xl sm:text-5xl">
            {writingPage.heading}
          </h1>
          <p className="mt-6 max-w-[var(--content-width)] text-base leading-relaxed text-muted sm:mt-8 sm:text-lg">
            {writingPage.introduction}
          </p>
        </header>

        {entries.length > 0 ? (
          <WritingList entries={entries} />
        ) : (
          <section
            aria-labelledby="writing-empty-heading"
            className="border-t border-border pt-8 sm:pt-10"
          >
            <h2
              id="writing-empty-heading"
              className="text-2xl sm:text-3xl"
            >
              {writingPage.emptyState.heading}
            </h2>
            <p className="mt-3 max-w-[var(--content-width)] text-muted">
              {writingPage.emptyState.description}
            </p>
          </section>
        )}
      </article>
    </PageContainer>
  );
}
