# Ivan Bondarenko · Portfolio

React and TypeScript portfolio based on the supplied desktop and mobile layouts. The site includes five projects with case pages, commercial experience, stack, a résumé in Russian, English, Simplified Chinese, German and Spanish, and a Formspree contact form.

## Local development

```bash
npm ci
npm run dev
```

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Deployment

The Vite base path is `/Bondarenko_Portfolio/`. `npm run deploy` builds the site and publishes `dist` to the `gh-pages` branch. GitHub Pages should use that branch and its root directory. Client-side routes use URL hashes to work on GitHub Pages without server rewrites.

The contact form posts to the configured Formspree endpoint. Its recipient is managed in Formspree; on a failed request, the form keeps the message and offers a prefilled email link.

## Résumé PDFs

The résumé page and all five downloadable PDFs use `src/resumeData.json`. The committed files in `public/resume/` are served directly by GitHub Pages. To regenerate the Russian, English, German and Spanish PDFs after editing the data, run `python3 scripts/generate_resumes.py` with ReportLab and Noto Sans installed. If needed, set `RESUME_FONT_DIR` to a directory containing `NotoSans-Regular.ttf` and `NotoSans-Bold.ttf`.

For Chinese text changes, install ReportLab and `fonttools[woff]`. Place the variable Noto Sans SC font from Google Fonts in an external directory as `NotoSansSC.ttf`. Run these commands from the repository root to refresh the web font subset and Chinese PDF.

```sh
export RESUME_FONT_DIR=/path/to/fonts
python3 scripts/subset_chinese.py
python3 scripts/generate_resumes.py zh
```
