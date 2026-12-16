# Oumaima Baghadi — Engineering Portfolio

Bilingual French/English portfolio for PFE 2027 opportunities in AI, Software Engineering, Cloud and DevOps.

Live site: https://ouma-bg.github.io/

## Run and verify

Requires Node.js 24.

```bash
npm ci
npm test
npm run build
npm run dev
```

`preview.cjs` serves the local portfolio; read its console for the URL. `build.cjs` validates project covers, skill logos and badge links, then writes a static `dist/` directory.

## Source layout

- `index.html`, `home.css`: semantic content and responsive presentation.
- `home-components.js`: header, navigation and page routing.
- `projects-data.js`, `experiences-data.js`, `certifications-data.js`: portfolio content.
- `locales/`, `i18n.js`: translation dictionaries and language switching.
- `assets/`: locally hosted images, logos, font and previously published CV.
- `tests/`: existing contact and translation tests.
- `.github/workflows/`: tests, static build and GitHub Pages deployment.

## Publishing

GitHub Pages uses the existing workflow on `main`. The build publishes `dist/`, including `.nojekyll`. Hash routes work without server-side routing. Private project source is labeled rather than linked to pages that return 404 for recruiters.

## Content integrity

Keep personal facts, experience and badges tied to the existing portfolio evidence. AWS training badges are not professional AWS certifications. The photograph and previously published CV are preserved. Do not add candidate data, local credentials or unapproved personal documents.

## Visual identity

The PFE 2027 identity uses violet, lavender and midnight blue in `identity-2027.css`. The original professional portrait is `assets/oumaima-baghadi.jpeg`; its bytes and square proportions are preserved. Projects use a responsive card grid with clickable covers; private source links are replaced by the existing public demonstration links.
