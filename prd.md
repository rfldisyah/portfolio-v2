# PRD.md — Portfolio Redesign (Refaldi Julidinsyah)

> Product Requirements Document for the AI agent. Read this file together with `design.md`. `design.md` defines how it looks and moves. This file defines what to build, in what order, and what "done" means.

---

## 1. Overview

**Product:** Personal portfolio website of Refaldi Julidinsyah, a Fullstack Developer.
**Current state:** Live at `heyfal-dev.vercel.app`. Built with React and Tailwind CSS, deployed on Vercel. It has a centered hero, a pill navbar, floating tech icons, a circular portrait, bilingual support (ID/EN), and a dark mode toggle.
**Problem:** The current design feels basic and generic, and the animations are subtle and forgettable. It does not differentiate the owner from thousands of other developer portfolios.
**Goal of this project:** Redesign the portfolio into a **memorable, editorial, motion-driven experience** inspired by a minimalist product landing page (giant typography, floating objects, scroll-driven scene transitions), while keeping all existing content and functionality.

---

## 2. Goals and Non-Goals

### Goals
1. Make a strong first impression within 3 seconds (visual identity, motion, confidence).
2. Position the owner as a **Fullstack Developer with taste**: someone who can build the backend and craft the interface.
3. Convert visitors (recruiters, hiring managers, clients) into actions: download CV, view projects, send a message.
4. Keep fast and accessible despite heavy animation.
5. Keep the existing features: ID/EN language switch, dark mode, Download CV, social links, "Available to Work" status.

### Non-Goals
- No CMS or admin panel in this phase.
- No blog in this phase.
- No user accounts or database for the portfolio itself (a contact form may use a serverless function or a third-party service).
- No full 3D game-like experience. 3D is optional and must be lazy-loaded.

---

## 3. Target Users

1. **Recruiters and hiring managers** — scan quickly, want: who, what stack, proof (projects), CV, contact.
2. **Freelance clients and collaborators** — want: capability, quality, availability, easy contact.
3. **Fellow developers and community (e.g., student tech organizations, hackathon/competition peers)** — want: inspiration, code links, stack.

Primary device split assumption: 55% desktop, 45% mobile. Both must feel intentional.

---

## 4. Success Metrics

- Lighthouse (desktop): Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- Lighthouse (mobile): Performance ≥ 80.
- LCP < 2.5s, CLS < 0.05, INP < 200ms.
- Smooth animation at 60fps on a mid-range laptop (no sustained frame drops during scene transitions).
- Qualitative: owner is satisfied that the site "feels like the reference" in typography, floating objects, and transitions.
- Behavioral (if analytics are added): CV downloads and contact clicks increase versus the current site.

---

## 5. Tech Stack

Keep the existing foundation and extend it. The agent must **inspect the repository first** and respect what is already there.

- **Framework:** React with TypeScript. If the project is Vite + React, keep Vite. If migrating is cheap and beneficial, Next.js (App Router) is acceptable, but do not migrate without a clear reason (Vercel deploy must keep working).
- **Styling:** Tailwind CSS with design tokens from `design.md` mapped into `tailwind.config` (colors, fonts, easing, spacing) and CSS variables.
- **Animation:** `gsap` + `ScrollTrigger` (scene choreography), `lenis` (smooth scroll). `framer-motion` is allowed only for simple component-level transitions (route/page transitions, menu overlay) to avoid two systems fighting over the same element.
- **3D (optional, phase 4):** `three`, `@react-three/fiber`, `@react-three/drei`, lazy-loaded.
- **Icons:** `lucide-react` / `react-icons`.
- **i18n:** keep the existing approach if there is one; otherwise use `react-i18next` with `id` and `en` JSON files.
- **Fonts:** `Inter Tight`, `Inter`, `JetBrains Mono` (self-host or via `@fontsource`, subset Latin).
- **Deployment:** Vercel (keep). Environment variables for contact form provider if used.
- **Quality tools:** ESLint, Prettier, TypeScript strict mode.

