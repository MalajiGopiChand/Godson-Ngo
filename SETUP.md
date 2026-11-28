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

The 12K+ planting figure represents plants planted, based on the organisation’s supplied total. The public counter and environmental service page use this wording.

The administrator email is now godsonministriesap@gmail.com. It uses the privately supplied password and retains the existing administrator identity and membership.

The Supabase MCP server is installed globally and authenticated through OAuth. `codex mcp list` verifies its enabled OAuth state. Supabase and Supabase Postgres Best Practices skills are installed for the next turn.


## Google reviews

The homepage and /reviews are ready for genuine Google reviews. Until the exact listing is connected they show an invitation, without invented ratings or testimonials. In Admin → Google Reviews, publish the exact Place ID and Google listing / write-review links. Add GOOGLE_PLACES_API_KEY privately to the hosting environment; enable Places API (New) in the key’s Google Cloud project and restrict the key to that API. Google Maps Platform billing and quotas apply; configure spending alerts and appropriate quotas before enabling it. GOOGLE_PLACE_ID may alternatively be set in the server environment. Never use a NEXT_PUBLIC_ name for the key.

The API fetches fresh content without storing or caching Google review text. A visitor sees up to four Google-selected reviews on the homepage and up to five on /reviews, with original author attribution, source links, and all star values retained. The full review history is on Google. The review button opens Google’s own authenticated review form; this website does not submit reviews on a visitor’s behalf. Google controls publication, moderation, and which reviews its Places API returns.

References: https://developers.google.com/maps/documentation/places/web-service/place-details and https://developers.google.com/maps/documentation/places/web-service/policies. The official attribution SVG is from Google’s Google Maps attribution asset pack.

## Security protection

Vercel’s project firewall is enabled. A custom deny rule blocks .env, .git, WordPress admin/login, and XML-RPC probes; it was verified in the active firewall configuration. Runtime security headers prevent content sniffing, object embeds and framing, restrict browser device permissions, and use a strict referrer policy. Supabase authorization and private media controls remain in force. Hosting-provider firewall rules apply only to that provider; they must be configured separately for a Hostinger deployment.

## Hostinger deployment

Use a Hostinger Node.js Web App on a supported existing plan, with framework **Next.js**, Node.js **22**, repository root `.`, build script **build**, and output directory **.next**. The runtime command is `npm start`; it binds to `0.0.0.0` and respects the host's PORT environment variable. The default build and start commands use Next.js regardless of `DEPLOY_TARGET`. The `hostinger:build` and `hostinger:start` aliases remain valid. The previous Sites workflow is available as `sites:build` and `sites:start`.

Set the Supabase public URL/key and `NEXT_PUBLIC_SITE_URL` in the Hostinger application environment before building. Use the Hostinger application's actual HTTPS origin for the site URL. The local secret key and admin password are not deployment environment variables. Google reviews have the separate optional configuration described above. A shared static/PHP `public_html` upload cannot run this site's private admin, session refresh, or API routes.

The official Hostinger CLI can deploy the pushed GitHub branch or a source archive. Local account links under `.hostinger/` and all `.env*` files are excluded from the source repository. Hostinger account sign-in and an available Node.js hosting slot are required. Prefer a temporary Hostinger subdomain for the initial verification before switching an existing live domain.

Hostinger compatibility: `hostinger:build` uses `next build --webpack`, and the Next config is `next.config.mjs`. This avoids Next.js 16.3.3+ native Turbopack requirements on older Hostinger glibc build hosts. The Vercel build keeps its own existing command.

## Search visibility

The approved public-page titles and descriptions are in `lib/seo-defaults.json`.
Published CMS search fields override these defaults for editable pages and services;
the homepage uses Admin → SEO Settings. `scripts/update-seo.mjs` applies the approved
titles to existing content while preserving unrelated drafts. Run it privately with
`node --env-file=.env.local scripts/update-seo.mjs` when applying this update elsewhere.

Public pages include canonical URLs, Open Graph and Twitter metadata. The root
includes Organisation structured data and the supplied Google verification meta tag.
The supplied verification TXT record is also present in Hostinger DNS. In Google
Search Console, complete Verify and submit `https://godsonsocialservicesociety.org/sitemap.xml`.
Publishing verification tokens does not itself confirm Google has accepted ownership
or indexed the pages. Administrator and recovery pages remain excluded from indexing.
