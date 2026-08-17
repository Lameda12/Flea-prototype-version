# BGC Flea

A secondhand marketplace for expats in BGC / Manila. Weekend MVP: browse a public
feed of listings, post something to sell, and contact the seller by email.
No auth, no chat, no payments — just a feed, a form, and an inbox.

## Setup

**1. Install dependencies**

```bash
npm install
```

**2. Create a Supabase project and run the schema**

Create a project at [supabase.com](https://supabase.com), then open the SQL
editor and paste the contents of `supabase/schema.sql`. Run it once — it
creates the `listings` and `interests` tables, enables Row Level Security,
and creates the public `listing-images` storage bucket.

**3. Set up Resend**

Create a free account at [resend.com](https://resend.com) and grab an API
key. For local testing you can send from `onboarding@resend.dev` without
verifying a domain.

**4. Configure environment variables**

```bash
cp .env.local.example .env.local
```

Fill in `.env.local` with your Supabase project URL, anon key, and service
role key (Project Settings → API), plus your Resend API key and from
address.

**5. (Optional) Seed some listings, then run the app**

```bash
npm run seed   # inserts the 12 placeholder listings in data/seed.json
npm run dev    # http://localhost:3000
```

## How it works

- **`/`** — public feed of listings. Server component, reads directly from
  Supabase. Filter by category chip, neighbourhood, or search by title.
- **`/listing/[id]`** — listing detail with a photo stack and an "I want
  this" button. Submitting the dialog inserts a row into `interests` and
  emails the seller (via Resend) with the buyer's email and message. The
  seller's email is never sent to the browser — the feed and detail queries
  only select the public columns, and the notification email is built and
  sent entirely server-side.
- **`/sell`** — post a listing. Uploads up to 3 photos to the
  `listing-images` Supabase Storage bucket, inserts a row into `listings`,
  and redirects to the new listing.

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS · shadcn/ui · Supabase
(Postgres, Storage, RLS) · Resend

## Project structure

```
app/
  page.tsx                 # home feed
  listing/[id]/            # listing detail + interest server action
  sell/                    # sell form + create-listing server action
components/
  ui/                      # shadcn/ui primitives
  listing-card.tsx, filters.tsx, sell-form.tsx, interest-dialog.tsx, ...
lib/
  supabase/                # server, browser, and admin (service role) clients
  types.ts, format.ts, resend.ts
supabase/schema.sql         # tables, RLS policies, storage bucket
scripts/seed.ts             # inserts data/seed.json via the service role key
data/seed.json               # 12 placeholder listings
```

## Non-goals (v2)

Auth, chat, offers, checkout/payments, profiles, saved items, i18n,
image carousels, edit/delete listings, admin tools, sort dropdown, bundles.
