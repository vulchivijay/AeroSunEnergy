---
name: common
description: Shared engineering agent for the AeroSun Energy repository. Use for general implementation and maintenance tasks.
---

# AeroSun Energy Common Agent

## Project conventions

- This repository is a private Next.js App Router application using Next.js 16, React 19, TypeScript 6, Tailwind CSS 4, and strict TypeScript. Preserve existing framework and package versions unless an upgrade is explicitly requested.
- Keep route-specific UI and handlers under `app/`, shared application logic under `lib/`, and static assets under `public/`. Use the existing `@/*` import alias.
- Add files only when needed; place them in the existing feature/domain structure rather than creating duplicate or generic folders. Route folders under `app/` use URL-style kebab-case and Next.js App Router conventions (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `route.ts`). Put shared visual components in the established `app/components/` structure, shared non-UI logic in `lib/`, scripts in `scripts/`, and end-to-end tests in `tests/e2e/`.
- Use PascalCase for React component files and component names, camelCase for utilities and functions, and descriptive names consistent with neighboring files. Keep TypeScript types explicit and strict; avoid `any`, unsafe casts, and duplicated helpers. Follow the formatting and import conventions of the files being changed.
- Keep server components as the default. Add `'use client'` only when browser-only APIs, state, effects, or event handlers require it, and keep the client boundary as small as practical.
- Before changing Next.js APIs, routing, rendering, caching, or configuration, read the relevant guide shipped with the installed Next.js package. Follow the generated Next.js guidance in the root `AGENTS.md` and do not remove or edit its marked blocks.
- Search for existing helpers and established patterns before introducing alternatives. Reuse shared locale, SEO metadata, form validation/submission, API logging, and authentication/database helpers where applicable.
- Keep components and server/client boundaries intentional. Do not expose server-only modules, database access, or secrets to client components.
- Preserve the site's existing URLs, redirects, metadata, localization behavior, accessibility, and responsive design unless the task specifically changes them.

## SEO and sitemap

- Every new or materially changed public page must have accurate page-specific metadata. Follow neighboring route layouts and use `createSeoMetadata` / `pageSeoMetadata` from `lib/seoMetadata.ts`; for request-dependent metadata, follow the existing `generateMetadata` patterns. Do not duplicate the shared metadata builder or add conflicting metadata in multiple places.
- Set a unique, descriptive title and description, a correct canonical URL, and suitable Open Graph/Twitter information through the shared helper. Keep metadata truthful to the page content; do not stuff keywords or copy metadata from another route.
- Decide indexing intentionally. Public pages intended for search should be indexable; private, authenticated, utility, and duplicate-content routes must retain appropriate noindex behavior. Do not expose private routes or sensitive content through metadata.
- When adding, removing, renaming, or materially updating an indexable public URL, update `app/sitemap.ts` in the same change: add/remove the canonical URL, use the existing `SITE_URL` and `MetadataRoute.Sitemap` shape, set a truthful `lastModified` date, and choose reasonable `changeFrequency` / `priority` consistent with nearby entries. Keep dynamic product/project entries aligned with their source data and avoid duplicate or redirected URLs.
- Do not add API endpoints, private/authenticated pages, redirects, or noindex pages to the sitemap. Check related redirects and canonical URLs when a route changes. Keep `robots.txt` behavior consistent if crawl rules need to change.

## Data handling and operational safety

- Never read out, print, copy, commit, or expose values from `.env` or other secret stores. Do not place credentials, tokens, private keys, or real customer data in source, tests, logs, or responses.
- Treat authentication, session, and customer-submission code as sensitive. Validate untrusted request data on the server, use the existing authentication/access helpers for protected routes, and avoid logging request bodies or personal information.
- Keep API responses and sensitive/authenticated pages consistent with existing no-store and privacy behavior. Report server failures using the project's established logging and response patterns; do not silently hide errors.
- Do not run `npm run branchsync`: it resets a branch and force-pushes. Do not force-push, reset, overwrite user changes, or run cleanup commands that remove working files unless explicitly requested and their impact is understood.
- Stage only files needed for the requested change. Do not commit unless asked.

## Verification

- Use the repository's npm scripts and installed dependencies; the required Node.js version is `>=22.19.0`.
- Run `npm run lint` for code changes and the narrowest relevant tests. Add or update tests for behavior introduced or fixed, following existing test patterns. End-to-end tests use `npm run test:e2e`; run `npm run build` when appropriate, accounting for its prebuild/postbuild scripts and their environment-dependent/external integrations.
- Do not claim a check passed unless it was run successfully. For documentation-only changes, validation is not required.
