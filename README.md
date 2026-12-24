# BR Technology Website

React + TypeScript + Vite conversion of the exact BR Technology website build. The design, copy, section order, CSS and animations are preserved from the exported static site; the markup is split into components and the original interaction script is ported to a TypeScript hook.

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Structure

```text
index.html
public/
  favicon.svg
  videos/
    br-technology-hero-loop.mp4.b64.01.txt … .08.txt
  images/
    br-technology-hero-poster.webp.b64.01.txt … .02.txt
src/
  main.tsx
  App.tsx
  index.css
  components/
    Header.tsx
    Hero.tsx
    Marquee.tsx
    About.tsx
    Services.tsx
    Process.tsx
    Projects.tsx
    Sectors.tsx
    Partners.tsx
    SplitCta.tsx
    Contact.tsx
    Footer.tsx
  hooks/
    useSiteInteractions.ts
  assets/
    heroMedia.ts
    images/
      image-01.ts … image-16.ts
      index.ts
```

## Notes

- `src/index.css` is the exact stylesheet from the exported website. Tailwind is intentionally not used, so no CSS preflight changes the approved design.
- Images are TypeScript data-URI modules under `src/assets/images/`. This keeps the exact exported images versionable as text files without binary assets.
- Interactions — split-headline animation, header morph, hero parallax, full-screen menu, scroll reveals, active navigation, expanding service panels, count-up stats, tilt, service preselection and the enquiry form — live in `src/hooks/useSiteInteractions.ts`.
- Contact: info@brtme.com · +971 50 550 3091 · www.brtme.com
- The enquiry form validates in the browser, then composes a `mailto:` email and a copyable summary. It does not send or store submissions on the page.

- The hero background video and poster are stored as base64 text chunks under `public/videos/` and `public/images/` (`*.b64.NN.txt`) so the repository stays text-only for the push route used here. `src/assets/heroMedia.ts` fetches and decodes them into Blob URLs at runtime; the poster shows while the video loads and for reduced-motion visitors. To use real binary files instead, commit `public/videos/br-technology-hero-loop.mp4` and `public/images/br-technology-hero-poster.webp` with normal Git, point `Hero.tsx` at those paths, and delete the chunk files.
