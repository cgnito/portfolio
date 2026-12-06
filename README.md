# Abdulrahmon Adebayo — personal site

A personal site for writing, projects, and notes. Built with Next.js, React,
TypeScript, and Tailwind CSS.

## Getting started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful commands:

```bash
npm run lint
npm run build
npm start
```

## Writing

Articles live in `content/writing/articles/` as Markdown files. The filename
becomes the article slug:

```text
content/writing/articles/designing-for-the-happy-path.md
→ /writing/designing-for-the-happy-path
```

### Frontmatter

Every article needs frontmatter at the top of the file:

```md
---
title: Designing for the happy path
description: A short summary that appears in the writing list and page metadata.
date: 2026-12-05
published: true
externalUrl: https://example.com/original-article
---

Your article starts here.
```

Fields:

- `title` — required, non-empty string.
- `description` — required, non-empty string. Used in the writing list and
  metadata.
- `date` — required calendar date in `YYYY-MM-DD` format. Articles are sorted
  newest first.
- `published` — optional boolean, defaults to `false`. Only `true` articles are
  listed, generated, and accessible.
- `externalUrl` — optional full `http` or `https` URL. Use this when the piece
  was originally published elsewhere. The site still renders the local Markdown
  copy and shows a subtle link to the original.

Article files are validated during the build. Invalid frontmatter, a missing
field, or an invalid date will stop the build with an error that names the file.

### Images

Put article images in `content/writing/images/` and reference them from
Markdown with an absolute path:

```md
![A useful description](/content/writing/images/example-image.jpg)
```

Nested folders are supported:

```md
![A useful description](/content/writing/images/posts/example-image.jpg)
```

Supported formats: AVIF, GIF, JPEG, PNG, SVG, and WebP.

### Publishing

1. Create a Markdown file in `content/writing/articles/`.
2. Add the required frontmatter.
3. Set `published: true` when the article is ready.
4. Add any images under `content/writing/images/`.
5. Run `npm run build` to validate the article and generate the static pages.

Unpublished articles remain in the repository but are not listed or reachable
from the site.