---

## 6. Information Architecture

Single-page experience with scroll scenes, plus project detail views.

- `/` — Home page with scenes: Intro, Home (hero), About, Stack, Work, Experience, Contact, Outro.
- `/projects/:slug` — Project detail (case study): giant title, meta (year, role, stack, links), image collage, short narrative (problem, solution, result), next project link.
- `/404` — Minimal giant `404` in display type with a link home.

Navigation items (unchanged labels): **Home, About, Experience, Projects, Contact**. Plus `ID/EN` switch, theme toggle, and social icons.
Anchor links smooth-scroll to scenes through Lenis.

---

## 7. Functional Requirements

Priority labels: **P0** must-have, **P1** should-have, **P2** nice-to-have.

### 7.1 Global
- **FR-G1 (P0)** Fixed minimal navigation per `design.md` section 4.1, with active-section indicator driven by scroll position.
- **FR-G2 (P0)** Language switch ID/EN persists in `localStorage` and updates `<html lang>`.
- **FR-G3 (P0)** Dark/light theme toggle persists in `localStorage`; initial theme follows `prefers-color-scheme`; no flash of wrong theme on load.
- **FR-G4 (P0)** Smooth scrolling with Lenis, synced with ScrollTrigger.
- **FR-G5 (P1)** Custom cursor with contextual labels (`view`, `drag`) on desktop pointers only.
- **FR-G6 (P1)** Scroll progress line on the right edge.
- **FR-G7 (P0)** `prefers-reduced-motion` fully supported (see `design.md` 6.8).

### 7.2 Intro / Loader
- **FR-I1 (P0)** Wordmark intro (≤ 2.4s) transitions seamlessly into the hero (no layout jump).
- **FR-I2 (P0)** Intro shortens to ≤ 0.6s on repeat visits in the same session.
- **FR-I3 (P0)** Loader must wait for fonts and hero images, with a 4s hard timeout so the site never gets stuck.

### 7.3 Home (hero)
- **FR-H1 (P0)** Giant lowercase name word spanning the viewport width, cropped/overlapped as in `design.md`.
- **FR-H2 (P0)** 3–4 floating slabs (portrait + projects) with depth layering (some in front of, some behind the letters), continuous float loop, and cursor parallax on desktop.
- **FR-H3 (P0)** Role line, short summary (max about 3 lines), `Download CV` outlined button, `My Projects` link, social icons, and the `Available to work` tag (content toggled by a config flag).
- **FR-H4 (P0)** `Download CV` downloads the existing CV file (keep the current file path or document the new one).

### 7.4 About
- **FR-A1 (P0)** Scene transition from hero to About per `design.md` 6.2.
- **FR-A2 (P0)** Two short paragraphs with the owner's story and approach. Content from the existing summary; extend with placeholders marked `TODO(content)` if missing.

### 7.5 Stack
- **FR-S1 (P0)** Tech list with `+` bullets grouped by Frontend, Backend, Tools. Data comes from a typed config file, not hard-coded in JSX.
- **FR-S2 (P1)** Exploded-view animation of a featured project (layers separate on scroll) per `design.md` 6.3.

### 7.6 Work / Projects
- **FR-W1 (P0)** Project data in a typed array: `slug`, `title`, `year`, `role`, `stack[]`, `summary`, `cover`, `images[]`, `liveUrl`, `repoUrl`, `featured`.
- **FR-W2 (P0)** Collage layout with sliding masked panels per `design.md` 6.4; each panel links to its project page.
- **FR-W3 (P0)** Project detail page with consistent layout and a "next project" link.
- **FR-W4 (P1)** Shared-element transition from panel to project page.
- **FR-W5 (P1)** External links (live demo, repo) open in a new tab with `rel="noopener noreferrer"`.

