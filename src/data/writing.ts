export type WritingEntry = {
  title: string;
  description: string;
  publishedAt: string;
  href: string;
};

export const writingSection = {
  title: "Writing",
  description:
    "Occasional technical articles, things I've learned, and thoughts on whatever happens to interest me.",
  linkLabel: "Read my writing →",
  href: "/writing",
};

export const writingPage = {
  label: "WRITING / 02",
  heading: "Some things I've written.",
  introduction:
    "Technical explorations, lessons from building things, and occasional thoughts that have nothing to do with engineering.",
  emptyState: {
    heading: "Nothing published here yet.",
    description: "The first piece will appear when it's ready.",
  },
};

export const writingEntries: WritingEntry[] = [];
