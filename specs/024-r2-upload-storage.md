# Spec 024 — Cloudflare R2 for CMS uploads

**Status:** proposed  
**Owner:** collaborator  
**Depends on:** Spec 016 (upload collections), Spec 023 (hero carousel)

## Goal

Store Payload upload files in a private Cloudflare R2 bucket so the homepage carousel (and any Media or Documents files) still load on Vercel. Local disk is only the fallback when the R2 keys are absent.

The head-teacher demo needs three things on the live site: `/admin`, carousel pictures that come from the CMS, and an Android push when a new Year 3 notice is saved with **Send push**. Push uses the existing VAPID keys. It does not use R2.

## Why

Production already renders approved hero slides from Neon. On 18 Dec 2026 the homepage asked for:

- `/api/hero-slides/file/wide-landscape-large.jpg`
- `/api/hero-slides/file/tall-portrait-large.jpg`

Those URLs returned HTTP 500 with `{"errors":[{"message":"Something went wrong."}]}`. Payload’s file handler returns that body when the file is missing from `upload.staticDir`. `/hero-slides`, `/media`, and `/documents` are gitignored. Vercel’s disk does not keep files written in `/admin`.

## Acceptance criteria

- [ ] Optional env, read only through `lib/env-values.ts` (names also in `.env.example`): `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`. `R2_PUBLIC_URL` stays unused.
- [ ] If any of the four values is missing, `hero-slides`, `media`, and `documents` keep local disk. CI and a machine without keys still build.
- [ ] If all four are set, `@payloadcms/storage-s3` at the same version as `payload` (3.96.0) serves those three collections from R2. Endpoint `https://<R2_ACCOUNT_ID>.r2.cloudflarestorage.com`, region `auto`.
- [ ] Do not set `disablePayloadAccessControl`. File URLs stay `/api/<collection>/file/<filename>` so a hidden or unapproved hero slide is not public, and `img-src 'self'` still allows the pictures.
- [ ] The object key is the filename already stored in Neon, so the two live carousel rows do not need new URLs.
- [ ] `pnpm upload:r2` uploads each `hero-slides` file from `hero-slides/<filename>` or `docs/hero-carousel-samples/<filename>`. If `media/` or `documents/` has files, upload those the same way. Skip a file that is already in the bucket. Print filenames only, never keys or secrets.
- [ ] A test asserts: incomplete R2 env leaves storage off; complete env enables `hero-slides`, `media`, and `documents` and leaves Payload access control on.
- [ ] `pnpm typecheck` and `pnpm lint` pass.

## Out of scope

- A public R2 URL or a custom domain for the bucket.
- A different store (Vercel Blob, Neon object storage).
- Marking the rest of Spec 016 done. Classes, events, notices, and news are already in the app and have no files of their own.
- Welsh localization.
- Reading or committing `.env.local` or Vercel secret values.

## Head-teacher laptop (after this spec is implemented and pulled)

Type the secrets yourself. Do not commit `.env.local`. `git status` must not list it.

### 1. Pull

```bash
git pull
pnpm install
```

### 2. Create the bucket (once)

1. [Cloudflare dashboard](https://dash.cloudflare.com) → **R2 Object Storage** → **Create bucket**.
2. Name it `albert-school-cms`. Leave it private. Do not add a public domain.
3. On the R2 overview page, copy the **Account ID**.
4. **Manage R2 API tokens** → **Create API token**.
5. Permission: **Object Read & Write**, limited to `albert-school-cms`.
6. Copy the **Access Key ID** and the **Secret Access Key**. The secret is shown once.

### 3. `.env.local`

Keep the existing Neon, `PAYLOAD_SECRET`, and VAPID lines. Add these four. No quotes.

```bash
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=albert-school-cms
```

### 4. Copy files into the bucket

The five carousel pictures are in `docs/hero-carousel-samples/` (drawings, not photographs of real children). `media/` and `documents/` had no files when this spec was written; the script still checks those folders.

```bash
pnpm upload:r2
```

Expect `wide-landscape-large.jpg` and `tall-portrait-large.jpg` among the names printed.

### 5. Vercel

Project **albert-school-webapp** → **Settings** → **Environment Variables**. Add the same four names for **Production** and **Preview**, same values as `.env.local`, no quotes. Then **Deployments** → **Redeploy** Production. Saving the variables does not update the running site until that redeploy is green.

### 6. Check

- `https://albert-school-webapp.vercel.app/api/hero-slides/file/wide-landscape-large.jpg` returns the picture, not JSON.
- `/` shows that picture, then the tall portrait, whole and centered on the hero green.
- `/admin` → **Hero slides** still shows **Show** / **Hide**.

## Demo (about 5 minutes)

Phone: Android Chrome. Allow notifications for Chrome.

1. **CMS.** Laptop: `/admin`. Show **Hero slides** and **Notices**.
2. **Carousel from CMS.** Open `/`. The pictures are the slides set to **Show**. Set one to **Hide**, refresh `/`, and it leaves the carousel.
3. **Push.** Phone: `/classes/year-3` → **Get notifications for Year 3** → Allow. Laptop: `/admin` → **Notices** → a **new** notice (one that does not already have **Push sent** filled in). Title such as “Demo notice for Year 3”, one sentence of body, class **Year 3**, tick **Send push**, Save. The phone shows the notification. Tap it to open the class page.

If **Get notifications** is disabled, `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, and `VAPID_SUBJECT` are missing on Vercel. Add those three and redeploy. They are separate from the R2 keys.

## Notes

- Do not upload pupil photos unless the school already has consent (Spec 023).
- Restart `next dev` after saving the R2 lines so Payload picks them up.
