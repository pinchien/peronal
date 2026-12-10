# Angel Chien Executive Website V2

20261210
This is a standalone static HTML/CSS/JavaScript site. No npm installation or build step is needed.

## Publish to existing GitHub Pages repository (`personal`)
1. Download and extract this ZIP.
2. In the `personal` repository, replace the old `index.html` and `.github/workflows/deploy.yml` with the versions in this package. Add the `assets/architecture.png` image.
3. IMPORTANT: Remove the old Vite workflow if it is stored under a different filename. Keep only one GitHub Pages deployment workflow to avoid conflicting deployments.
4. Commit to `main`. In Settings > Pages choose GitHub Actions.
5. Open https://pinchien.github.io/personal/ after the workflow succeeds and refresh.

Do not upload the enclosing folder as a folder; files must be in repository root.

## Before public promotion
- Replace the AC portrait placeholder with an approved real portrait.
- The contact form opens a mail client without a prefilled recipient. Configure a verified public email or secure form service.
- Case-study details are placeholders pending approval; do not disclose confidential client or employer information.
- Articles are labeled planned, not published.
- This site is one HTML application with seven navigable views, bilingual text, interactive timeline, project filters and case-study dialogs.
- The included architectural illustration is AI-generated.


# Angel Chien | Executive Personal Brand Website

20261209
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
