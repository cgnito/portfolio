import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import { PageContainer } from "@/components/page-container";
import { isExternalHref, toAbsoluteHref } from "@/lib/links";
import {
  getPublishedArticleBySlug,
  getPublishedArticleSlugs,
} from "@/lib/writing";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

const backLinkClassName =
  "font-mono text-xs text-muted underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-accent";

const EMPTY_ARTICLE_SLUG = "__placeholder__";

export const ensureStatic = "navigation";
export const instant = false;

export function generateStaticParams() {
  const slugs = getPublishedArticleSlugs();

  return (slugs.length > 0 ? slugs : [EMPTY_ARTICLE_SLUG]).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getPublishedArticleBySlug(slug);

  if (slug === EMPTY_ARTICLE_SLUG || !article) {
    notFound();
  }

  return {
    title: article.title,
    description: article.description,
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getPublishedArticleBySlug(slug);

  if (slug === EMPTY_ARTICLE_SLUG || !article) {
    notFound();
  }

  const externalHost = article.externalUrl
    ? new URL(article.externalUrl).hostname.replace(/^www\./, "")
    : null;

  return (
    <PageContainer>
      <article className="pb-16 sm:pb-24">
        <header className="py-16 sm:py-24">
          <Link href="/writing" className={backLinkClassName}>
            ← Back to writing
          </Link>
          <p className="mt-8 font-mono text-xs tracking-[0.14em] text-muted">
            {article.publishedAt}
          </p>
          <h1 className="mt-4 max-w-[var(--content-width)] text-4xl sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-6 max-w-[var(--content-width)] text-base leading-relaxed text-muted sm:mt-8 sm:text-lg">
            {article.description}
          </p>
          {article.externalUrl && externalHost ? (
            <p className="mt-4 text-sm">
              <a
                href={article.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-accent"
              >
                Read this piece on {externalHost} ↗
              </a>
            </p>
          ) : null}
        </header>

        <div className="article-content max-w-[var(--content-width)]">
          <Markdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeHighlight]}
            components={{
              a({ href: hrefProp, children, ...props }) {
                const href = toAbsoluteHref(hrefProp);
                const external = isExternalHref(href);

                return (
                  <a
                    {...props}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                  >
                    {children}
                    {external ? (
                      <span className="sr-only"> (opens in a new tab)</span>
                    ) : null}
                  </a>
                );
              },
            }}
          >
            {article.content}
          </Markdown>
        </div>

        <div className="mt-12 border-t border-border pt-8 sm:mt-16 sm:pt-10">
          <Link href="/writing" className={backLinkClassName}>
            ← Back to writing
          </Link>
        </div>
      </article>
    </PageContainer>
  );
}
