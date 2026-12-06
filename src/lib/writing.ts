import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const articlesDirectory = path.join(
  process.cwd(),
  "content",
  "writing",
  "articles",
);

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

export type WritingArticle = {
  slug: string;
  title: string;
  description: string;
  date: string;
  publishedAt: string;
  published: boolean;
  externalUrl?: string;
  content: string;
};

export type WritingArticleSummary = Pick<
  WritingArticle,
  "slug" | "title" | "description" | "date" | "publishedAt" | "externalUrl"
> & {
  href: string;
};

export function getPublishedArticles(): WritingArticleSummary[] {
  return getAllArticles()
    .filter((article) => article.published)
    .sort(
      (a, b) =>
        b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
    )
    .map((article) => ({
      slug: article.slug,
      title: article.title,
      description: article.description,
      date: article.date,
      publishedAt: article.publishedAt,
      externalUrl: article.externalUrl,
      href: `/writing/${encodeURIComponent(article.slug)}`,
    }));
}

export function getPublishedArticleBySlug(
  slug: string,
): WritingArticle | null {
  return (
    getAllArticles().find(
      (article) => article.published && article.slug === slug,
    ) ?? null
  );
}

export function getPublishedArticleSlugs(): string[] {
  return getPublishedArticles().map((article) => article.slug);
}

function getAllArticles(): WritingArticle[] {
  const files = getArticleFiles();
  const articles: WritingArticle[] = [];
  const errors: string[] = [];

  for (const fileName of files) {
    try {
      articles.push(parseArticle(fileName));
    } catch (error) {
      errors.push(error instanceof Error ? error.message : String(error));
    }
  }

  if (errors.length > 0) {
    throw new Error(
      `[writing] Fix the following article errors:\n\n${errors
        .map((error) => `- ${error}`)
        .join("\n")}`,
    );
  }

  return articles;
}

function getArticleFiles(): string[] {
  if (!fs.existsSync(articlesDirectory)) {
    throw new Error(
      `[writing] Missing article directory: ${path.relative(
        process.cwd(),
        articlesDirectory,
      )}`,
    );
  }

  return fs
    .readdirSync(articlesDirectory)
    .filter((fileName) => fileName.toLowerCase().endsWith(".md"))
    .sort();
}

function parseArticle(fileName: string): WritingArticle {
  const filePath = path.join(articlesDirectory, fileName);
  const source = fs
    .readFileSync(filePath, "utf8")
    .replace(/^\uFEFF/, "")
    .replace(/^(?:[ \t]*\r?\n)+/, "");

  let parsed: matter.GrayMatterFile<string>;

  try {
    parsed = matter(source);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`"${fileName}" has invalid frontmatter: ${message}`);
  }

  const data = parsed.data as Record<string, unknown>;
  const slug = fileName.slice(0, -3);
  const date = parseDate(data.date, fileName);

  return {
    slug,
    title: requireString(data.title, "title", fileName),
    description: requireString(data.description, "description", fileName),
    date,
    publishedAt: formatDate(date),
    published: parsePublished(data.published, fileName),
    externalUrl: parseExternalUrl(data.externalUrl, fileName),
    content: parsed.content.trim(),
  };
}

function requireString(
  value: unknown,
  field: string,
  fileName: string,
): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(
      `"${fileName}" is missing a non-empty "${field}" field in its frontmatter.`,
    );
  }

  return value.trim();
}

function parseDate(value: unknown, fileName: string): string {
  let date: string;

  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) {
      throw new Error(`"${fileName}" has an invalid "date" field.`);
    }

    date = value.toISOString().slice(0, 10);
  } else if (typeof value === "string") {
    date = value.trim();
  } else {
    throw new Error(
      `"${fileName}" is missing a "date" field in its frontmatter.`,
    );
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(
      `"${fileName}" has an invalid "date" field. Use the format YYYY-MM-DD.`,
    );
  }

  const parsedDate = new Date(`${date}T00:00:00.000Z`);

  if (
    Number.isNaN(parsedDate.getTime()) ||
    parsedDate.toISOString().slice(0, 10) !== date
  ) {
    throw new Error(`"${fileName}" has an invalid calendar date.`);
  }

  return date;
}

function parsePublished(value: unknown, fileName: string): boolean {
  if (value === undefined) {
    return false;
  }

  if (typeof value !== "boolean") {
    throw new Error(
      `"${fileName}" has an invalid "published" field. Use true or false.`,
    );
  }

  return value;
}

function parseExternalUrl(
  value: unknown,
  fileName: string,
): string | undefined {
  if (value === undefined) {
    return undefined;
  }

  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(
      `"${fileName}" has an invalid "externalUrl" field. Use a full URL or remove it.`,
    );
  }

  const externalUrl = value.trim();

  try {
    const url = new URL(externalUrl);

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      throw new Error("Unsupported protocol");
    }
  } catch {
    throw new Error(
      `"${fileName}" has an invalid "externalUrl" field. Use a full http or https URL.`,
    );
  }

  return externalUrl;
}

function formatDate(date: string): string {
  return dateFormatter.format(new Date(`${date}T00:00:00.000Z`));
}
