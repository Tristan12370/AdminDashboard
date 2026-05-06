# Nexus — Admin Dashboard Template

A premium admin dashboard with modern aesthetic, real charts, working table with search/sort/pagination, command palette (⌘K), and a proper architecture demonstrated via mock API and state layers.

## What's Included

### Pages
- `index.html` — Dashboard overview with stat cards (with sparklines), revenue chart, donut chart, recent orders, top products
- `customers.html` — Customer table with search, status filter, sorting, pagination
- `settings.html` — Multi-tab settings (Profile, Security, Notifications, Team, Billing)

### Architecture (`js/` folder)
- `mockApi.js` — Async API simulator with realistic delays and 40+ records per resource
- `state.js` — Lightweight event-based state manager
- `components.js` — Reusable UI helpers (modals, toasts, dropdowns)
- `utils.js` — Helpers: `formatCurrency`, `formatDate`, `debounce`

## Why This Sells

Most "admin dashboard" templates are just static HTML. This one teaches buyers how to **structure** an app:
- Mock API mirrors real REST endpoints
- State layer is decoupled from UI
- Components are reusable
- Easy migration to React, Vue, or any framework

## Tech Stack

- HTML + Tailwind CSS (CDN)
- Chart.js (CDN) for analytics charts
- Vanilla JS — no build step

## Quick Start

Open `index.html` in your browser. Press `⌘K` (or `Ctrl+K`) anywhere to open the command palette.

## Migrating to a Real Backend

Replace `mockApi.js` calls with `fetch`:

```js
// Before
const customers = await mockApi.getCustomers({ page: 1 });

// After
const res = await fetch('/api/customers?page=1');
const customers = await res.json();
```

The state and component layers stay the same.

## Customization

- **Colors** — search `indigo-600` and replace
- **Logo** — change the `N` initial in the sidebar
- **Add pages** — copy `customers.html` as a template; the sidebar is the same on every page

## License

Single-use commercial license. Cannot be resold as a template.
