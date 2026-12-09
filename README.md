<img src="assets/icon.svg" width="64" height="64" alt="">

# davydautech

My personal site, at [davydautech.org](https://davydautech.org). Built with [Astro](https://astro.build).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run stats    # refresh src/data/stats.json from GitHub (needs `gh` or GITHUB_TOKEN)
```

Pushes to `main` deploy to production on Vercel; other branches get preview deployments.

Everything the site says is in `src/data/`: `profile.ts` for me and my work, `projects.ts` for
projects, `stats.json` for GitHub activity (counts only, no repository names).

The home page is `src/pages/index.astro` (the desk). Two earlier design directions are kept
under `/v/paper` and `/v/instrument` for now.
