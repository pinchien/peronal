# Angel Chien | Executive Personal Brand Website

Responsive bilingual (English / Traditional Chinese) executive personal branding website built with React, TypeScript, Tailwind CSS, and Vite.

## Local development

Requires Node.js 20+.

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Production build

```bash
npm run build
npm run preview
```

The compiled static site is in `dist/`.

## Publish to GitHub Pages

1. Create a GitHub repository and upload the **contents of this folder**.
2. In the repository, go to **Settings > Pages > Build and deployment**, choose **GitHub Actions**.
3. The included workflow will deploy on each push to `main`.
4. The website URL will appear in the GitHub Pages settings after the workflow completes.

The Vite `base: './'` configuration supports repository subpaths.

## Content and publication notes

- The portrait is intentionally a placeholder. Replace it with an authentic approved photo in `src/main.tsx`.
- The architecture illustration is AI-generated for this design.
- Project case studies contain editorial summaries and disclosure-safe placeholders, not invented client outcomes.
- Insight articles are clearly marked as planned, not published.
- The contact form uses `mailto:` and does **not** store or transmit form data to a backend. It requires a configured email application. Configure a verified public contact address or a secure form service before launch.
- Do not publish private project, employer, or client information without approval.
- Navigation and language selection are client-side; all seven sections/pages are implemented as views in one static application.
- Add a verified LinkedIn URL and real executive profile only after approval.

## Edit content

Bilingual text, projects, milestones, and insight topics are editable in the `data` object in `src/main.tsx`. Colors and fonts are in `tailwind.config.js` and `src/index.css`.
