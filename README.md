# Floral Design Studio Booking Website: "In Season" Starter

A finished booking website for a small floral design studio that meets people about weddings, tables and single bunches, ready to make your own with Claude Code and publish on Hostinger.
It ships as **Posy & Thistle**, a fictional floral design studio in Collingwood, Melbourne (Australia/Melbourne, AUD, en-AU).

The month decides. The first screen is the current month, set as wide as the page, with the flowers that are really in season growing through its letters. Press another month and they sink while the next ones come up. The same twelve lists draw a chart of the whole year, choose the tied bouquet and start the booking note. What is booked is a consultation or a session at the bench, never flowers.

- **First screen**: twelve months to press, and thirty-two photographed stems, cut out so that they can stand between the letters. The page opens on the present month.
- **The year chart**: every flower the owner lists, on one line from its first month to its last. The chosen month is a lit column.
- **Tied**: a bouquet for each season, as tall as the screen, beside the names of exactly what is in it.
- **Three sizes of work**: a ceremony, a table and a jam jar, each shown at its own size.
- **Budget notes**: plain advice on where the money goes, with the flowers standing in the sentences.
- **Online booking**: One booking is one consultation or one session at the bench, with one florist, for one client or couple. It is never an order for flowers. A day and time, contact details, an optional note and an emailed 6-digit code; requests wait for the owner to confirm them.
- **The owner dashboard** at `/admin/`: consultations, services and prices, hours and closures, email health, and the website's own text, pictures and brand colour.

**The look.** Butter yellow, stem green and one poppy red, as flat fields with square corners. Vidaloka, a strong Didone, with Anek Latin for reading, narrowed where twelve words share a row. Photographed flowers, never drawn ones.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine) **2.0.1** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then see it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser. Nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in [`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your business. Claude edits a short list of files (name, city, words, colours); the booking system, the dashboard and the layout stay as they are.

Services, prices, lengths, hours and contact details are **not** code: you set them in the dashboard once the booking backend is connected.

**Nothing is invented.** The page says plainly that a talk or a session is booked and that the flowers are priced afterwards, in writing. It claims no awards, reviews, years, number of weddings or venues. Add only what is true for you.

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you exactly what is left for you to do (your dashboard login and the two email secrets). Full steps: the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in Hostinger. The Resend key lives only in Supabase's Edge Function secrets.

**Currency.** Prices show in the business's own currency and locale (AUD, en-AU here). A new database starts at USD / en-US: set yours in the dashboard → Business before you open bookings.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it (Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## The sample services

| Service | Length | Buffer after | Price |
|---|---|---|---|
| Wedding Flowers Consultation | 60 min | 15 min | free |
| Event Flowers Consultation | 45 min | 15 min | free |
| One-Off Bouquet Chat | 20 min | 10 min | free |
| Table Trial | 90 min | 30 min | $180 |
| Arrange It With Me | 90 min | 30 min | $140 |

Hours: Tuesday 08:00–16:00 · Wednesday 08:00–16:00 · Thursday 08:00–16:00 · Saturday 09:00–13:00. Times every 30 minutes, 24 hours' notice, up to 90 days ahead.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The business name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and pictures |
| `src/content/words.ts` | The booking window's words (what a booking is called, the steps, the button) and its shape |
| `src/styles/tokens.css` | The design's colours, type and spacing in one file; [`DESIGN.md`](DESIGN.md) explains the system |
| `src/components/` | The website's sections; `src/components/booking/` is the booking flow |
| `src/lib/preset.ts` | The sample services and hours used by preview mode and offered in a new dashboard |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data, used only by `dev:demo` / `build:demo` |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md`, `photos.provenance.json`, `provenance/` | Where every picture comes from and what you may do with it |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5433
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed: see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi). The pictures and typefaces keep their own terms, listed in [`ASSETS.md`](ASSETS.md) and [`PHOTOS.md`](PHOTOS.md).
