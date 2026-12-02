# Upload this project to Hostinger

Upload the supplied deployment ZIP, which includes the latest local changes.
In hPanel, replace the previous
Node.js application source with this archive; do not merge it with the old upload.
Select the extracted folder containing `package.json` as the project root.

Use these build settings:

| Setting | Value |
| --- | --- |
| Framework | Next.js |
| Node.js | 22.x |
| Package manager | npm |
| Install command, if shown | `npm ci --include=dev --include=optional` |
| Build script | `build` |
| Build command, if shown | `npm run build` |
| Output directory | `.next` |
| Start command, if shown | `npm start` |

Keep these application environment variables in hPanel before rebuilding:

```text
NEXT_PUBLIC_SITE_URL=https://godsonsocialservicesociety.org
NEXT_PUBLIC_SUPABASE_URL=https://feoemiyoydutfepkynbr.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_IaLEnwcx2cQkHKP20n1rYg_QhFY6OyE
```

The default build always produces Next.js output in `.next`, even without a
`DEPLOY_TARGET` variable. `hostinger:build` and `hostinger:start` also remain valid
aliases. Keep the output directory set to `.next` with the Next.js framework.

The application uses `next.config.mjs`, which loads directly in Node.js, and
`next build --webpack`, as Hostinger recommends for Next.js 16 on its build image.
There should be no `next.config.ts` or generated `*.next.config.*` files left
from the old upload. Clear the previous deployment's build cache, if offered.

`vite.config.ts` belongs to the optional Sites/Vinext workflow. Next.js also
type-checks it, so it reads `.openai/hosting.json` only when that file exists.
The Hostinger ZIP does not require Sites metadata. Keep Output Directory set
to `.next`; no Entry File override is needed for this Next.js application.

Supabase's `@supabase/supabase-js` dependency is already included as `^2.0.0`
and its installed version is fixed by `package-lock.json`. The root `db.js`
helper reads the existing `published_content` view and is used by the public
website. It uses ES-module `import` syntax because this package has
`"type": "module"`. The administrator login uses the existing Supabase SSR
helpers for cookies and session refresh.

If Hostinger adds Supabase environment variables automatically, confirm the
two `NEXT_PUBLIC_SUPABASE_*` variable names above are present before the build.
The website does not need a secret/service-role key in its deployment.

The committed lockfile pins Next.js and all native SWC packages to 16.3.4.
Use the lockfile with a clean dependency install; do not upload local
`node_modules`, `.next`, `.env.local`, or Hostinger account state.

## Google reviews and contact map

The official review link is `https://g.page/r/CZ61kV1mW5gIEAE/review`.
Its verified Google Place ID is `ChIJj_NikA7hNToRnrWRXWZbmAg` and is included
as a code fallback, so existing published CMS settings do not need reseeding.
The contact page embeds the matching Google Maps listing, with directions,
the office address and a call link. The map does not require an API key.

For live review cards, enable **Places API (New)** in your Google Cloud project
and add `GOOGLE_PLACES_API_KEY` privately in Hostinger's Node.js environment
variables. Use a server key restricted to Places API (New); do not use a
browser/referrer-only key. Google Cloud billing may be required for API use.
Keep the key out of the ZIP, Git, and public CMS settings. The optional
`GOOGLE_PLACE_ID` environment override can use the ID above.

The carousel shows only 4- and 5-star reviews. It supports automatic sliding,
swiping, previous/next controls, pause/play, keyboard navigation and reduced
motion. It pauses on hover or interaction. Overall rating and review count
remain Google's unfiltered totals. Places API returns up to five reviews,
selected by Google, with no review pagination. All reviews remain accessible
through the Google link. Without the key, visitors see links to the real
reviews and review form; no sample reviews are published.

## Understanding the runtime log

`Ready` and `Running next.config` indicate a successful application startup.
`lsnode: no request in 300 seconds, exit.` means the Hostinger/LiteSpeed worker
was idle. It is not a Next.js build error; the hosting layer can start a new
worker for a later request. Do not add a keep-alive polling loop to the website.
If a visit actually returns an error, use the HTTP status and build/runtime
error at that time to diagnose it. PageSpeed scores are performance reports,
not deployment error messages.

After deployment, open `/`, `/contact`, `/reviews`, and `/admin/login`. A signed-out visit
to `/admin/dashboard` should redirect to the login page. If review cards do not
appear, confirm the server API key, billing, API enablement and key restrictions
in Google Cloud. The `/api/google-reviews` endpoint reports `connected`,
`not_configured` or `unavailable` without exposing credentials to visitors.

References:
- https://www.hostinger.com/support/how-to-fix-next-js-16-turbopack-build-errors-on-hostinger/
- https://nextjs.org/docs/app/api-reference/config/next-config-js
