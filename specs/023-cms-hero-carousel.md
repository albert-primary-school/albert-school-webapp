# Spec 023 — CMS-managed hero carousel

**Status:** done  
**Owner:** collaborator  
**Depends on:** Spec 010 (hero carousel), Spec 015 (Payload `/admin`)

## Goal

Let an admin (the head teacher’s CMS role) upload many homepage carousel pictures and choose **Show** or **Hide** for each one. Pictures stay whole and centered. Leftover space uses the existing hero green so nothing is cropped or stretched.

## Acceptance criteria

- [x] `hero-slides` upload collection in `/admin` (JPEG, PNG, or WebP). Not the shared Media library, so a hidden file is not public.
- [x] Fields: alt text (required), caption (slide dots), sort order, **Approved for the public website** (checkbox), **Show on homepage** (`show` | `hide`, default **Hide**).
- [x] The list shows **Show on homepage** beside the picture name, and an admin can switch Show/Hide from that column without deleting the file.
- [x] A slide set to **Show** without the approval checkbox is saved as **Hide**.
- [x] Access: admin only for create, update, and delete. Editors and teachers cannot change the carousel. Anonymous visitors can read slides set to **Show** that are also approved.
- [x] On upload, Sharp (wired through Payload) honours camera rotation and, when the long side is over 2400px, shrinks with `fit: inside` and no enlargement. The file is not cropped, padded, or stretched.
- [x] The homepage loads slides set to **Show** and approved. Each one uses `object-fit: contain` and `object-position: center` on the hero green (`#0f5c2c`), in the area below the frosted header so the header does not cover the picture.
- [x] If none are set to **Show**, the four illustrated scenes from Spec 010 still rotate (`object-fit: cover`).
- [x] Saving or deleting a slide refreshes `/` on the next visit.
- [x] `docs/hero-carousel-samples/` holds five illustrated pictures (drawn characters, not photographs of real children): wide large, wide small, tall large, tall small, and square medium, plus a short README for the USB demo.
- [x] `pnpm typecheck` and `pnpm lint` pass.

## Out of scope

- Cloudflare R2 wiring. Production file serving for this collection is Spec 024. Until that is in place, uploads stay on local disk.
- Downloading photographs of real children from the internet.
- Editors or teachers managing the carousel.
- Welsh localization.

## Notes

- Spec 010 left real photography out until there was a CMS confirmation step. The approval checkbox is that step. Help text tells staff not to upload pupil photos unless the school already has consent.
- The hero is short and wide on a desktop and taller on a phone. One crop cannot fill both without cutting heads, so the public render never crops.
