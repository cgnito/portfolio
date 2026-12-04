# Website Content

## Identity

**Name:** Ayo

**Short description:** Electronics and Computer Engineering student. Interested in systems, backend engineering, and understanding how things work.

**Website tone:** Personal, conversational, understated, curious.

Avoid corporate language, exaggerated claims, buzzwords and generic developer portfolio phrases.

---

# 1. Home

## Introduction

### Hello, I'm Ayo.

I'm an Electronics and Computer Engineering student interested in understanding how things work and building things from scratch.

I spend a lot of time exploring systems, backend engineering, and ideas that catch my attention. I enjoy getting beneath the abstractions, experimenting with things, and occasionally going down interesting rabbit holes.

This is where I keep some of the things I build, write, and explore.

**Links:**
- GitHub
- X
- LinkedIn
- Email

## Selected Projects

A few things I've been working on.

### Tiny Constrained Decoder
A from-scratch implementation of token-level constrained generation for language models. Exploring how finite automata, incremental parsing and token masking can control language model output.

2025–2026 · Python

Links: GitHub · Article

### Ṣilẹti
A multi-tenant school financial platform built around tuition collection, payment reconciliation and a WhatsApp-based assistant for parents.

Hackathon project · Python · FastAPI

Links: GitHub

### HTTP Server from Scratch
A small HTTP/1.1 server built using raw Python sockets. A project to understand TCP, HTTP parsing, request handling and the abstractions behind web frameworks.

2026 · Python

Links: GitHub

### Tweet Semantic Search
A semantic search engine for Twitter archives using vector embeddings and Pinecone. Search through tweets by meaning rather than exact keywords.

Python · FastAPI · Next.js · Pinecone

Links: GitHub

**View all projects →**

## Currently Exploring

A few things occupying my curiosity lately.

- Systems programming and how computers work underneath.
- Backend engineering and the design of reliable systems.
- AI infrastructure and constrained generation.
- Computer architecture and building things from first principles.

## Writing

Occasional technical articles, things I've learned, and thoughts on whatever happens to interest me.

**Read my writing →**

---

# 2. Projects

## Heading

Things I've built, experimented with, or spent time understanding.

Most of these started with a question I wanted to answer or something I wanted to understand better.

## Project 01 — Tiny Constrained Decoder (TCD)

**Python · Language Models · Constrained Generation · 2026**

A small, from-scratch implementation of token-level constrained generation for language models.

Language models generate one token at a time. But what if we could prevent the model from choosing tokens that would produce invalid output in the first place?

That's what I explored with TCD.

The project implements regex and a subset of JSON Schema constraints. It uses finite automata and incremental JSON parsing to determine which tokens are valid at each generation step, masking invalid choices before sampling.

I built it to understand how constrained generation works beneath libraries like Outlines, rather than treating it as a black box.

**What I explored:**
- Thompson NFA construction and DFA conversion.
- Incremental JSON parsing.
- Tokenizer integration and vocabulary indexing.
- Logit masking during autoregressive generation.
- Benchmarking constrained generation against prompting and retry-based approaches.

**A note on the results:**

The benchmark is exploratory. In the published experiment, constrained decoding achieved 19/25 strictly valid outputs, compared with 7/25 for normal prompting and 10/25 for retry-based generation. The constrained approach was slower, and all six unsuccessful generations were truncated at the token limit.

TCD is an experimental learning and research project, not a production inference backend.

**Links:** GitHub · Technical article · Benchmark documentation

---

## Project 02 — Ṣilẹti

**FastAPI · PostgreSQL · Nomba · WhatsApp · 2025–2026**

A school financial platform designed to make tuition collection and payment management less painful for schools and parents.

School administrators often deal with manual fee tracking, fragmented payment records and the challenge of keeping parents informed.

Ṣilẹti brings these workflows into one place.

Schools can onboard, manage classes and students, create fee templates, generate invoices and reconcile payments. Parents can interact with a WhatsApp assistant to retrieve outstanding balances and receive secure checkout links.

I worked on the backend and payment infrastructure, integrating Nomba for checkout creation, bank verification, transaction lookup and webhook-based reconciliation.

