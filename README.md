# Godson-Ngo

Website and private administration system for **Godson Social Service Society**.

## Features

- Responsive public website with the official logo, community photographs and animated impact counters.
- About Us, services, Adarana Old Age Home, Children's Home, gallery and press archive.
- Searchable archive of 30 newspaper reports with original Telugu clippings.
- Support, volunteer and contact enquiries through WhatsApp.
- Supabase administrator login, content drafts, publication controls, protected uploads and activity logs.
- Instagram, Facebook and LinkedIn profile links.

## Run locally

Requires Node.js 22.13 or later.

```sh
npm install
```

Copy `.env.example` to `.env.local` and fill in your Supabase project configuration privately, then run:

```sh
npm run dev
```

The development website opens at `http://127.0.0.1:5173`. The private login is at `/admin/login`.

## Build and verify

```sh
npm run typecheck
npm test
npm run build
```

The default build runs Next.js with Webpack and produces `.next`; `npm start` runs the Node.js production server. These defaults do not depend on `DEPLOY_TARGET`. The previous Sites/Vinext workflow is available explicitly through `sites:build` and `sites:start`. Standard Next.js development and build scripts are also available as `next:dev`, `next:build` and `next:start`.

## Deploy to Vercel

Import this repository with the project root set to `.`. The committed `vercel.json` selects Next.js, runs `npm run next:build`, and uses `.next` as the output directory. The default `npm run build` also always produces a Next.js build. Node.js is restricted to the tested 22.x release line.

Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `NEXT_PUBLIC_SITE_URL` in Vercel's environment settings before deploying. Set the site URL to your deployment's public origin. The Supabase secret key is only needed by local provisioning/import scripts; the website does not need it in Vercel. Keep all `.env.local` files out of Git.

To verify the Vercel build locally, run `npm run next:build` and check that `.next/routes-manifest.json` exists. Pushing to `main` triggers a new deployment when this GitHub repository is connected to a Vercel project.

## Deploy to Hostinger

Follow [HOSTINGER.md](HOSTINGER.md) when uploading the GitHub ZIP in hPanel. Select Node.js 22, build script `build`, and output directory `.next`. Both `build` and the compatible alias `hostinger:build` use Webpack and a self-contained JavaScript config to avoid the incompatible native Turbopack/config-transpilation path.

## Database and configuration

See [SETUP.md](SETUP.md) for Supabase setup, content management, authentication settings and deployment notes. Database policies are in [the SQL migration](supabase/migrations/001_godson_cms.sql).

Private environment files, administrator passwords, secret API keys, installed dependencies and generated build output are excluded from Git. Supabase credentials and content are configured separately from the source repository.

The 12K+ planting counter records plants planted, based on the organisation’s supplied total. Dates and publisher details in the press archive are based on the supplied clippings.
