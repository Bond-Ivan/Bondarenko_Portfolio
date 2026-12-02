# INK & WOK project integration — local review

Source branch: `codex/ink-wok-project`. The local visual result was accepted for commit and GitHub Pages publication.

## Implementation

- Replaced the third project in the five-project collection with INK & WOK. Other project data and order are unchanged.
- Added bilingual project copy, Completed status, all twelve features and the eight requested technologies. The private repository has no public GitHub action.
- Used the supplied WebP without changing its pixels, dimensions, aspect ratio or bytes (2048 × 1144, 97,358 bytes). Lossless recompression did not reduce the size, so the original file is retained.
- Removed three unused assets belonging to the replaced project after checking code and style dependencies. Both legacy translation files were updated, including the previous misspelled title.
- Existing transitions and hover transforms remain. The new preview has no decorative frame or hover underline over the image. The first pair uses equal preview heights on desktop and tablet, aligning BM Pravo and INK & WOK headings while retaining both complete screenshots.

## Checks

- `npm run typecheck`: passed.
- `npm run lint`: passed.
- `npm run build`: passed.
- This repository has no existing unit or E2E test command.
- Actual Chrome checks: RU/EN at 1440, 768 and 390 px; image decoding and proportions, project order, twelve features, status, private GitHub link absence, live site link and horizontal overflow. Six combinations passed with no page errors.
- Browser click opened the production site at `https://ink-wok-eta.vercel.app/en` and loaded its page title.
- Screenshots and browser results: `/private/tmp/portfolio-ink-wok-review/README.md` and `results.json`.
- Dependency installation reported 20 existing dependency advisories (1 low, 4 moderate, 14 high, 1 critical). The package manifest and lockfile are unchanged; dependency upgrades are outside this project-content change.

## Changed files

- `src/content.ts`: replacement project data and optional case fields.
- `src/App.tsx`: case metadata, features, technology list and preview classes.
- `src/styles.css`: scoped preview and case-content styles.
- `public/locales/en/translation.json` and `public/locales/ru/translation.json`: legacy project translations.
- `public/img/ink-wok.webp`: supplied preview.
- Removed the previous project’s two unused image files and its unused design preview.

## Local preview

http://127.0.0.1:4178/Bondarenko_Portfolio/#/?section=works

Case: http://127.0.0.1:4178/Bondarenko_Portfolio/#/case/ink-wok

macOS denied access to the Documents folder, so the review checkout was cloned into `/private/tmp/Bondarenko_Portfolio-ink-wok`. Keep this checkout until visual acceptance; the system may eventually clean temporary folders.
