# Refaldi Julidinsyah — Portfolio

Editorial, motion-driven personal portfolio built with React, Vite, Tailwind CSS v4, GSAP (`ScrollTrigger`), and Lenis.

## Running Locally

```bash
npm install
npm run dev
```

Build and lint:

```bash
npm run lint
npm run build
```

## Editing Content

All content is separated from UI components inside `src/data/`:

- `src/data/site.js` — Personal info, bilingual copy (`en` / `id`), social links, `availableToWork` flag, and CV file paths.
- `src/data/stack.js` — Tech stack groups (`Frontend`, `Backend`, `Tools`) and the exploded-view architecture layers.
- `src/data/experience.js` — Timeline entries (work, internships, hackathons, education).
- `src/data/projects.js` — Project list, cover images, stack tags, links, and case-study narratives (`/projects/:slug`).

### Adding a Project

Add a new object to the `projects` array in `src/data/projects.js` with a unique `slug`, `index`, `title`, `shortTitle`, `year`, `role`, `stack`, `summary`, `narrative`, `cover`, `liveUrl`, `repoUrl`, and `slabColor`. It will automatically appear in the Work collage and generate a `/projects/:slug` route.

### Changing the CV

Replace `src/assets/CV_Refaldi_Julidinsyah_EN.pdf` and `src/assets/CV_Refaldi_Julidinsyah_ID.pdf`, or update their imports in `src/data/site.js`.

## Contact Form (EmailJS)

Set the following environment variables in `.env` (and in Vercel Project Settings):

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```