### 7.7 Experience
- **FR-E1 (P0)** Timeline from typed data (`period`, `role`, `org`, `description`, `tags[]`). Include education and organization involvement (e.g., student tech organization, independent study programs) as entries when provided.
- **FR-E2 (P0)** Line-by-line reveal animation per `design.md` 6.5.

### 7.8 Contact
- **FR-C1 (P0)** Large email link (copy-to-clipboard on click with a small `copied` confirmation) and social links.
- **FR-C2 (P1)** Contact form (name, email, message) with validation, honeypot spam protection, loading/success/error states. Provider: Formspree, Resend via a serverless function, or EmailJS (agent to choose the simplest that works on Vercel and report the choice).
- **FR-C3 (P0)** Blueprint line-art drawing animation per `design.md` 6.6.

### 7.9 Outro / Footer
- **FR-F1 (P0)** Wordmark outro, copyright, back-to-top button (smooth scrolls to top).

### 7.10 SEO and Meta
- **FR-M1 (P0)** Title, description, canonical, Open Graph and Twitter cards, favicon set, `theme-color` matching theme.
- **FR-M2 (P1)** JSON-LD `Person` schema.
- **FR-M3 (P1)** `sitemap.xml` and `robots.txt`.
- **FR-M4 (P1)** OG image generated from the hero look (giant name on off-white).

---

## 8. Non-Functional Requirements

- **Performance:** follow the budget in `design.md` section 10. The optional 3D chunk must not affect initial load.
- **Accessibility:** WCAG 2.2 AA. Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1`, skip link, visible focus states, alt text for images, labels for form fields, `aria-live` for form status.
- **Browser support:** latest 2 versions of Chrome, Edge, Firefox, Safari (including iOS Safari). Provide graceful fallbacks for `clip-path` and View Transitions.
- **Maintainability:** content separated from components (`/src/data`), reusable animation hooks (`useReveal`, `useParallax`, `useSceneTimeline`), no magic numbers (use tokens), components under ~200 lines.
- **Quality gates:** `tsc --noEmit`, ESLint, and build must pass with zero errors before each phase is considered done.

---

## 9. Content Requirements

Preserve existing content and mark anything missing as `TODO(content)` in the data files, and list all TODOs in the final report. Known content:

- Name: Refaldi Julidinsyah. Role: Fullstack Developer.
- Status tag: `Available to Work`.
- Summary (existing, extend as needed): focuses on building modern web applications, clean code architecture, solving complex problems with cutting-edge tech.
- Tagline (existing): "Turning ideas into elegant digital products."
- Tech icons currently shown: React, JavaScript, Tailwind CSS, HTML5.
- Socials: GitHub, LinkedIn, Instagram, Email.
- Actions: Download CV, My Projects.

The agent must **not invent** project names, employers, dates, or metrics. Use clearly labeled placeholders when real data is missing.

---

## 10. Suggested Project Structure

```
src/
  app/ or pages/            # routes (home, project detail, 404)
  components/
    layout/                 # Nav, LeftRail, ScrollProgress, Cursor, GridLines, Footer
    scenes/                 # Intro, Hero, About, Stack, Work, Experience, Contact, Outro
    ui/                     # Button, TextLink, Tag, Panel, Slab, Blueprint
  hooks/                    # useLenis, useReveal, useParallax, useReducedMotion, useTheme, useLang
  lib/                      # gsap setup, easing tokens, utils
  data/                     # projects.ts, experience.ts, stack.ts, site.ts
  i18n/                     # id.json, en.json
  styles/                   # globals.css (tokens), fonts
public/
  cv/                       # CV file
  images/                   # optimized WebP assets
