# Kabeer Chaturvedi's portfolio

The site at [kabeerchaturvedi.com](https://kabeerchaturvedi.com), built with Next.js, React and Three.js.

## Run it

Needs Node 20.9 or newer (`nvm use` reads the version from `.nvmrc`).

```sh
npm install
npm run dev
```

Then open http://localhost:3000.

## Change it

- `src/content.ts` holds all the wording, links, jobs, projects and technologies.
- `src/app/page.tsx` is the page, and `src/app/globals.css` is its look.
- `src/components/Blocks.tsx` is the 3D "KC" in the hero. `src/components/monogram.ts` is the grid the letters are drawn on.
- `public/` holds images, icons and the `CNAME` file for the domain.

## Check it

```sh
npm run lint
npm run typecheck
npm run build
npm test
```

`npm test` checks the built site in `out/`, so build first.

## Publish it

```sh
npm run deploy
```

This builds the site, checks it and pushes it to the `gh-pages` branch, which GitHub Pages serves. Merging to `master` does not publish.
