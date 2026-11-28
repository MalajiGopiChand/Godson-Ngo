# Upload this project to Hostinger

Download the latest main-branch ZIP from GitHub. In hPanel, replace the previous
Node.js application source with this archive; do not merge it with the old upload.
Select the extracted folder containing `package.json` as the project root.

Use these build settings:

| Setting | Value |
| --- | --- |
| Framework | Next.js |
| Node.js | 22.x |
| Package manager | npm |
| Install command, if shown | `npm ci --include=optional` |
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

After deployment, open `/`, `/reviews`, and `/admin/login`. A signed-out visit
to `/admin/dashboard` should redirect to the login page. Google reviews await
the organisation's exact listing and a privately configured Places API key.

References:
- https://www.hostinger.com/support/how-to-fix-next-js-16-turbopack-build-errors-on-hostinger/
- https://nextjs.org/docs/app/api-reference/config/next-config-js
