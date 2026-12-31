# Kabeer Chaturvedi's portfolio

The site at [kabeerchaturvedi.com](https://kabeerchaturvedi.com), built with Next.js and React.

## Run it

Needs Node 20.9 or newer (`nvm use` reads the version from `.nvmrc`).

```sh
npm install
npm run dev
```

Then open http://localhost:3000.

## Change it

- `src/content.ts` holds the English wording, links, jobs, projects and technologies.
- `title` and `description` in `src/content.ts` are what search results show. `src/components/StructuredData.tsx` repeats the main facts for search engines, so keep it to what the page says. A new page also goes in `src/app/sitemap.ts`.
- `src/translations/` holds Hindi, Spanish, French and German. Each line pairs an English sentence with its translation, so change both. A sentence without a translation stays in English, and `npm run build` lists it.
- `src/app/[[...lang]]/page.tsx` is the page, and `src/app/globals.css` is its look.
- `src/components/HeroPhoto.tsx` and `scatter.ts` draw the opening photo, which flies together from small pieces. The light and dark colours are at the top of `src/app/globals.css`.
- `src/components/Philosophy.tsx` and `lattice.ts` draw the floating words.
- `public/images/` holds each photo in the sizes the site uses. To change the portrait, replace `kabeer-chaturvedi.jpg` and its `-160`, `-480` and `-800` versions. `kabeer-chaturvedi-share.jpg` (1200 × 630) is the preview for shared links.
- `public/audio/evening-ride.m4a` is the background music, made for this site from generated sounds, so it needs no licence. To use another track, put the file in `public/audio/` and change `music` in `src/content.ts`. Only publish music you have the rights to.
- `public/images/iphone.webp` is cut out of [a photo by Ka Kit Pang](https://commons.wikimedia.org/wiki/File:IPhone_15_pro.png), licensed [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The cut-out keeps that licence, and the credit in the page footer has to stay while the picture is used.
- `analyticsToken` in `src/content.ts` is the site token from [Cloudflare Web Analytics](https://dash.cloudflare.com/?to=/:account/web-analytics), where the visitor numbers are. Leave it empty to count nothing.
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
