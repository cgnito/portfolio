# Personal Website — Plan

## 1. Direction

Build a personal website that feels like a blend of:

- A digital notebook
- An understated editorial publication
- An engineer's sketchbook

The website should feel personal, artistic, minimal and thoughtful.

It should not look like a typical developer portfolio, SaaS landing page or corporate website.

**Core idea:** A little space on the internet to introduce myself, showcase things I build, and share things I write or find interesting.

## 2. Visual Identity

### Colour palette — Warm Paper

| Colour | Hex | Usage |
|---|---|---|
| Paper | `#FFF6E8` | Main background |
| Sand | `#EADCC8` | Subtle borders and dividers |
| Muted Brown | `#A58E76` | Secondary text and details |
| Ink | `#39332D` | Main typography |
| Terracotta | `#B56E4B` | Occasional accent |

Keep the palette restrained. Most of the website should use the paper and ink colours.

### Typography

Use a tasteful combination of:

- A clean sans-serif for body text and navigation.
- An expressive serif for selected headings and editorial elements.
- Monospace for small technical labels, dates and annotations.

Typography should feel natural, not decorative.

### Design Principles

- Generous whitespace.
- Minimal navigation.
- Simple layouts and alignment.
- No unnecessary cards, shadows or gradients.
- Thin, subtle dividers.
- Small handwritten annotations and occasional sketches.
- Subtle interactions rather than flashy animations.
- Responsive across desktop and mobile.

## 3. Website Structure

### Home

A simple introduction.

Include:
- Name: Ayo.
- A short personal introduction.
- What I'm interested in.
- Links to GitHub, X and LinkedIn.
- A small selection of projects.
- A link to writing.

The introduction should sound natural and personal, not like a professional bio.

### Projects

A simple editorial list of projects.

Each project should have:
- Project name.
- Short description.
- Year.
- Relevant links (GitHub, article, demo).
- Optional visual or technical illustration.

Initial projects to consider:
- Tiny Constrained Decoder (TCD).
- Semantic Search.
- Sileti.
- Other engineering experiments.

Projects should be easy to add or remove without redesigning the page.

### Writing

A simple collection of articles, technical writing and personal thoughts.

Include links to external publications such as Substack where appropriate.

### About

A slightly more personal introduction covering:
- My background.
- Things I'm interested in.
- What I'm currently learning.
- What I enjoy exploring outside engineering.

Keep it short and informal.

## 4. Artistic Details

Use these sparingly:

- Small handwritten arrows and annotations.
- Occasional engineering sketches or diagrams.
- Tiny numbered labels.
- Monospace dates and metadata.
- Interesting typography and whitespace.
- Subtle paper-like visual details.

These details should give the website personality without making it visually busy.

## 5. Technical Direction

Keep the implementation lightweight and maintainable.

- Use a modern frontend stack.
- Use reusable components.
- Keep project and writing data separate from presentation.
- Avoid unnecessary dependencies.
- Prioritize accessibility and responsive design.
- Keep animations minimal and purposeful.
- Ensure good loading performance.

The agent should first inspect the existing repository and propose an appropriate stack if one has not already been established.

## 6. Implementation Phases

Work incrementally. Do not attempt to build everything at once.

### Phase 1 — Foundation
- Set up the project.
- Establish the colour palette and typography.
- Implement the global layout.
- Build the navigation.
- Establish responsive behaviour.

### Phase 2 — Homepage
- Build the introduction section.
- Add social links.
- Add selected projects.
- Establish the overall visual identity.

### Phase 3 — Projects
- Build the projects listing.
- Create reusable project components.
- Add individual project detail pages if appropriate.

### Phase 4 — Writing and About
- Implement the writing section.
- Implement the about page.
- Keep content easy to maintain.

### Phase 5 — Polish
- Refine spacing and typography.
- Add subtle interactions.
- Introduce small artistic details.
- Check mobile layouts.
- Review accessibility and performance.

## 7. Important Constraints

- Do not overdesign.
- Do not add sections just to fill space.
- Do not invent projects, achievements or professional experience.
- Do not use generic developer portfolio templates.
- Avoid excessive animations and decorative elements.
- Do not introduce a second colour palette without a good reason.
- Prioritize visual consistency and simplicity.

## 8. Working Style

Work phase by phase.

Before implementing each phase:
1. Inspect the existing implementation.
2. Understand the intended design.
3. Make a short implementation plan.

After each phase:
1. Run relevant checks.
2. Inspect the actual result in the browser.
3. Fix visual inconsistencies.
4. Report what was completed and what remains.

Do not move to the next phase until the current one has been reviewed.

---

**Overall direction:** Warm, minimal, editorial and personal. A digital notebook for an engineer who enjoys building things, learning and exploring ideas.
