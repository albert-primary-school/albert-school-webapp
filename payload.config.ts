import { postgresAdapter } from "@payloadcms/db-postgres";
import { config as loadEnv } from "dotenv";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";

import { Classes } from "./collections/Classes";
import { Documents } from "./collections/Documents";
import { Events } from "./collections/Events";
import { HeroSlides } from "./collections/HeroSlides";
import { Media } from "./collections/Media";
import { News } from "./collections/News";
import { Notices } from "./collections/Notices";
import { PushSubscriptions } from "./collections/PushSubscriptions";
import { Users } from "./collections/Users";
import { readValidatedEnv } from "./lib/env-values";
import { withExplicitPgSslMode } from "./lib/postgres-url";

// Populate process.env for Payload CLI / local scripts (.env.local is gitignored).
// Does not override vars already set (e.g. Vercel / Next).
loadEnv({ path: ".env.local" });

const env = readValidatedEnv();
const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: " · Albert Primary CMS",
    },
  },
  collections: [
    Users,
    Classes,
    Events,
    Notices,
    News,
    Media,
    Documents,
    HeroSlides,
    PushSubscriptions,
  ],
  // English only — do not enable Welsh/`cy` in this phase (Spec 015).
  secret: env.PAYLOAD_SECRET,
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: {
      connectionString: withExplicitPgSslMode(env.DATABASE_URL_POOLED),
    },
  }),
});
