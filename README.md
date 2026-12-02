# Opia homepage (Next.js + Payload CMS)

## Setup

```sh
npm install
cp .env.example .env     # then set PAYLOAD_SECRET to a long random string
npm run seed             # loads the homepage content and images into Payload
npm run dev
```

- Site: http://localhost:3000
- CMS: http://localhost:3000/admin (create the first user on first visit)

Content is stored in SQLite (`payload.db`) and uploads in `media/`; both are git-ignored.
`npm run seed -- --reset` deletes all pages and media and reloads the original content.

## Where content lives

- **Pages → Home → Sections**: one block per section of the page (hero carousel, intro text, image and text,
  statistics, client logos, cards, icon grid, news cards, call to action). Sections can be reordered, removed
  or added. A hero carousel placed first becomes the page header.
- **Globals → Header**: logo, menu (links, dropdowns, mega menu columns) and language flags.
- **Globals → Footer**: offices, LinkedIn, legal links, certifications, documents, copyright.

Every link field is optional; items without a link render as plain text/buttons.

After changing the schema in `payload/`, run `npm run generate:types` (and `npm run generate:importmap`
if you add admin components).
