# DESIGN.md — Portfolio Redesign (Refaldi Julidinsyah)

> Source of truth for visual design and motion. The AI agent must follow this file when writing any UI or animation code. If something is not specified here, choose the option that is more minimal, more typographic, and calmer.

---

## 1. Design Concept

**One-line concept:** "Editorial minimalism with a kinetic soul." A near-empty off-white canvas where **enormous bold typography** is the hero, **floating objects** drift and overlap the letters, and every scroll feels like a choreographed scene change, not a page scroll.

**What we are moving away from (current site):** soft card-based UI, rounded pills, gradient blue-grey text, small centered hero, generic floating tech icons, light fade-in animations.

**What we are moving toward (reference):** the "Mushroom" product landing page. Studied traits:

- Giant lowercase headline spanning the full viewport width, set in a heavy grotesk with very tight tracking. The word is partially **cropped** by the viewport edge and **overlapped** by objects (some objects in front of letters, some behind).
- Objects (originally 3D chargers in different colors) stacked vertically, slowly floating and tilting in perspective. They are the only source of color.
- Almost no UI chrome: tiny nav links, tiny social icons, tiny body copy (about 11–12px), one outlined square-cornered button with an arrow.
- Faint vertical hairlines that reveal a column grid. A small logo mark sits on the left rail.
- Section changes are scenes: a new giant word rises from below the fold while the object tilts, shrinks, or moves to another position and the other objects exit toward the corners.
- A "deconstruct" moment: the object separates into its layers (exploded view) next to a small specs list with `+` bullets.
- A collage moment: masked panels slide in different directions, framing a device.
- A "blueprint" moment: thin line-art drawings of the object appear next to a giant call-to-action word.
- A wordmark intro/outro: the name appears alone in the center with a slight glitch/morph before the full layout assembles.

**Translation to a developer portfolio:**
- The "product" is **Refaldi's work**. Floating objects = **floating project slabs** (tilted rounded slabs whose top face shows a project screenshot) plus one slab with his black-and-white portrait.
- Giant words = `refaldi`, `about`, `work`, `experience`, `contact`.
- "Specs" list = tech stack list with `+` bullets.
- "Preorder" button = `Download CV` / `Hire me` outlined button.
- "Exploded view" = a project mockup splitting into UI layers (frontend, API, database) on scroll.

---

## 2. Design Principles

1. **Type is the image.** The biggest element on every screen is a word, not a photo.
2. **Scale contrast.** Huge display type next to tiny body text. Never use medium sizes for drama.
3. **Color comes from objects, not UI.** UI is black, white, and grey only.
4. **Motion has meaning.** Every animation either introduces, transitions, or explains. No decorative looping noise beyond slow floating.
5. **Hairlines, not boxes.** Use 1px lines and whitespace instead of cards, shadows, and rounded containers.
6. **Calm easing.** Fast start, long soft landing. Nothing bounces.
7. **Performance is part of the design.** Animation must hold 60fps on a mid-range laptop and degrade gracefully on mobile.

---

## 3. Design Tokens

### 3.1 Color

Light theme (default):

- `--bg: #F7F7F5` — canvas (warm off-white, never pure white)
- `--bg-elevated: #FFFFFF` — only for object highlights, never for big surfaces
- `--ink: #111111` — display text, primary text
- `--ink-muted: #6B6B68` — secondary text
- `--ink-faint: #A8A8A3` — labels, disabled
- `--line: rgba(17,17,17,0.08)` — hairline grid
- `--line-strong: rgba(17,17,17,0.9)` — button borders
- `--accent: #E0702B` — single warm accent (matches the orange object in the reference). Use only for: the "Available to work" dot, link hover underline, active nav marker, one object.

Dark theme (keep the existing dark mode toggle):

- `--bg: #0E0E0D`
- `--bg-elevated: #1A1A18`
- `--ink: #F2F2EF`
- `--ink-muted: #9A9A94`
- `--ink-faint: #5E5E5A`
- `--line: rgba(242,242,239,0.10)`
- `--line-strong: rgba(242,242,239,0.9)`
- `--accent: #FF8A4C`

Object palette (slab colors, used on project slabs): graphite `#2B3330`, slate blue `#8FA6B8`, terracotta `#D2762F`, pearl `#E9EAEC`. Assign one per project slab.

Rules:
- No gradients on text. No glassmorphism. No colored shadows.
- Shadows only under objects: soft, long, low opacity (`0 40px 60px -30px rgba(0,0,0,0.25)`).

