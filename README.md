# MMR Coding Services website

Next.js site, exported as plain files.

- `npm install`, then `npm run dev` and open http://localhost:3000
- `npm run build` writes the finished site to `out/`.
- Every push to `main` is built and published by Cloudflare (Workers project `mmr-web`, settings in `wrangler.jsonc`).
- `npm run preview` serves the built site locally.

## Contact form

1. Go to https://web3forms.com, enter mmrcodingservices@gmail.com and copy the access key from the email you receive.
2. Paste it in `.env.local` after `NEXT_PUBLIC_WEB3FORMS_KEY=` and build again.
3. In Cloudflare, add the same variable under Settings > Build > Variables and secrets, then run a new build.

## Where things are

- Domain and email address: `lib/site.ts`
- Services, sample notes, codes and quiz lines: `lib/site.ts`
- Page text: `app/page.tsx`
- Colors and layout: `app/globals.css`
- Logo: `public/images/logo.svg` (header and footer), `logo.png` (Google), `og.png` (link previews). Tab and phone icons: `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`
- Photo: `IMAGE-PROMPTS.md`

## SEO

- Service page text, titles and descriptions: `lib/services.ts`. Add a page there and it appears in the sitemap and footer by itself.
- V28 code data: `scripts/build-hcc-data.mjs`. Run it when CMS publishes new mappings, then update the year in `app/hcc-v28-codes/` and `app/what-is-hcc-coding/`.
