# MediStock — Next.js Frontend

Next.js 14 (App Router) + TypeScript + Tailwind, styled in a shadcn/ui-like pattern
(small composable primitives in `components/ui/`). This matches the stack in the
Primed Pharmacy job ad: React/Next.js, Tailwind, component-driven UI, TypeScript.

## Setup

```bash
cd frontend
npm install
npm run dev
# open http://localhost:3000
```

Make sure the Laravel backend is running at `http://127.0.0.1:8000` first (see
`backend/README.md`) — this app calls it directly via axios (`lib/api.ts`).

If you want to point at a different API URL, create `.env.local`:
```
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

## Structure

```
app/
  layout.tsx       - root layout
  page.tsx          - main screen: search/filter, table, modal form
  globals.css       - Tailwind + CSS variables
components/
  MedicineTable.tsx - list view with status badges (expired / low stock / ok)
  MedicineForm.tsx  - create/edit form with 422 validation error display
  Modal.tsx         - simple modal wrapper
  ui/               - Button, Input, Badge (shadcn-style primitives)
lib/
  api.ts            - axios calls to the Laravel API
  types.ts          - shared TypeScript types
```

## Real shadcn/ui

I hand-rolled `components/ui/*` to keep this dependency-light and easy to read for
practice. If you want the real thing (closer to what the job ad asks for), run:

```bash
npx shadcn@latest init
npx shadcn@latest add button input badge dialog
```
then swap the imports in `MedicineForm.tsx` / `MedicineTable.tsx` / `Modal.tsx` over
to the generated components — a good exercise in itself.

## Things worth practicing before the exam

- App Router conventions: this page is a **client component** (`'use client'`) because
  it uses state/effects — be ready to explain when you'd use a **server component**
  instead (e.g. fetching the initial list server-side, passing it down as props).
- Controlled form state + basic client-side + server-side (422) validation.
- Debounced search (see the `setTimeout` in `page.tsx`).
- Try converting `page.tsx`'s initial fetch into a server component with a client
  child for interactivity — a very common Next.js interview topic.
- Try adding pagination controls using the `last_page`/`current_page` from the API.
