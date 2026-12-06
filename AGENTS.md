# Project Engineering Rules (`AGENTS.md`)

Rules and architectural priorities for building and maintaining **Mohamed Abdelrahman Mohamed's Portfolio** in **ResuxJS**.

## 1. Use Built-In Framework Modules First

- Always prefer built-in Resux modules and primitives (`resuxjs/i18n`, `resuxjs/fonts`, `resuxjs/icons`, `resux:security`, `resux:performance`, `<ResuxLink>`, `<ResuxImg>`, `<ClientEnhance>`, `useI18n()`, `useLocalePath()`, `useSwitchLocalePath()`, `useHead()`, `useRuntimeConfig()`) instead of hand-rolling custom equivalents or pulling heavy external libraries.
- Use `resuxjs/i18n` (`strategy: "prefix_except_default"`, `seo: { hreflang: true }`, locales `en` LTR and `ar` RTL, message dictionaries in `locales/en.json` and `locales/ar.json`) for localized URL routing, `<ResuxLink>` helpers, `<link rel="canonical">`, `hreflang` alternates, and direction handling rather than custom `useGlobalState` locale stores or query-string hacks. (In `resuxjs@1.4.9`, `createRuntimeI18nHead` always emits `canonical` and `mergeHead` does not dedupe `<link>` tags, so never duplicate `canonical` or `hreflang` links inside page `useHead()`.)
- Use `resuxjs/fonts` with `provider: "local"` (`<style data-rx-style="resux-custom-font-faces">`) and self-hosted `.woff2` files in `public/fonts/` for zero-CLS `fontaine` fallback metrics (`"<Family> fallback: Arial"` / `"Georgia"`) without external Google Fonts network calls.
- Enable `resuxjs/icons` in `resux.config.ts` (`mode: "svg"`, `ssr: true`, `customCollectionsDir: "assets/icons"`). Where reactive/client-patched Resux blocks (`v-if` / `v-for` in `SiteHeader.vue` or `SkillsExplorer.vue`) require client DOM updates that Resux's client `renderNode` does not yet patch for `<ResuxIcon>`, keep a minimal single-`<path>` inline SVG component (`components/UiIcon.vue`) with zero nested control-flow wrappers inside `<svg>`.
- **Use `<ResuxImg>` for UI images:** Render all UI images (portraits, brand logos, cards) with Resux's built-in `<ResuxImg>` component instead of raw `<img>` tags (static absolute URLs remain only in `<head>` OG/Twitter/JSON-LD metadata). Configure `runtimeConfig.public.image` (`format: "webp"`, `quality`, `cache`, `densities`), pass explicit `width`/`height` and responsive `widths`/`sizes` for zero CLS, reserve `:priority="true" preload` (`loading="eager"`, `fetchpriority="high"`) strictly for the primary LCP image without duplicating manual `<link rel="preload" as="image">` entries in `useHead`, and prepare square subject-centered source crops for avatars/logos since Resux's `sharp` transform resizes with `fit` without focal `position` overrides. Keep the site brand logo and raster favicons (`/favicon.ico`, PNG icons, Apple Touch Icon) derived from Mohamed's portrait photo rather than letter monograms or generic icons.

## 2. Performance & Resumability First Priority

