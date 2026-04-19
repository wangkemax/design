# Feiliks Web App — UI kit

Ops console for Feiliks supply-chain operators. Navy/red brand, Linear-adjacent clean/minimal density, bilingual-capable.

## Screens
- **Overview** — daily dashboard: metrics, region throughput, activity, active lanes.
- **Shipment detail** — single-lane trace, key figures, timeline, cargo manifest.
- **Warehouses** — China + SEA map + certifications + all-facilities table.
- **Carbon** — ESG/sustainability performance, pathway contribution, customer reconciliation, case studies.

## Files
- `index.html` — mount + sidebar routing (persisted to localStorage).
- `Sidebar.jsx`, `Topbar.jsx` — chrome.
- `Primitives.jsx` — Card, Button, MetricCard, StatusPill, Tag.
- `Overview.jsx`, `ShipmentDetail.jsx`, `Warehouses.jsx`, `Carbon.jsx` — pages.
- `app.css` — layered styles on top of the root tokens.

Click the sidebar to switch screens. All data is mocked/static.
