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

## Deploying to Vercel

Vercel can't use the local SQLite file or `media/` folder, so production uses Postgres and Vercel Blob:

1. In the Vercel project, **Storage → Create**: add a **Neon** Postgres database and a **Blob** store, both connected
   to the project. They set `DATABASE_URL`/`POSTGRES_URL` and `BLOB_READ_WRITE_TOKEN`.
2. Under **Settings → Environment Variables**, add `PAYLOAD_SECRET`.
3. Deploy. On first start the app runs the migrations in `migrations/` to create the tables.
4. Load the content once from your machine, using the production values (from `vercel env pull` or the dashboard):

   ```sh
   DATABASE_URL=postgres://... BLOB_READ_WRITE_TOKEN=... PAYLOAD_SECRET=... npm run migrate
   DATABASE_URL=postgres://... BLOB_READ_WRITE_TOKEN=... PAYLOAD_SECRET=... npm run seed
   ```

After changing the schema in `payload/`, run `npm run payload migrate:create` with a Postgres `DATABASE_URL` and
commit the new file in `migrations/`. Local SQLite development doesn't need migrations.

## Where content lives

- **Pages → Home → Sections**: one block per section of the page (hero carousel, intro text, image and text,
  statistics, client logos, cards, icon grid, news cards, call to action). Sections can be reordered, removed
  or added. A hero carousel placed first becomes the page header.
- **Globals → Header**: logo, menu (links, dropdowns, mega menu columns) and language flags.
- **Globals → Footer**: offices, LinkedIn, legal links, certifications, documents, copyright.

Every link field is optional; items without a link render as plain text/buttons.

After changing the schema in `payload/`, run `npm run generate:types` (and `npm run generate:importmap`
if you add admin components).