### 3.2 Typography

- **Display:** `Inter Tight` (fallback `Helvetica Neue`, `Arial`), weight **800**, lowercase, letter-spacing **-0.065em**, line-height **0.8**.
- **Body / UI:** `Inter`, weight 400/500.
- **Labels / meta:** `JetBrains Mono` (already used on the current site), uppercase, letter-spacing 0.12em.

Scale (use `clamp`):
- `display-xl` (hero word): `clamp(6rem, 24vw, 26rem)`
- `display-lg` (section words): `clamp(5rem, 20vw, 22rem)`
- `heading` (rare, inside content): `clamp(1.5rem, 2.4vw, 2.5rem)`, weight 600, tracking -0.03em
- `body`: `0.8125rem` (13px) desktop, `0.875rem` mobile, line-height 1.55, max width 28ch–34ch (narrow columns, like the reference)
- `meta`: `0.6875rem` (11px) mono uppercase

Rules:
- Display words are always lowercase.
- Display words may exceed the viewport and be cropped on the bottom or sides on purpose. Use `overflow: hidden` on the section, not on the word.
- Use `text-wrap: balance` on headings, `text-wrap: pretty` on body.

### 3.3 Spacing and Grid

- 12-column grid, max width unlimited (full-bleed), outer margin `clamp(16px, 3vw, 48px)`.
- Draw faint vertical hairlines at columns 1, 3, and 12 edges (`--line`) as a fixed overlay (`pointer-events: none`, `z-index: 0`).
- Body copy starts at **column 3** (like the reference). The left rail (columns 1–2) is reserved for the logo mark, section label, and small meta.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 160.

### 3.4 Shape, Border, Elevation

- Radius: **0px** for UI (buttons, inputs). Objects (slabs) use their own large radius (24–40px).
- Border: 1px solid.
- No card containers for text. Text sits directly on the canvas.

### 3.5 Motion Tokens

- Easing:
  - `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)` (default for entrances)
  - `--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)` (transitions between states)
  - GSAP equivalents: `expo.out`, `power3.inOut`
- Durations: micro `0.2s`, small `0.4s`, medium `0.8s`, large `1.2s`, scene `1.6s`.
- Stagger: `0.06s` for letters, `0.1s` for objects.
- Smooth scroll: Lenis with `lerp: 0.085`, `wheelMultiplier: 0.9`.

---

## 4. Layout Skeleton

### 4.1 Global chrome (fixed)

- **Top nav:** no pill, no border, no background. Tiny text links (`Home  About  Experience  Projects  Contact`), 12px, aligned starting at column 3. Active link has a 4px accent dot before it. Language switch (`ID / EN`) and theme toggle sit at the far right as tiny text/icon buttons, next to the social icons (GitHub, LinkedIn, Instagram, Email), 14px icons.
- **Left rail:** small logo mark (monogram "R" or a simple chevron-stack glyph) vertically centered at column 1, fixed. Section name in mono caps appears under it and changes per section (`01 / HOME`).
- **Scroll indicator:** vertical thin progress line on the far right edge (1px, fills with `--ink`).
- **Cursor:** custom cursor (12px dot). It grows to 56px with the label `view` over project slabs and `drag` over carousels. Hidden on touch devices.
- **Grain:** optional 3% static noise overlay for tactility. Must be disabled under `prefers-reduced-motion` and low-power devices.

### 4.2 Sections (scenes)

Each section is a full-viewport "scene" (min-height 100svh). Scenes are pinned with ScrollTrigger so the transition between them is choreographed.

**Scene 0 — Intro / Loader**
- Blank canvas. Wordmark `refaldi` appears centered at about 6vw size, letters revealing with a small glitch (clip-path slices offset by 2–4px, 3 frames) then settling.
- Counter in mono at the bottom-left (`000 → 100`), small.
- Wordmark scales up to full-width (`display-xl`) and becomes the hero word while the floating slabs drop in. Total intro ≤ 2.4s. Skippable: if `sessionStorage` says it already played, run a 0.6s version.

**Scene 1 — Home (hero)**
- Giant word `refaldi` spanning full width, vertically around 40–55% of the viewport.
- Four floating slabs stacked in a loose vertical column near the center-right (portrait slab + 3 project slabs), overlapping the word. Layering: slab 2 is **in front** of the letters, slab 1 and 3 are **behind** the letters partially (use two z-layers and a mask so the effect reads as depth).
- Left (column 3): tiny line `Fullstack Developer`, then 2–3 lines of summary (max 34ch), then the outlined button `Download CV  →` and a text link `My Projects`.
- Left-bottom: small mono tag with accent dot `Available to work`.
- Right-top: socials.

