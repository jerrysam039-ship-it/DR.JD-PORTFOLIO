# Dr. J. Josephine Daisy — Academic Portfolio

Single-page academic portfolio for **Dr. J. Josephine Daisy**, Principal of Loyola College of Arts and Science, Mettala.

## Tech Stack

- **Framework:** Vite + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 + custom print stylesheet (`src/styles/print.css`)
- **Animations:** GSAP + ScrollTrigger, Framer Motion, lazy-loaded HTML5 Canvas
- **Icons:** `lucide-react`

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check
npx tsc --noEmit

# Production build (outputs to dist/ and generates dist/404.html)
npm run build

# Preview production build locally
npm run preview
```

## Deployment (GitHub Pages)

The site is configured with `base: '/'` in `vite.config.ts` for deployment at the root of `jerrysam039-ship-it.github.io`, and includes a `dist/404.html` copy of `index.html` for deep-link refresh resilience.

1. Push the repository to GitHub with `main` as the default branch.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Pushing to `main` automatically triggers `.github/workflows/deploy.yml` to build and deploy `dist/` to GitHub Pages.

## Remaining TODOs

- Add actual profile URLs for **LinkedIn**, **Google Scholar**, and **ORCID** in `src/data/profile.ts` (currently rendered as disabled `"Coming soon"` buttons).
