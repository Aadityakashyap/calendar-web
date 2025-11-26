# Calendar Web (Week View)

A responsive, week-view calendar with add events API. Calendar built with Next.js, TypeScript, Tailwind CSS, and MongoDB. Features event creation, editing, deletion, and week navigation.

## Prerequisites

- Node.js 18+
- MongoDB

## Tech

- Next.js
- TypeScript
- Tailwind CSS
- MongoDB

## Getting started

1. Clone and install:

   ```bash
   git clone "calendar-web repository"
   cd calendar-web
   npm install
   ```

2. Configure environment:

   ```bash
   cp .env.example .env
   ```

   ```env
   MONGODB_URI="your-atlas-connection-string"
   ```

3. Run development:

   ```bash
   npm run dev
   ```

   Visit http://localhost:3000

4. Build and start:
   ```
   npm run build
   npm start
   ```

## Deployment (Vercel)

1. Push repository to GitHub.
2. Import the project in Vercel dashboard.
3. Set Environment Variables:
   - `MONGODB_URI`
4. Deploy. Vercel builds Next.js automatically.

## UI & UX

We should see:

- Header with week navigation (←, Today, →)
- Week grid on larger screens
- Mobile view with collapsible dates; tap a date to expand its time slots
- Click a slot to create an event; edit and delete via EventModal

## Events API

```js
- `app/api/events/route.ts` — GET (get event from DB), POST (create event in DB)
- `app/api/events/[id]/route.ts` — PATCH (edit event in DB), DELETE (delete event in DB)
```
