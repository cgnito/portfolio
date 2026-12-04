import type { Project } from "@/data/projects";

type ProjectListProps = {
  projects: Project[];
  className?: string;
  showUnlinkedLabels?: boolean;
};

export function ProjectList({
  projects,
  className = "",
  showUnlinkedLabels = true,
}: ProjectListProps) {
  return (
    <ul className={`divide-y divide-border border-y border-border ${className}`}>
      {projects.map((project) => {
        const links = showUnlinkedLabels
          ? project.links
          : project.links.filter((link) => link.href);

        return (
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
            {links.length > 0 ? (
              <p className="mt-4 font-mono text-xs text-muted">
                {links.map((link, index) => (
                  <span key={link.label}>
                    {index > 0 ? <span aria-hidden="true"> · </span> : null}
                    {link.href ? (
                      <a
                        href={link.href}
                        target={link.newTab ? "_blank" : undefined}
                        rel={link.newTab ? "noopener noreferrer" : undefined}
                        className="underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                      >
                        {link.label}
                      </a>
                    ) : (
                      link.label
                    )}
                  </span>
                ))}
              </p>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
