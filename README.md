# Portfolio

The source of [git-muhammad-sadique-i987.github.io/portfolio](https://git-muhammad-sadique-i987.github.io/portfolio/), a one-page portfolio of case studies, client write-ups, labs and certifications. The full write-ups live on the [projects wiki](https://github.com/git-muhammad-sadique-i987/projects/wiki/Welcome-to-My-GitHub-Wiki), and this site links to them.

## How it is built

- [Astro](https://astro.build), static output, no client-side JavaScript.
- Every word on the page lives in `src/data/site.ts`, so content changes never touch the layout.
- Colours and type follow the brand tokens: navy `#002145`, blue `#027cff`, amber `#f9a318`, Montserrat for headings and Source Sans 3 for body text.
- A push to `main` builds and deploys to GitHub Pages through `.github/workflows/deploy.yml`.

## Run it locally

```bash
npm install
npm run dev
```

## Moving to a custom domain

1. Add `public/CNAME` containing the domain.
2. In `astro.config.mjs`, set `site` to the domain and remove `base`.
3. Point the domain's DNS at GitHub Pages and set the domain under the repository's Pages settings.
