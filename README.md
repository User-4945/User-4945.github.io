# User-4945 | Developer Portfolio

A privacy-conscious developer portfolio for **User-4945**, built with React, TypeScript, and Vite. The interface uses an original Fluent-inspired visual system with acrylic surfaces, ambient gradients, responsive layouts, accessible controls, and light/dark themes.

Live site: **https://user-4945.github.io/**

## Local development

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Quality checks

```bash
npm run typecheck
npm run build
```

The production-ready static site is generated in `dist/`.

## GitHub Pages deployment

The workflow in `.github/workflows/deploy-pages.yml` builds and publishes the site whenever `main` is updated. GitHub Pages must use **GitHub Actions** as its deployment source.

The Vite config uses a relative asset base, so it works from a repository subpath without adding a private or repository-specific URL to the source.

## Deploy to Vercel

1. Import the repository in Vercel.
2. Choose **Vite** as the framework preset.
3. Use `npm run build` as the build command and `dist` as the output directory.
4. Deploy on the free static hosting tier.

No analytics, trackers, authentication, database, API keys, or visitor data collection are included.

## Privacy

This site intentionally uses only the public identity **User-4945**. Do not add private personal information, credentials, or unverified project links to the codebase.