- Treat **Resumability** (Resux Resume-First execution) and **Core Web Vitals** (`Performance`, `Accessibility`, `Best Practices`, `SEO` 90+) as the highest architectural priority.
- Keep pages HTML-first on SSR: never gate initial visibility behind JavaScript (`opacity: 0` blockers) or hydrate static content with Vue islands unless complex stateful client-only widgets strictly require it.
- Isolate non-critical progressive behaviors (scroll progress tracking, Back-to-Top activation, scroll-reveal polish, drawer navigation sync) inside deferred `<ClientEnhance name="page-scroller" trigger="page-load">` enhancement modules (`enhancements/page-scroller.client.ts`) with proper disposers rather than eager global boot scripts where avoidable.
- Respect Resux compiler constraints so resumable scopes remain clean and error-free:
  - Only call injected setup APIs (`useRoute`, `useI18n`, `useGlobalState`, `useHead`, `useRuntimeConfig`, `computed`) directly inside `.vue` `<script setup>` — keep `composables/*.ts` and `shared/*.ts` pure.
  - Keep dynamic `htmlAttrs`, per-route `title`, `description`, `robots`, OG/Twitter meta, and JSON-LD inside per-page `useHead(...)`, never hardcoded in `resux.config.ts` `app.head` (which merges last-owner-wins).
  - Inside `enhancements/*.client.ts` (bundled from `.resux/vite-client/plugins/`), use `~/` or `@/` aliases rather than `../` relative paths, import only lightweight pure helpers (such as `~/shared/route-utils`) so heavy dictionaries (`data/profile.ts`) are not pulled on `page-load`, and store navigation URL tracking at module scope so disposers/remounts across `<ResuxLink>` transitions still detect route changes cleanly.
  - Inside `server/middleware/*.ts`, read `event.query` / `event.node.req.url` directly (since `resuxjs` passes `pathname` without query string into `event.path` for `h3`'s `getQuery`) and return standard Web `Response` redirects (`new Response(null, { status: 301, headers: { location } })`).
  - Unwrap `useGlobalState` refs via `computed(() => state.value)` before template rendering, keep modal/drawer visibility in local `ref(false)`, avoid `v-model` async chunk races on static forms (read DOM form fields on submit), and keep root-relative asset URLs (`/fonts/...`) in `public/styles.css` so `resux:performance` CSS inlining works reliably.

## 3. User Experience & Smooth Scrolling

- Deliver a cohesive, responsive experience across `320px`, `375px`, `430px`, `768px`, `1024px`, `1440px`, and `1920px+` with zero horizontal overflow, clean RTL mirroring (`dir="rtl"`), `44px+` touch targets, visible `:focus-visible` states, keyboard accessibility (Enter/Space/Escape focus management), and native View Transitions (`router.viewTransition: true`).
- Make scrolling smooth and responsive without blocking SPA route resets:
  - Scope CSS smooth scrolling (`html:focus-within { scroll-behavior: smooth; }`) inside `@media (prefers-reduced-motion: no-preference)` so anchor and skip-link navigation glides smoothly while `scrollTo(0, 0)` on route changes stays instant.
  - Add `scroll-margin-top` offsets on `[id]` section anchors so headings never land beneath the sticky header.
  - Animate scroll UI exclusively via GPU-composited `transform` and `opacity` properties, passive scroll listeners, and `requestAnimationFrame` throttling.

## 4. Styled Page Scroller, Progress Indicator & Back-to-Top on Every Page

- Every public page (via `layouts/default.vue` + `public/styles.css` + `enhancements/page-scroller.client.ts`) must ship with a cohesive, accessible scrolling experience:
  - A themed custom scrollbar (`scrollbar-gutter: stable`, `scrollbar-width: thin`, `scrollbar-color`, and WebKit/Chromium `::-webkit-scrollbar` tokens matching the design system palette).
  - A lightweight top scroll-progress bar (`scaleX(var(--scroll-progress, 0))`, RTL/LTR origin-aware) driven without layout thrashing.
  - A localized, keyboard-accessible **Back-to-Top** floating scroller button (`aria-label`, `hidden` when near top, smoothly scrolling back to `y = 0` while honoring `prefers-reduced-motion`).

## Content & Verification Discipline

- Never fabricate work experience, projects, certifications, or metrics; treat the verified English/Arabic CVs (`data/profile.ts`) as the single factual source of truth.
- On Windows PowerShell, use `npm.cmd` / `npx.cmd`. Validate every change after the final edit with `npm.cmd run typecheck`, `npm.cmd run build`, `npm.cmd run test:seo`, `npx.cmd resux check`, and live headless Chromium viewport/interaction audits.