**Scene 2 — About**
- Giant word `about` rises from the bottom, cropped at the bottom edge (only the top 60% of letters visible), like `concept` in the reference.
- One slab (portrait) tilts and moves to center-right at larger scale. Other slabs exit to the corners (bottom-right and top-right), partially cropped.
- Column 3: two short paragraphs (max 34ch each).

**Scene 3 — Stack ("specs")**
- Left rail label `Stack`. Items are laid out in three narrow columns with `+` bullets, 11px: Frontend (React, JavaScript, Tailwind CSS, HTML5, CSS3), Backend (Node.js, REST APIs, databases), Tools (Git, Vercel, Figma). Adjust to real content.
- Right: **exploded view** of a featured project: the mockup is split into 3–4 layers (UI, components, API, database) that separate vertically with tiny connector dots (like the screws in the reference) as the user scrolls. On reverse scroll they reassemble.

**Scene 4 — Work / Projects**
- Giant word `work`.
- Collage of masked panels (project screenshots) sliding in from different directions (left, right, bottom), arranged asymmetrically around a central device mockup (like the phone collage). Each panel is clickable and opens a project detail.
- Under each panel: tiny meta (`01 — Project Name — 2025 — React, Tailwind`).

**Scene 5 — Experience**
- Giant word `experience` is too long: set it at `display-lg` smaller so it fits, or split as `exp.` Use whichever fits full width.
- A minimal timeline: hairline vertical axis at column 3; each entry is a row with year in mono on the left and role/company/short description on the right. Rows reveal line by line (clip-path from the bottom).

**Scene 6 — Contact (call to action)**
- Giant word `contact` (or `hello`).
- Thin line-art "blueprint" drawings (SVG, stroke only) in the corners: a wireframe of the slab and a laptop outline. They **draw themselves** with stroke-dashoffset as the section enters.
- Text: `Let's build something together.` and email as a large underlined link. Outlined button `Send message →`.

**Scene 7 — Outro**
- Footer wordmark `refaldi` centered, small, with the same glitch used in the intro. Tiny meta: copyright, back-to-top link.

---

## 5. Components

### 5.1 Outlined Button
- Height 36px, padding 0 16px, 1px solid `--line-strong`, radius 0, background transparent, 12px Inter 500.
- Arrow icon (→) on the right, 12px.
- Hover: background fills with `--ink` from the left (clip-path wipe, 0.4s `ease-out-expo`), text and arrow turn `--bg`, arrow translates 4px right.
- Focus-visible: 2px outline offset 3px using `--accent`.

### 5.2 Text Link
- Underline hidden by default; on hover an underline draws from left to right in `--accent`.

### 5.3 Nav Link
- 12px, `--ink-muted`. Active: `--ink` with accent dot. Hover: letters shift upward with a duplicate line rolling in (text-roll effect, 0.4s).

### 5.4 Project Slab (hero and floating objects)
- A rounded slab seen in perspective: CSS 3D with `transform: perspective(1200px) rotateX(58deg) rotateZ(-12deg)`; top face shows the project screenshot; a darker thickness edge (pseudo-element, 10–14px) gives depth; soft contact shadow below.
- Float animation: `y` ±14px, `rotateZ` ±3deg, 6–9s, `sine.inOut`, yoyo, different phase per slab.
- Cursor parallax: each slab shifts up to 20px opposite to the cursor, depth-weighted (nearer slabs move more).

### 5.5 Tech List Item
- `+` glyph (mono) then label, 11px. On hover the `+` rotates 90deg and turns `--accent`.

### 5.6 Panel (collage)
- No border radius or very small (4px). Image covers with `object-fit: cover`. Reveal with clip-path inset animation. Hover: image scales 1.04 inside the mask, custom cursor shows `view`.

### 5.7 Mono Tag (`Available to work`)
- 11px mono uppercase, 1px border `--line`, padding 6px 10px, radius 0, 6px accent dot with a slow pulse (scale 1 → 1.8, opacity 1 → 0, 2s infinite).

---

## 6. Motion Specification

