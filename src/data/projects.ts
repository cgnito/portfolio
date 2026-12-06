export type ProjectLink = {
  label: string;
  href?: string;
  newTab?: boolean;
};

export type Project = {
  name: string;
  description: string;
  meta: string;
  links: ProjectLink[];
};

export const projectsSection = {
  title: "Selected Projects",
  intro: "A few things I've been working on.",
  linkLabel: "View all projects →",
  href: "/projects",
};

export const projectsPage = {
  label: "PROJECTS / 01",
  heading: "Things I've built, experimented with, or spent time understanding.",
  introduction:
    "Most of these started with a question I wanted to answer or something I wanted to understand better.",
  moreProjects: {
    href: "https://github.com/cgnito",
    topLabel: "Looking for more? Find more projects on GitHub.",
    bottomLabel: "More projects on GitHub →",
  },
};

export const selectedProjects: Project[] = [
  {
    name: "Tiny Constrained Decoder",
    description:
      "A from-scratch implementation of token-level constrained generation for language models. Exploring how finite automata, incremental parsing and token masking can control language model output.",
    meta: "2025–2026 · Python",
    links: [
      { label: "GitHub", href: "https://github.com/cgnito/tcd" },
      { label: "Article" },
      {
        label: "Read the announcement on X",
        href: "https://x.com/ayoseed/status/2126332034671071432",
        newTab: true,
      },
    ],
  },
  {
    name: "Ṣilẹti",
    description:
      "A multi-tenant school financial platform built around tuition collection, payment reconciliation and a WhatsApp-based assistant for parents.",
    meta: "Hackathon project · Python · FastAPI",
    links: [{ label: "GitHub", href: "https://github.com/cgnito/sileti" }],
  },
  {
    name: "HTTP Server from Scratch",
    description:
      "A small HTTP/1.1 server built using raw Python sockets. A project to understand TCP, HTTP parsing, request handling and the abstractions behind web frameworks.",
    meta: "2026 · Python",
    links: [{ label: "GitHub", href: "https://github.com/cgnito/server" }],
  },
  {
    name: "Tweet Semantic Search",
    description:
      "A semantic search engine for Twitter archives using vector embeddings and Pinecone. Search through tweets by meaning rather than exact keywords.",
    meta: "Python · FastAPI · Next.js · Pinecone",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/cgnito/semantic-search-engine",
      },
    ],
  },
];
