# Godson Social Service Society

Responsive NGO website and private Supabase CMS, using React, Next.js App Router conventions and the Sites Vinext runtime. Standard Next.js scripts are also included.

## Open the website

- Local preview: http://127.0.0.1:5173
- Admin login: `/admin/login`
- Admin dashboard: `/admin/dashboard`
- Supabase project: https://supabase.com/dashboard/project/feoemiyoydutfepkynbr
- Administrator email: `godsonministriesap@gmail.com`

The initial password was provisioned privately from the supplied attachment. It is absent from application source. Change it in Account & Security after first login. The admin login is intentionally absent from public navigation. Knowing the URL does not grant access.

## Local development

```powershell
npm install
npm run dev
```

For standard Next.js, use `npm run next:dev`, `npm run next:build` and `npm run next:start` (port 3000).

Copy `.env.example` to `.env.local` for another checkout and fill in project values privately. `.env.local` is ignored by Git. Only the publishable key and project URL are used by the website. The secret key is needed only by local setup scripts, never for public browsing or CMS editing.

## Supabase setup

1. Run `supabase/migrations/001_godson_cms.sql` in the SQL Editor. It is safe to rerun and preserves content.
2. Run `npm run supabase:admin`. For a new account, supply `ADMIN_INITIAL_PASSWORD` privately or pipe a JSON object containing `password` to the script. It never logs the password.
3. Run `npm run supabase:seed`. This adds missing content and preserves existing edits.
4. In Authentication > URL Configuration, set the deployed website URL and allow `https://YOUR-DOMAIN/auth/callback` and `http://127.0.0.1:5173/auth/callback` for password recovery. For standard Next.js also add `http://localhost:3000/auth/callback`.
5. In Authentication > Sign In / Providers, disable new public user signups. This app has no signup page; database administrator membership is always required, even if project signups remain enabled.

The current project has been migrated, seeded and its administrator provisioned. URL Configuration and the project-wide signup setting require owner configuration in the Supabase dashboard; the supplied project API key cannot change Auth project settings.

## Manage content

The sidebar covers sliders, pages, services, Adarana Old Age Home, Children's Home, photographs, albums, news, social posts, videos, leadership, statistics, support/volunteer settings, contacts, maps, branding and SEO.

- **Save draft** stores changes privately while the published snapshot stays live.
- **Preview saved draft** opens an authenticated preview.
- **Publish changes** replaces the public snapshot immediately.
- **Unpublish** removes the item from public queries.
- Drag rows or use up/down controls to reorder.
- Gallery bulk uploads create private drafts for caption review. Individual upload controls show progress.
- JPEG, PNG, WebP and GIF are supported, with PDFs for press attachments. The limit is 10 MB per file.
- Media stays in a private bucket until its exact URL is referenced in published content.
- Replacement uploads use unique paths. Removing an image from a draft detaches it; original files are retained to avoid breaking references. Storage policies reject deletion of published media.
- Assign an album slug to each gallery item. Visitors can filter albums/categories, search and enlarge photos.
- YouTube URLs are validated and embedded using youtube-nocookie.com. Other social posts link to their original platform.
- Support, volunteer and contact forms open reviewable WhatsApp messages. No enquiry database or payment gateway is used.

The co-founder portrait appears on About Us. No name was supplied, so its editable title is “Our co-founder”. The 900+ impact figure comes from the user's request; its label and figure are editable. No invented news or testimonials are published.

## Access control

Protected server pages check the Supabase user and administrator membership. Middleware refreshes sessions and redirects signed-out users. Database and storage RLS enforce authorization independently. Anonymous users can query only the published-content view. Clients cannot assign administrator membership. A database trigger generates audit history. Optional TOTP enrollment is available; once enabled, RLS requires an AAL2 session.

Sites hosting starts owner-private. It is a private preview until its owner changes its audience. A domain such as godsonsociety.org requires separate hosting/DNS configuration; no DNS ownership or change is assumed.

## Verification

```powershell
npm run typecheck
npm test
npm run build
```

The link tests cover script URL rejection, WhatsApp encoding and YouTube validation. `scripts/verify-supabase.mjs` verifies administrator login, anonymous authorization, draft privacy, storage privacy and authenticated dashboard rendering. It creates a temporary private draft and media, then removes them. Supply the password through stdin, never command arguments.

Build, type checks, route HTTP checks and Supabase integration checks were run. Desktop and mobile browser checks verified the refreshed homepage, archive search, original clipping dialog, administrator login, CMS article editor and logout.

Rotate the secret key shared in chat before wider production use. The website does not require it at runtime.


## Press archive update

The 38 supplied image attachments were reviewed. The two duplicate clipping copies are consolidated, with the original-file mapping in `lib/press-asset-manifest.json`. There are 30 press reports, five event photographs and one archived eye-camp poster. Article summaries distinguish undated reports, archived third-party training opportunities and documented event counts. Source clippings can be enlarged in the public archive.

The 12K+ planting figure is explicitly a future planting target, not an achieved or independently verified total. Change it in Impact Statistics when verified figures are available.

The administrator email is now godsonministriesap@gmail.com. It uses the privately supplied password and retains the existing administrator identity and membership.

The Supabase MCP server is installed globally and authenticated through OAuth. `codex mcp list` verifies its enabled OAuth state. Supabase and Supabase Postgres Best Practices skills are installed for the next turn.