General rules:
- Use **GSAP + ScrollTrigger** for scene choreography, **Lenis** for smooth scroll (sync via `gsap.ticker` and `lenis.on('scroll', ScrollTrigger.update)`).
- Animate only `transform`, `opacity`, and `clip-path`. Never animate `top/left/width/height`.
- Add `will-change: transform` only on actively animating elements and remove it after.
- Every scroll scene uses `scrub: 1` (smoothed) unless noted.

### 6.1 Intro timeline (≈2.4s)
1. 0.0s — canvas empty, counter starts.
2. 0.2–1.0s — wordmark letters reveal: each letter `yPercent: 100 → 0`, `stagger 0.06`, with a 3-frame clip-path glitch on 2 random letters.
3. 1.0–1.6s — wordmark scales to hero size (`scale` via FLIP or font-size change using `expo.out`), counter fades.
4. 1.2–2.2s — slabs enter from above/below the viewport with stagger 0.1, `expo.out`, slight rotation settling.
5. 1.8–2.4s — nav, tiny text, and button fade up (`y: 12 → 0`, `opacity`).

### 6.2 Hero → About (scrub, pinned)
- Hero word moves up and out (`yPercent: -40`, opacity to 0 over the second half).
- `about` word rises from `yPercent: 100` to about `35` and stays cropped.
- Portrait slab: `x → 18vw`, `scale → 1.35`, `rotateZ → -6deg`.
- Other slabs: exit to corners (`x/y ± 60vw/40vh`), `scale 0.9`, partially cropped.
- Hero text column fades and moves up 40px; About paragraphs fade in from `y: 40`.

### 6.3 Stack exploded view (scrub)
- Layers begin stacked (offset 0), then separate on Y by 90px, 180px, 270px with slight stagger and `rotateX` easing; tiny connector dots draw vertical dotted lines between layers.
- Labels (mono 11px) fade in beside each layer.
- Reverse on scroll up.

### 6.4 Work collage
- Panels enter with `clip-path: inset(100% 0 0 0) → inset(0)` (from bottom), left panels from the left (`inset(0 100% 0 0)`), right panels from the right.
- Central device mockup scales from 0.9 to 1 and rotates slightly while panels slide, so the whole thing feels like a camera move.
- Optional: horizontal drag/scroll on mobile.

### 6.5 Experience timeline
- Axis line draws top to bottom (`scaleY 0 → 1`, `transform-origin: top`).
- Each row: text lines split by line, `yPercent: 100 → 0` inside overflow-hidden wrappers, stagger 0.08.

### 6.6 Contact blueprint
- SVG strokes: set `stroke-dasharray` to path length, animate `stroke-dashoffset` to 0 over 1.6s `power2.inOut` on enter.
- Giant word letters rise with stagger 0.05.
- Email link has a magnetic hover (follows cursor within 40px radius, `power3.out`).

### 6.7 Micro-interactions
- Buttons: wipe fill (see 5.1).
- Nav: text-roll.
- Theme toggle: circular clip-path reveal expanding from the toggle position (View Transitions API with fallback to a simple fade).
- Language switch: letters of the giant word re-roll (each letter rolls vertically to the new text) when switching ID/EN if the word changes.
- Page transitions (project detail): the clicked panel expands to full screen (shared element FLIP) while the rest fades.

### 6.8 Reduced motion and fallback
- `@media (prefers-reduced-motion: reduce)`: disable Lenis, disable pinning and scrub, replace scenes with simple opacity fades (0.3s), stop floating loops, hide grain and custom cursor.
- Mobile (< 768px): keep the giant type and slab floating, but reduce slab count to 3, drop cursor parallax and magnetic effects, shorten pin distances by about 40%.

---

## 7. Responsive Rules

- **Desktop (≥ 1024px):** full experience.
- **Tablet (768–1023px):** body copy starts at column 2; slabs scale to 80%; collage becomes 2 columns.
- **Mobile (< 768px):**
  - Display words use `clamp(4rem, 26vw, 9rem)` and may wrap onto two lines only for `experience`.
  - Nav collapses to a single `Menu` text button that opens a full-screen overlay with giant links (display type, 12vw), staggered reveal.
  - Slabs form a diagonal cascade rather than a vertical column.
  - Hairline grid reduces to two lines.
  - Tap targets ≥ 44px.

---

## 8. Imagery and Assets