**Things I worked on:**
- Multi-tenant backend architecture.
- Role-based access control.
- Invoice generation and payment tracking.
- Nomba checkout and transaction verification.
- Signed webhook verification using HMAC-SHA256.
- WhatsApp assistant integration.

This was built for the Nomba Hackathon. Some capabilities, including automated settlement transfers and outbound WhatsApp notifications, remain future work.

**Links:** GitHub

---

## Project 03 — HTTP Server from Scratch

**Python · TCP · HTTP/1.1 · 2026**

A basic HTTP/1.1 server built using raw Python sockets. No web frameworks or external dependencies.

I wanted to understand what happens underneath the abstractions I use when building backend applications.

So I started with sockets and worked my way up: accepting connections, reading byte streams, parsing HTTP requests, constructing responses and implementing basic routing.

The project covers:
- TCP socket communication.
- HTTP request parsing and message framing.
- Headers, request methods and request bodies.
- HTTP response construction.
- Basic routing and connection handling.

It's intentionally small and has known limitations. It currently handles one connection per run and doesn't support persistent connections, TLS or chunked transfer encoding.

The goal is understanding, not reinventing a production web server.

**Links:** GitHub

---

## Project 04 — Tweet Semantic Search

**Python · FastAPI · Next.js · Pinecone · 2025**

A semantic search engine for Twitter archives.

I wanted to make searching through tweets more useful than matching exact words.

The system uses vector embeddings to represent tweets and search queries in a shared 384-dimensional space. This allows it to retrieve tweets based on meaning, even when the exact words in the query aren't present.

The backend uses FastAPI and Pinecone's integrated embedding pipeline with `llama-text-embed-v2`. The frontend is built with Next.js.

**Things I explored:**
- Semantic search and dense vector representations.
- Pinecone vector databases.
- Integrated embedding inference.
- Memory-efficient JSON streaming for large archives.
- Asymmetric retrieval and cosine similarity.

The project uses a locally supplied Twitter archive, keeping personal archive data out of the public repository.

**Links:** GitHub

---

# 3. Writing

## Heading

Some things I've written.

Technical explorations, lessons from building things, and occasional thoughts that have nothing to do with engineering.

This section should be easy to update as I publish new things.

For each entry, display:
- Title.
- Short description.
- Publication date.
- Link to the original article.

Do not invent articles or publication dates. Only display entries that have actually been published.

---

# 4. About

## Heading

A little about me.

I'm Ayo, an Electronics and Computer Engineering student at Lagos State University.

I like understanding how things work. Not just learning how to use a tool or library, but understanding the ideas and mechanisms underneath it.

That curiosity has taken me through backend engineering, systems programming, computer architecture and more recently, AI infrastructure.

A lot of my learning happens through building. I'll come across something interesting, spend time understanding it, and eventually try to implement a small version myself.

Outside engineering, I enjoy writing, exploring creative ideas, and finding interesting things to learn about.

I'm still figuring things out, and I think that's part of the fun.

## Things I enjoy exploring

**Systems & Engineering**

Understanding computers, networks, programming languages and the systems that make software work.

**Building**

Turning interesting questions into small experiments and projects. I particularly enjoy building things from scratch to understand their internals.

**Writing & Ideas**

Writing about things I've learned, documenting experiments and occasionally putting random thoughts into words.

**Creative Exploration**

Exploring design, art, visual storytelling and other interests outside the usual engineering rabbit holes.

## Currently

Learning, building, experimenting and trying to understand a little more about how things work.

---

# 5. Footer

A small footer across the website.

**Text:**

Made with curiosity.

© 2026 Ayo

Links: GitHub · X · LinkedIn · Email

---

# 6. Content and Presentation Notes

- Keep the introduction short and conversational.
- Do not display every project description in full on the homepage.
- The Projects page can contain the longer descriptions.
- Each project should have a clear GitHub link.
- Add article links only when the article is published.
- Do not invent project screenshots, statistics or achievements.
- Use small dates and technology labels as secondary information.
- Avoid excessive technology badges.
- Keep project descriptions readable, not like README files.
- Individual project pages can be considered later; they are not required for the initial release.
- Make the content easy to edit through a centralized data structure rather than hardcoding it into individual components.
