import Link from "next/link";
import { PageContainer } from "@/components/page-container";
import { ProjectList } from "@/components/project-list";
import { SocialLinks } from "@/components/social-links";
import { exploringSection } from "@/data/exploring";
import { introduction } from "@/data/home";
import { projectsSection, selectedProjects } from "@/data/projects";
import { writingSection } from "@/data/writing";

export default function Home() {
  return (
    <PageContainer>
      <article className="pb-16 sm:pb-24">
        <section
          aria-labelledby="introduction-heading"
          className="py-16 sm:py-24"
        >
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
            <SocialLinks className="mt-8" />
          </div>
        </section>

        <section
          aria-labelledby="projects-heading"
          className="border-t border-border py-[var(--section-space)]"
        >
          <div className="max-w-[var(--content-width)]">
            <h2 id="projects-heading" className="text-3xl sm:text-4xl">
              {projectsSection.title}
            </h2>
            <p className="mt-3 text-muted">{projectsSection.intro}</p>
          </div>
          <ProjectList
            projects={selectedProjects}
            className="mt-8 sm:mt-10"
          />
          <Link
            href={projectsSection.href}
            className="mt-8 inline-block font-mono text-sm text-accent underline decoration-accent/40 transition-colors hover:text-foreground hover:decoration-border"
          >
            {projectsSection.linkLabel}
          </Link>
        </section>

        <section
          aria-labelledby="exploring-heading"
          className="border-t border-border py-[var(--section-space)]"
        >
          <div className="max-w-[var(--content-width)]">
            <h2 id="exploring-heading" className="text-3xl sm:text-4xl">
              {exploringSection.title}
            </h2>
            <p className="mt-3 text-muted">{exploringSection.intro}</p>
          </div>
          <ul className="mt-8 max-w-[var(--content-width)] divide-y divide-border border-y border-border">
            {exploringSection.items.map((item, index) => (
              <li
                key={item}
                className="grid grid-cols-[2.5rem_1fr] gap-4 py-4 sm:py-5"
              >
                <span className="font-mono text-xs text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-base sm:text-lg">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="writing-heading"
          className="border-t border-border py-[var(--section-space)]"
        >
          <div className="max-w-[var(--content-width)]">
            <h2 id="writing-heading" className="text-3xl sm:text-4xl">
              {writingSection.title}
            </h2>
            <p className="mt-3 leading-relaxed">{writingSection.description}</p>
            <Link
              href={writingSection.href}
              className="mt-8 inline-block font-mono text-sm text-accent underline decoration-accent/40 transition-colors hover:text-foreground hover:decoration-border"
            >
              {writingSection.linkLabel}
            </Link>
          </div>
        </section>
      </article>
    </PageContainer>
  );
}
