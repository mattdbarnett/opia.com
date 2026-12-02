import { postgresAdapter } from "@payloadcms/db-postgres";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";
import { migrations } from "./migrations";
import { Media } from "./payload/collections/Media";
import { Pages } from "./payload/collections/Pages";
import { Users } from "./payload/collections/Users";
import { Footer } from "./payload/globals/Footer";
import { Header } from "./payload/globals/Header";

const dirname = path.dirname(fileURLToPath(import.meta.url));

// Local dev: SQLite file. Vercel: Postgres (Neon from the Vercel Marketplace sets DATABASE_URL / POSTGRES_URL).
const databaseUrl = process.env.DATABASE_URL || process.env.POSTGRES_URL || "file:./payload.db";
const usePostgres = /^postgres(ql)?:\/\//.test(databaseUrl);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
  },
  collections: [Pages, Media, Users],
  globals: [Header, Footer],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  db: usePostgres
    ? postgresAdapter({
        pool: { connectionString: databaseUrl },
        migrationDir: path.resolve(dirname, "migrations"),
        // Postgres schema changes go through migrations only (npm run payload migrate:create), never dev push.
        push: false,
        // Creates/updates the tables when the app starts in production (Vercel has no dev-mode schema push).
        prodMigrations: migrations,
      })
    : sqliteAdapter({ client: { url: databaseUrl } }),
  plugins: [
    // Vercel's filesystem is read-only, so uploads go to Vercel Blob whenever a Blob store is connected.
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
      // Admin uploads go straight from the browser to Blob, avoiding Vercel's 4.5 MB request limit.
      clientUploads: true,
    }),
  ],
  sharp,
});
