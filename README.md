# Arav Rawat — personal website

A simple, content-first personal website built with Next.js, React, the App
Router, and TypeScript.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Updating content

- Edit profile, experience, project, and leadership content in
  `src/data/site.ts`.
- Edit the About paragraph in `src/app/page.tsx`.
- Replace `public/resume/arav-rawat-resume.pdf` while keeping the filename
  stable so old links continue to work.
- Put approved images in `public/images/`, then add the public path (for
  example, `/images/headshot.webp`) to the matching `media.src` or
  `profile.photo.src` value in `src/data/site.ts`. Until then, the page shows a
  labeled placeholder with the recommended crop and dimensions.
- Use a square image of at least 800 × 800 px for the profile photo and
  landscape images around 1200 × 800 px for work entries.
- Update the date in `src/app/sitemap.ts` and the footer when publishing a new
  version.

## Validation

```bash
npm run lint
npm run typecheck
npm run build
```

The site intentionally uses Server Components only, plain CSS, and no UI or
animation libraries.

## Deployment

The production site is hosted by Vercel, deployed automatically from the
GitHub `main` branch, and connected to the domain through Cloudflare DNS. See
[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for the complete setup, publishing
workflow, and troubleshooting notes.
