# All work: redesigned

A redesign of the studio's **All work** screen (50 jobs across 5 clients) so a person opening it at 10 am can spot late and blocked work in under 5 seconds instead of scanning a flat list where every job looks the same.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Live demo

- Repository link: https://github.com/chetan-tomar03/frontend-assignment

- Live link: https://frontend-assignment-mu-woad.vercel.app/

## Data states

Use the **Data view** links at the bottom of the page, or pass a query string:

- Normal (50 jobs): `./`
- Empty (0 jobs): `./?mode=empty`
- Overloaded (5x — 250 jobs): `./?mode=overloaded`

## 10 am triage: the 3 questions

1. **What is already late, and how late is it?**
   - **Answered in < 5 seconds:** The summary bar puts **Overdue** first in danger red (10 jobs in the normal dataset), and the screen opens directly on the Overdue view sorted oldest-due first, then by priority. Every late row has a red left border and an explicit overdue tag (e.g., `4 days late · 16 Nov`).
2. **What is blocked or waiting on someone right now?**
   - **Answered in < 5 seconds:** **Blocked** sits right beside Overdue in amber (4 jobs in the normal dataset), with matching amber borders and tags so blocked items stand out even when not overdue. A one-line note beneath the cards flags jobs that are both overdue and blocked (overlap) and provides a one-click link to open **Client review** items (8 jobs waiting on clients).
3. **What is due today, and who owns each piece?**
   - **Answered in < 5 seconds:** **Due today** is the third card (5 open jobs), and every row surfaces full owner names (mapped from initials in `people-and-clients.json`). Working filters for **Client**, **Owner** (with role), **Status**, **Priority**, and **Search** let anyone narrow the screen immediately.

## What I removed, grouped, and moved — and why

### Removed
- **Equal visual weight across all rows:** Removed uniform styling so urgent, late, and blocked work no longer blends into routine `todo` or `done` tasks.
- **Unnecessary visual clutter:** Replaced bright/heavy badges on low-priority metadata with quiet text tags (`normal`, `low`) and subtle monospace IDs on the right so titles, due dates, and blockers lead the eye.
- **Stale starter template metadata:** Cleaned unused `"main": "app.js"` and `"directories"` fields from `package.json`.

### Grouped
- **Summary views:** Grouped the 50 items into 5 scannable views — **Overdue**, **Blocked**, **Due today**, **All open**, and **Done** — with live counts that update with every filter.
- **Time-bucketed sections in `All open`:** Grouped open work under **Overdue**, **Due today**, and **Upcoming** headings with count pills. Pagination is applied **per section** so 5x overloaded data (50 overdue items) never hides the `Due today` and `Upcoming` sections behind a single flat limit.
- **Row metadata:** Grouped `client · brand · type · owner full names` onto a single calm meta line under the title, and grouped date/status/priority/ID into a compact tag row so no information is dropped while scanning stays fast.

### Moved
- **Default view → `Overdue`:** Moved `Overdue` ahead of `Due today` and made it the default tab on load so late work is visible immediately at 10 am without an extra click.
- **Action-first hierarchy:** Moved the filter bar and summary cards to the top, directly beneath the title and `As of` date, so the user always has context and controls above the fold.
- **Done work → last card (sorted newest first):** Separated completed jobs from active work so they never distract from urgent items, while still keeping them one click away.
- **Subtle overlap & client-review notice → under summary cards:** Surfaced overlapping overdue+blocked counts and a direct shortcut to `client_review` items right where decisions happen.
- **Demo state switcher → footer:** Placed Normal / Empty / Overloaded links out of the way of the real workflow while keeping them one click away for review.

## Technical details

- **Real data preserved:** Loads `public/data/work-items.json` and `public/data/people-and-clients.json` via `import.meta.env.BASE_URL` with Vite `base: "./"`, so builds work on both root domains (Vercel/Netlify) and subpaths (GitHub Pages).
- **Light & dark themes:** Respects `prefers-color-scheme`, sets `data-theme` before first paint to avoid flicker, and persists the user's choice in `localStorage`.
- **Responsive layout:** Works on desktop and phone (`max-width: 600px`), with a balanced 3+2 mobile card grid, full-width search input, and 44px touch targets on buttons and form controls.
- **Three explicit states:** Distinguishes between an empty dataset (`?mode=empty` with a clear action to load the normal view) and filtered-out empty results (with a **Clear filters** button). Supports 5x overloaded data (250 items) smoothly with per-section pagination.
- **Accessibility:** Semantic list/section headings, `aria-pressed` summary cards, `aria-current` state links, `role="search"` filters, `role="alert"` error state, visible keyboard focus rings, and `prefers-reduced-motion` support.

## AI tools note

AI assistance (Gemini / Antigravity) was used to audit the implementation against the assignment brief, tighten accessibility and responsiveness (subpath-safe data loading, per-section pagination for 5x mode, status/priority/search filters, distinct empty states, and balanced mobile card layout), and draft this README. Review and customize this note with any other AI tools you used earlier in your commit history.
