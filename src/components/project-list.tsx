import type { Project } from "@/data/projects";
import { isExternalHref, toAbsoluteHref } from "@/lib/links";

type ProjectListProps = {
  projects: Project[];
  className?: string;
};

export function ProjectList({ projects, className = "" }: ProjectListProps) {
  return (
    <ul className={`divide-y divide-border border-y border-border ${className}`}>
      {projects.map((project) => (
        <li key={project.name} className="py-7 sm:py-8">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-x-6">
            <h3 className="text-xl sm:text-2xl">{project.name}</h3>
            <p className="font-mono text-xs leading-relaxed text-muted">
              {project.meta}
            </p>
          </div>
          <p className="mt-3 max-w-[var(--content-width)] text-[0.95rem] leading-relaxed sm:text-base">
            {project.description}
          </p>
          {project.links.length > 0 ? (
            <p className="mt-4 font-mono text-xs text-muted">
              {project.links.map((link, index) => {
                const href = toAbsoluteHref(link.href);
                const external = isExternalHref(href);

                return (
                  <span key={link.label}>
                    {index > 0 ? <span aria-hidden="true"> · </span> : null}
                    {href ? (
                      <a
                        href={href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        className="underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                      >
                        {link.label}
                        {external ? (
                          <span className="sr-only"> (opens in a new tab)</span>
                        ) : null}
                      </a>
                    ) : (
                      link.label
                    )}
                  </span>
                );
              })}
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
