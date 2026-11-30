# Harish S Portfolio

An Astro static portfolio with semantic HTML, CSS-led motion, accessible technology tabs, responsive layouts, structured person data, Open Graph and Twitter metadata, and a printable résumé page. No UI framework or animation library is required.

## Run locally

Install dependencies with Node.js v22.12.0 or newer on a supported even-numbered release (Astro does not support odd-numbered Node releases):

```sh
npm install
npm run dev
```

Create a `.env` from `.env.example` and fill in the actual site origin and professional profile URLs before a production build. Do not leave `SITE_URL` pointed at a placeholder: Astro uses it for absolute canonical and social URLs, the sitemap integration uses it for sitemap entries, and `/robots.txt` will advertise that sitemap. Without `SITE_URL`, the site still builds locally, but canonical and sitemap output is omitted.

```sh
npm run build
npm run preview
```

Deploy the generated `dist/` directory to any static host. The contact form prepares an email draft in the visitor’s mail app; it does not send form data to a server.

## GitHub Pages

Pushing to `main` builds and deploys the site to [https://harish401.github.io/porfolio/](https://harish401.github.io/porfolio/) using the workflow in `.github/workflows/deploy.yml`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The workflow supplies the canonical site origin during its build.

## Portfolio media

The hero, About, Experience, and personal sections use separate supplied images. A muted video between the hero and About is scrubbed by scroll position, with a poster for reduced-motion and loading fallback. See [`public/images/harish/README.md`](public/images/harish/README.md) for the asset map.

## Content and links

Edit `src/data/portfolio.ts` for profile, experience, technologies, and work categories. Project examples are deliberately high-level and do not claim client names or confidential outcomes. `PUBLIC_LINKEDIN_URL` and `PUBLIC_GITHUB_URL` appear in the contact area and Person structured data only when set.
