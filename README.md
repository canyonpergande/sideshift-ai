# SideShift Campaign Notification Prototype

Frontend-only prototype built with Next.js App Router, TypeScript, and Tailwind CSS.

## Routes

- `/campaign`: Campaign card + entry point to notification preferences
- `/campaign/notifications`: 3-step notification setup wizard + confirmation
- `/campaign/email-preview`: Week-in-review email preview that updates from selected preferences

## What’s Included

- Campaign-level notification preferences with validation
- Frequency options: Daily, Weekly, Monthly, Custom (1-30 day cadence)
- Configurable email sections
- Recipient multi-select + custom email add
- Summary + save flow
- Polished email-style preview with conditional sections
- Optional send-test-email toast (frontend-only)
- Local persistence via `localStorage`

## Run Locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000/campaign](http://localhost:3000/campaign).

## Key Files

- `app/campaign/page.tsx`
- `app/campaign/notifications/page.tsx`
- `app/campaign/email-preview/page.tsx`
- `components/campaign/notifications-wizard.tsx`
- `components/campaign/email-preview.tsx`
- `lib/preferences-store.tsx`
- `lib/data.ts`

## Notes for Extension

- State is centralized in `lib/preferences-store.tsx`, so swapping to API persistence is straightforward.
- Dummy data in `lib/data.ts` can be replaced by real campaign payloads later.
- Section rendering in the preview is already modular to support additional metrics blocks.
