import Link from "next/link";
import type { WritingArticleSummary } from "@/lib/writing";

type WritingListProps = {
  entries: WritingArticleSummary[];
  className?: string;
};

export function WritingList({ entries, className = "" }: WritingListProps) {
  return (
    <ul className={`divide-y divide-border border-y border-border ${className}`}>
      {entries.map((entry) => (
        <li key={entry.href} className="py-7 sm:py-8">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-x-6">
            <h2 className="text-xl sm:text-2xl">{entry.title}</h2>
            <p className="font-mono text-xs leading-relaxed text-muted">
              {entry.publishedAt}
            </p>
          </div>
          <p className="mt-3 max-w-[var(--content-width)] text-[0.95rem] leading-relaxed sm:text-base">
            {entry.description}
          </p>
          <Link
            href={entry.href}
            className="mt-4 inline-block font-mono text-xs text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-foreground hover:decoration-border"
          >
            Read article →
          </Link>
        </li>
      ))}
    </ul>
  );
}
