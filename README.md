# LJ Catering — Event Operations Demo

Responsive catering booking website and event-operations dashboard.

## Dashboards and workflow

- **Customer:** submits event type, schedule, guest count, budget, venue/contact, menu and service preferences, beverages, décor, dietary/allergy needs, accessibility, venue facilities, and additional instructions. Customers see their request status, manager updates, and can submit seven-part feedback after completion.
- **Manager:** searchable and filterable event queue, booking status actions, full customer brief, staffing and coordinator assignment, menu quantities, décor/setup plan, rental equipment, supplier/procurement notes, quotes, deposits/payments, event run sheet, customer next steps, internal notes, and an event-specific team handover chat.
- **Admin:** business overview, quote pipeline, active event totals, satisfaction averages across food, décor, staff, punctuality, communication, value and overall experience. Admin sees individual customer ratings/suggestions and can export a CSV report. Rating details are not rendered in the customer or manager views.

## Demo limitations and privacy

This is a static front-end demo. Data is kept in the current browser's `localStorage`; it does not sync across devices and has no server, accounts, or authentication. The role selector is for previewing screens, **not a security boundary**: anyone who can use the browser can switch views or inspect local data. Do not collect real customer or sensitive information this way. For production, move records to a secured backend, authenticate staff, enforce role-based authorization server-side, and protect personal data and exports.

Open `index.html` directly or publish with GitHub Pages for a front-end demonstration.
