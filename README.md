# Ayo — personal website

Personal website for Ayo (Abdulrahmon Adebayo): a small space for projects,
writing, and a little about me. Content is static and lives in the repository,
so new writing can be added without touching page components.

## Stack

- Next.js 16 (App Router, Cache Components)
- React 19 and TypeScript
- Tailwind CSS 4
- `next/font` with DM Sans, Instrument Serif, and IBM Plex Mono
- Markdown articles with `gray-matter`, `react-markdown`, `remark-gfm`, and
  `rehype-highlight`

## Pages

- `/` — introduction, childhood photo, live age counter, social links
- `/projects` — selected projects and links
- `/writing` — published articles
- `/about` — a little more about me

Site copy and project data live in `src/data/`. Writing content lives under
`content/writing/`.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful commands:

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

## Adding writing

1. Create a Markdown file in `content/writing/articles/`. The filename becomes
   the URL slug:

   ```text
   content/writing/articles/designing-for-the-happy-path.md
   → /writing/designing-for-the-happy-path
   ```

2. Add frontmatter at the top of the file:

   ```md
   ---
   title: Designing for the happy path
   description: A short summary for the writing list and page metadata.
   date: 2026-12-05
   published: true
   externalUrl: https://example.com/original-article
   ---

   Your article starts here.
   ```

   Fields:

   - `title` — required, non-empty string.
   - `description` — required, non-empty string.
   - `date` — required calendar date in `YYYY-MM-DD` format. Articles are sorted
     newest first.
   - `published` — optional boolean, defaults to `false`. Only `true` articles
     are listed, generated, and publicly accessible.
   - `externalUrl` — optional full `http` or `https` URL for a piece originally
     published elsewhere.

3. Put article images in `content/writing/images/` and reference them with an
   absolute path:

   ```md
   ![A useful description](/content/writing/images/example-image.jpg)
   ```

   Nested folders are supported, and AVIF, GIF, JPEG, PNG, SVG, and WebP are
   accepted.

4. Set `published: true` when the article is ready, then run:

   ```bash
   npm run build
   ```

   The build validates frontmatter, dates, and generated routes. Invalid
   content fails with an error naming the file.

Unpublished articles can stay in the repository; they are not listed or
reachable from the site.
