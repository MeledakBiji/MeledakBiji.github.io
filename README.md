# Developer Portfolio

A professional, experimental developer portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Direction

**Creative direction:** Controlled Chaos  
**Principle:** memorable visuals, useful interaction, and maintainable engineering.

## Requirements

- Node.js 22.12.0 or newer supported LTS
- npm 10 or newer

## Local development

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run typecheck
npm run build
npm run preview
```

## Deployment

The site is designed for the user-site domain:

`https://meledakbiji.github.io/`

Vite is configured with `base: '/'`. GitHub Pages should use **GitHub Actions** as its build and deployment source.

## Content placeholders

Replace the temporary brand, biography, project entries, contact address, and social links before launch. Do not present placeholder projects or claims as real work.

## Project structure

- `src/app`: application shell
- `src/components`: reusable interface components
- `src/features`: feature modules
- `src/data`: editable content
- `src/styles`: global design foundation
- `public`: static assets
- `.github/workflows`: automation
