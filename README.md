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

The default build uses Vinext and produces a Cloudflare Workers server in `dist/server` and browser assets in `dist/client`. Standard Next.js development and build scripts are also available as `next:dev`, `next:build` and `next:start`.

## Database and configuration

See [SETUP.md](SETUP.md) for Supabase setup, content management, authentication settings and deployment notes. Database policies are in [the SQL migration](supabase/migrations/001_godson_cms.sql).

Private environment files, administrator passwords, secret API keys, installed dependencies and generated build output are excluded from Git. Supabase credentials and content are configured separately from the source repository.

The 12K+ planting counter is labelled as a **future target**, not a verified achieved total. Dates and publisher details in the press archive are based on the supplied clippings.
