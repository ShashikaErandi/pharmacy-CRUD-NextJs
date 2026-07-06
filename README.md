# MediStock — Pharmacy Inventory CRUD (Practice Project)

A practice project built to mirror the **Primed Pharmacy Full Stack Software Engineer**
job ad: **Next.js (App Router) + Tailwind (shadcn-style components)** on the frontend,
**Laravel (Eloquent, migrations, events, queues, API design)** on the backend.

It's a simple pharmacy medicine inventory manager: list, search/filter, create, edit,
and delete medicines, with expiry and low-stock status indicators.

## Folders

```
backend/    Laravel API files (drop into a fresh `composer create-project laravel/laravel`)
frontend/   Full Next.js + TypeScript + Tailwind app (runs as-is with `npm install && npm run dev`)
```

Each folder has its own README with exact setup steps. Quick order of operations:

1. Set up `backend/` first (Laravel), get `php artisan serve` running on port 8000.
2. Set up `frontend/` (Next.js), get `npm run dev` running on port 3000.
3. Open `http://localhost:3000` — it talks to the Laravel API automatically.

## What this covers vs. the job ad

| JD requirement | Where it shows up |
|---|---|
| React / Next.js (App Router) | `frontend/app/page.tsx` — client component with hooks, App Router structure |
| shadcn/ui, Tailwind, component-driven UI | `frontend/components/ui/*` (Button, Input, Badge) + Tailwind config |
| Laravel, Eloquent, migrations, API design | `backend/app/Models/Medicine.php`, migration, `apiResource` routes |
| Queues, events, background jobs | `backend/app/Events/MedicineCreated.php` + queued listener |
| Relational DB / normalised schema | Single `medicines` table here — see "stretch goals" below for a normalised version |
| AI-assisted dev workflow | You already used Claude to scaffold this — be ready to talk through what you'd double-check by hand |
| Git hygiene, testing | Not included by default — see stretch goals |

## Stretch goals (worth trying before the exam)

These map to things called out as "nice to have" or implied by "full stack delivery"
in the ad — good territory for interview follow-up questions:

- **Normalise the schema**: split `category` and `manufacturer` into their own tables
  with foreign keys, instead of plain strings. Practice `hasMany`/`belongsTo`.
- **Add auth**: Laravel Sanctum + a login screen, protect the API routes.
- **State machine**: add a `status` field to Medicine (`draft` → `active` →
  `discontinued`) and practice validating allowed transitions — echoes the "approval
  gating / state machines" line in the ad.
- **Testing**: a Laravel Feature test hitting each endpoint (`php artisan make:test`),
  and a Playwright test driving the Next.js UI end-to-end.
- **Server components**: convert the initial medicine list fetch in `page.tsx` to a
  React Server Component, keeping only the form/table interactivity client-side.
- **Pagination UI**: the API already paginates (`Medicine::paginate(10)`) — wire up
  next/prev controls in the frontend.

## Interview talking points

Since this is a healthcare-adjacent role, be ready to discuss things a pharmacy
system would care about beyond plain CRUD: audit trails (who changed a stock level
and when), soft deletes vs hard deletes for regulatory record-keeping, and validation
around things like expiry dates and controlled substance handling. You don't need to
build all of this — just be able to talk through the tradeoffs.