```

---

## 11. Delivery Plan (Phases)

Each phase ends with a working, deployable state. The agent should commit per phase and summarize changes.

**Phase 0 — Audit and setup**
- Inspect the repo; list stack, dependencies, existing components, i18n and theme implementation.
- Install `gsap`, `lenis`, fonts; set up tokens in Tailwind and global CSS; set up Lenis + ScrollTrigger sync; theme and language infrastructure.
- Done when: app builds, tokens exist, empty scenes scroll smoothly.

**Phase 1 — Static layout and typography**
- Build all scenes without animation: giant type, grid hairlines, left rail, nav, buttons, tech list, timeline, contact.
- Done when: desktop and mobile layouts match `design.md` visually in both themes.

**Phase 2 — Core motion**
- Intro, hero floating slabs with parallax, hero → about scene, nav/button micro-interactions, reveal animations, reduced-motion fallback.
- Done when: the first two scenes feel close to the reference, 60fps, no layout shift.

**Phase 3 — Signature moments**
- Exploded view, work collage, experience timeline, contact blueprint, project detail page and transition, theme toggle reveal.
- Done when: all scenes animate per `design.md` section 6.

**Phase 4 — Polish and optional 3D**
- Custom cursor, scroll progress, grain, SEO/meta, OG image, a11y audit, performance pass, optional R3F slabs (lazy), cross-browser testing.
- Done when: success metrics in section 4 are met.

---

## 12. Acceptance Criteria (Definition of Done)

- All P0 requirements implemented; P1 either implemented or listed with a reason in the report.
- Visual match: typography scale, color tokens, spacing, and motion follow `design.md`.
- No console errors or warnings in production build.
- Lighthouse targets in section 4 met or deviations explained.
- Works with keyboard only and with `prefers-reduced-motion`.
- Language and theme switching work in every scene without breaking animations (ScrollTrigger refreshed after language change and font load: `ScrollTrigger.refresh()`).
- README updated: how to run, how to edit content in `/src/data`, how to add a project, how to change the CV.
- Deploys successfully on Vercel.

---

## 13. Risks and Mitigations

- **Heavy animation hurts performance.** Animate only transform/opacity/clip-path, lazy-load 3D, cap DPR, test with CPU throttling (4x).
- **Pinned scroll scenes feel janky on mobile.** Shorten pin lengths, disable pinning below 768px if needed.
- **Giant type causes overflow or CLS.** Use `clamp`, reserve space, test at 320px, 768px, 1440px, and 2560px.
- **GSAP and Framer Motion conflicts.** One animation system per element; GSAP for scroll scenes, Framer Motion only for simple UI transitions.
- **Language switch changes text length and breaks layout.** Test both languages; refresh ScrollTrigger after switching.
- **Missing assets or content.** Use placeholders and list TODOs; never fabricate.

---

## 14. Rules of Engagement for the AI Agent

1. **Read both files fully before writing code.** Summarize your plan in 10 lines or fewer and wait for confirmation only if something is ambiguous or destructive; otherwise proceed.
2. **Work phase by phase.** Do not start a phase before the previous one builds cleanly.
3. **Make minimal, targeted changes to existing code** where possible; preserve working features (i18n, theme, CV download, social links).
4. **Do not invent content.** Use `TODO(content)` placeholders.
5. **Respect `design.md` tokens.** No hard-coded colors, font sizes, or durations outside tokens/config.
6. **After each phase, report:** what was built, files changed, how to test, known issues, and next step.
7. **Ask before** adding a new major dependency not listed here, migrating the framework, or deleting existing pages.
8. **Test checklist per phase:** build passes, type-check passes, lint passes, desktop 1440px, mobile 390px, dark and light, ID and EN, reduced motion.

---

## 15. Open Questions (to be answered by the owner)

1. Which projects should be featured (3–5), and do you have screenshots and links ready?
2. Final hero word: `refaldi`, `heyfal`, or another nickname?
3. Contact form needed, or email and social links only?
4. Should the optional 3D slabs (React Three Fiber) be included, or stay with CSS slabs?
5. Do you want a blog or notes section later?
6. Any brand color preference, or keep the single warm accent (`#E0702B`)?