- **Project slabs:** export each project screenshot at 1600×1000 WebP (quality 82). Provide a fallback gradient if an image is missing.
- **Portrait:** keep the existing black-and-white portrait with transparent or solid off-white background; export 1200px WebP.
- **Line art (SVG):** simple wireframes (slab outline, laptop outline, browser window). Stroke 1.25px, `vector-effect: non-scaling-stroke`, color `currentColor`.
- **Optional 3D upgrade:** replace the CSS slabs with `@react-three/fiber` + `drei` rounded-box meshes using the screenshot as a texture, `Float` helper for drifting, and `Environment` preset `studio`. Lazy-load the canvas (`next/dynamic` or `React.lazy`), cap `dpr` at 1.5, and fall back to CSS slabs on low-power devices.
- Icons: `lucide-react` or `react-icons` at 14–16px, stroke 1.5.

---

## 9. Accessibility

- Contrast: body text on `--bg` must meet WCAG AA (4.5:1). `--ink-faint` only for non-essential labels.
- Giant display words are decorative duplicates when they repeat nearby headings: mark with `aria-hidden="true"` if the real `h1/h2` exists elsewhere, otherwise make them the actual headings.
- Keyboard: all links and buttons focusable with visible focus ring; skip-to-content link at the top.
- Do not trap scroll. Pinned scenes must remain reachable by keyboard (Page Down, Space, Tab).
- Respect `prefers-reduced-motion` and `prefers-color-scheme` (initial theme).
- Language attribute on `<html>` updates with ID/EN switch.

---

## 10. Performance Budget

- LCP < 2.5s on a mid-range laptop over fast 3G-simulated throttling for the hero (preload display font, inline critical CSS).
- Total JS (gzip) < 220 KB excluding the optional 3D chunk (lazy loaded).
- Fonts: `Inter Tight` 800 + `Inter` 400/500 + `JetBrains Mono` 400, `font-display: swap`, subset to Latin.
- Images: WebP/AVIF, `loading="lazy"` except the hero, explicit width/height to avoid layout shift.
- CLS < 0.05. No layout shift from the intro animation: reserve space for the hero word.

---

## 11. Do and Don't

Do:
- Let the giant word be cropped and overlapped. Imperfection is the style.
- Keep body text tiny and narrow.
- Use one accent color sparingly.
- Make every transition feel like a camera move.

Don't:
- Don't add cards, drop shadows, or rounded buttons to UI chrome.
- Don't use gradient text or glow effects.
- Don't use bounce or elastic easing.
- Don't animate everything at once; one hero motion per scene.
- Don't use more than two font weights in display type.

---

## 12. Starter Code Snippets

### CSS tokens
```css
:root {
  --bg: #F7F7F5; --bg-elevated: #fff;
  --ink: #111; --ink-muted: #6B6B68; --ink-faint: #A8A8A3;
  --line: rgba(17,17,17,.08); --line-strong: rgba(17,17,17,.9);
  --accent: #E0702B;
  --ease-out-expo: cubic-bezier(.16,1,.3,1);
  --font-display: "Inter Tight", "Helvetica Neue", Arial, sans-serif;
  --font-body: "Inter", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
}
[data-theme="dark"] {
  --bg: #0E0E0D; --bg-elevated: #1A1A18;
  --ink: #F2F2EF; --ink-muted: #9A9A94; --ink-faint: #5E5E5A;
  --line: rgba(242,242,239,.10); --line-strong: rgba(242,242,239,.9);
  --accent: #FF8A4C;
}
.display {
  font-family: var(--font-display); font-weight: 800; text-transform: lowercase;
  letter-spacing: -0.065em; line-height: .8; font-size: clamp(6rem, 24vw, 26rem);
}
```

### Smooth scroll + ScrollTrigger sync
```js
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
```

### Hero → About scene (pattern)
```js
const tl = gsap.timeline({
  scrollTrigger: { trigger: "#scene-home", start: "top top", end: "+=120%", pin: true, scrub: 1 },
  defaults: { ease: "power3.inOut" },
});
tl.to(".hero-word", { yPercent: -40, opacity: 0 }, 0)
  .fromTo(".about-word", { yPercent: 100 }, { yPercent: 35 }, 0)
  .to(".slab--portrait", { x: "18vw", scale: 1.35, rotateZ: -6 }, 0)
  .to(".slab--a", { x: "50vw", y: "-30vh", scale: 0.9 }, 0)
  .to(".slab--b", { x: "55vw", y: "35vh", scale: 0.9 }, 0);
```

### Stroke draw (blueprint)
```js
document.querySelectorAll(".blueprint path").forEach((p) => {
  const len = p.getTotalLength();
  gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
  gsap.to(p, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut",
    scrollTrigger: { trigger: p, start: "top 80%" } });
});
```
