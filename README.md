# Personal Portfolio

A minimal, editorial portfolio site built with **Vite**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production bundle to dist/
npm run preview  # preview the production build locally
npm run lint
```

## Personalizing the site

All identity-level content lives in two files:

- `src/data/siteConfig.ts` — name, initials, email, social links, custom domain URL, résumé path, current availability line.
- `src/data/siteContent.ts` — hero copy, about paragraphs, focus pillars, projects, and timeline entries.

Other useful entry points:

- `index.html` — `<title>`, meta description, canonical URL, and Open Graph / Twitter card tags. Replace every `https://yourdomain.com` reference with your final domain.
- `public/robots.txt` and `public/sitemap.xml` — update the `https://yourdomain.com` host.
- `public/favicon.svg` — initials-based favicon you can swap or restyle.
- `public/resume.pdf` — drop your résumé here so the `Résumé` link works.
- `public/og.png` — 1200×630 social preview image referenced by Open Graph / Twitter meta.

## Deploying to a custom domain

The output of `npm run build` is a fully static site in `dist/`. Any static host works; below are the simplest paths.

### Vercel

1. Push this folder to a GitHub repository.
2. Import the repo at [vercel.com/new](https://vercel.com/new) (framework preset: **Vite**).
3. In **Project Settings → Domains**, add your custom domain.
4. At your DNS provider, add the records Vercel shows you:
   - Apex (`yourdomain.com`): `A` record to Vercel's apex IP.
   - `www`: `CNAME` to `cname.vercel-dns.com`.
5. Vercel issues a TLS certificate automatically once DNS resolves.

### Netlify

1. Push to GitHub, then **Add new site → Import an existing project** at [app.netlify.com](https://app.netlify.com/).
2. Build command: `npm run build`. Publish directory: `dist`.
3. **Site settings → Domain management → Add a domain** and follow the DNS instructions (`A` for apex, `CNAME www` to `<your-site>.netlify.app`).

### Cloudflare Pages

1. **Workers & Pages → Create application → Pages → Connect to Git**.
2. Build command: `npm run build`. Build output: `dist`.
3. Under **Custom domains**, add your domain — if your DNS is already on Cloudflare it is wired up in one click.

### GitHub Pages (with a custom domain)

1. Build locally: `npm run build`.
2. Publish the contents of `dist/` to the `gh-pages` branch (e.g. via the `gh-pages` npm package).
3. In the repo: **Settings → Pages → Custom domain**, then add a `CNAME` record (`www`) or `ALIAS/ANAME` (apex) at your DNS provider.

## Project structure

```
src/
  components/
    Footer.tsx
    Navbar.tsx
    ProjectCard.tsx
    Timeline.tsx
  data/
    siteConfig.ts      ← identity, contact, domain
    siteContent.ts     ← bio, pillars, projects, timeline
  types/
    content.ts
  App.tsx
  index.css            ← Tailwind + palette + font config
  main.tsx
public/
  favicon.svg
  robots.txt
  sitemap.xml
  (resume.pdf, og.png) ← optional, drop your own files here
index.html             ← SEO + Open Graph tags
```
