// @ts-check
import { defineConfig } from 'astro/config';

// Served from GitHub Pages under /portfolio until a custom domain is attached.
// With a domain: set site to it, drop base, and add public/CNAME.
export default defineConfig({
  site: 'https://git-muhammad-sadique-i987.github.io',
  base: '/portfolio',
});
