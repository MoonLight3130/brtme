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
