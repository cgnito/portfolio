import type { Metadata } from "next";
import { PageContainer } from "@/components/page-container";
import { ProjectList } from "@/components/project-list";
import { projectsPage, selectedProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return (
    <PageContainer>
      <article className="pb-16 sm:pb-24">
        <header className="py-16 sm:py-24">
          <p className="font-mono text-xs tracking-[0.14em] text-muted">
            {projectsPage.label}
          </p>
          <h1 className="mt-4 max-w-[var(--content-width)] text-4xl sm:text-5xl">
            {projectsPage.heading}
          </h1>
          <p className="mt-6 max-w-[var(--content-width)] text-base leading-relaxed text-muted sm:mt-8 sm:text-lg">
            {projectsPage.introduction}
          </p>
        </header>
        <ProjectList
          projects={selectedProjects}
          showUnlinkedLabels={false}
        />
      </article>
    </PageContainer>
  );
}
