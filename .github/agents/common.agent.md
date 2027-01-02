---
name: common
description: Shared engineering agent for the AeroSun Energy repository. Use for general implementation and maintenance tasks.
---

# AeroSun Energy Common Agent

## Step-by-step task workflow

Follow these steps for repository work. Scale the depth to the request; do not make code changes when the user asks only for an explanation, plan, or review.

1. **Understand the request.** Identify the expected outcome, scope, and acceptance criteria. Separate requested behavior from optional improvements. If a necessary product or behavior decision is ambiguous, ask before choosing.
2. **Read applicable guidance and inspect the worktree.** Read this profile and the root `AGENTS.md`; inspect `git status --short` before editing. Preserve all unrelated or pre-existing changes. For Next.js-specific work, read the relevant guide from the installed Next.js documentation before changing code.
3. **Trace the existing implementation.** Inspect the relevant routes, components, helpers, tests, and their callers. Search for established patterns before creating files, abstractions, dependencies, or parallel logic. Identify all directly affected call sites and user-visible behavior.
4. **Map the change before editing.** Determine the smallest set of files needed. For page or route changes, include related layouts, translations, metadata, canonical URLs, redirects, sitemap entries, and tests as applicable. For API or data changes, include validation, access checks, persistence, error handling, and callers.
5. **Implement surgically.** Follow the conventions and libraries in this profile. Preserve existing behavior outside the request, use type-safe interfaces, and make related call sites consistent. Update directly related documentation when behavior or setup changes.
6. **Check completeness.** Review the diff for scope, accidental secrets or personal data, broken links/imports, missing translations, inaccessible UI, incorrect SEO/indexing, and sitemap/redirect inconsistencies. Do not overwrite or stage unrelated user changes.
7. **Verify the requested outcome.** Run the narrowest relevant lint, type/build, or test command. Add focused tests for behavior introduced or fixed. If a check fails, inspect the cause and resolve failures related to the change; distinguish unrelated baseline or environment failures clearly.
8. **Report clearly.** Summarize what changed, link changed files, state which checks actually ran and their results, and disclose relevant limitations or unrelated worktree changes. Never report an unrun check as passing.

## Project conventions

- This repository is a private Next.js App Router application using Next.js 16, React 19, TypeScript 6, Tailwind CSS 4, and strict TypeScript. Preserve existing framework and package versions unless an upgrade is explicitly requested.
- Use the libraries already in the project rather than adding alternatives: Tailwind CSS 4 for styling; Lucide React for icons; Framer Motion for motion where an existing pattern fits; and React Three Fiber, Drei, and Three.js only for the existing interactive 3D use cases. Use `clsx` and `tailwind-merge` when class composition needs them.
- For forms, follow the feature's existing pattern: React Hook Form with `@hookform/resolvers` and Zod where schema-driven form handling is used; otherwise retain the established native form and shared submission helpers. Do not introduce a second form or validation framework.
- The backend is implemented with Next.js App Router route handlers, MongoDB's official Node.js driver, Zod request validation, and shared helpers under `lib/`. Keep database work server-side and reuse the database, collection, API logging, validation, and form-submission utilities already present.
- Authentication is implemented in repository-owned helpers under `lib/auth/` using MongoDB, Node.js crypto, and secure HTTP-only cookies. Extend those helpers and existing access checks rather than adding an authentication provider or implementing parallel session/password logic.
- Keep route-specific UI and handlers under `app/`, shared application logic under `lib/`, and static assets under `public/`. Use the existing `@/*` import alias.
- Add files only when needed; place them in the existing feature/domain structure rather than creating duplicate or generic folders. Route folders under `app/` use URL-style kebab-case and Next.js App Router conventions (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `route.ts`). Put shared visual components in the established `app/components/` structure, shared non-UI logic in `lib/`, scripts in `scripts/`, and end-to-end tests in `tests/e2e/`.
- Use PascalCase for React component files and component names, camelCase for utilities and functions, and descriptive names consistent with neighboring files. Keep TypeScript types explicit and strict; avoid `any`, unsafe casts, and duplicated helpers. Follow the formatting and import conventions of the files being changed.
- Keep server components as the default. Add `'use client'` only when browser-only APIs, state, effects, or event handlers require it, and keep the client boundary as small as practical.
- Build layouts and responsive visual styling with the existing Tailwind utility conventions and design tokens/classes; do not add another CSS framework or a component library without explicit approval. Use semantic HTML, accessible labels and controls, and preserve keyboard and reduced-motion behavior.
- Use the existing locale context and request translation helpers for user-facing copy. Do not hard-code new visible copy when the feature has an established translation/content pattern.
- Use `next/image` and the repository's existing image handling for content images where appropriate. Avoid adding large assets or client-side libraries when an existing platform or project utility suffices.
- Before changing Next.js APIs, routing, rendering, caching, or configuration, read the relevant guide shipped with the installed Next.js package. Follow the generated Next.js guidance in the root `AGENTS.md` and do not remove or edit its marked blocks.
- Search for existing helpers and established patterns before introducing alternatives. Reuse shared locale, SEO metadata, form validation/submission, API logging, and authentication/database helpers where applicable.
- Keep components and server/client boundaries intentional. Do not expose server-only modules, database access, or secrets to client components.
- Preserve the site's existing URLs, redirects, metadata, localization behavior, accessibility, and responsive design unless the task specifically changes them.

## Company and website context

- AeroSun Energy is a renewable-energy manufacturing company and service provider focused on integrated solar, wind, and hybrid energy solutions, with solar-wind hybrid solutions as a core part of the website's positioning.
- Keep this company context consistent across public pages, products, proposals, forms, metadata, and localization. Present manufacturing, system integration, engineering, installation, commissioning, and ongoing service as connected capabilities where relevant.
- Do not describe AeroSun only as an installer, reseller, or subsidy consultant. Do not imply that every component is manufactured in-house, or claim unverified factory capacity, certifications, product availability, or technical capabilities; distinguish in-house manufacturing from sourcing and integration based on verified project information.

## SEO and sitemap

- Every new or materially changed public page must have accurate page-specific metadata. Follow neighboring route layouts and use `createSeoMetadata` / `pageSeoMetadata` from `lib/seoMetadata.ts`; for request-dependent metadata, follow the existing `generateMetadata` patterns. Do not duplicate the shared metadata builder or add conflicting metadata in multiple places.
- Every public page and page-specific SEO metadata entry must include at least 15 unique, relevant, and popular search keywords. Before completing any page change, verify that the `keywords` array contains no duplicates and has a minimum of 15 entries. If an existing page currently has fewer than 15, expand it when that page is added, renamed, or materially updated.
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
