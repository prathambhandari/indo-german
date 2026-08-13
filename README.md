# Indo-German Film Week

A Next.js website and CMS for Indo-German Film Week. The public site is generated from the same festival records editors manage in `/admin`.

## Stack

- Next.js App Router and TypeScript
- Tailwind CSS and shadcn/ui
- Prisma with Supabase Postgres
- Auth.js with email/password roles
- Zod validation and server actions

## Supabase

The CMS schema is on project `egwuznumtecvdfmedgkk` (`https://egwuznumtecvdfmedgkk.supabase.co`).

Copy `.env.example` to `.env` and set `DATABASE_URL` from **Supabase → Settings → Database → URI**. Replace `[YOUR-PASSWORD]` with the database password.

```bash
npm install
npx prisma generate
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and [http://localhost:3000/admin](http://localhost:3000/admin).

To load the sample 2026 festival (films, events, guests, admin users) after the URL is set:

```bash
npm run db:seed
```

## What editors can do

Create festival editions, films, screenings, events, people, venues, articles, and sponsors. Manage homepage hero slides (carousel timing and copy), schedule future articles, and upload media.

The schedule is built from screenings and events.

## Scripts

- `npm run dev` — local server
- `npm run db:generate` — regenerate Prisma client
- `npm run db:seed` — load the 2026 sample festival
