# Ivan Bondarenko · Portfolio

React and TypeScript portfolio based on the supplied desktop and mobile layouts. The site includes five projects with case pages, commercial experience, stack, a bilingual résumé, and an EmailJS contact form.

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
