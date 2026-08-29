# QlinicOS Dental — Bilingual Dental Clinic Web App

A bilingual (English / Khmer) web application for a dental clinic, inspired
by the QlinicOS marketing concept: a marketing/landing page plus a working
front-end demo of the clinic management app.

No build step, no backend — plain HTML/CSS/JS. Patient, appointment, dental
chart, and billing data are stored in the browser's `localStorage`, so the
demo is fully self-contained and works offline once loaded.

## Pages

- **`index.html`** — Marketing/landing page: hero, features, services,
  modules overview, and pricing, mirroring the QlinicOS branding.
- **`app.html`** — The clinic app demo, with a sidebar covering:
  - **Dashboard** — today's appointments, patients waiting, revenue, stats.
  - **Registration** — add / list / delete patients.
  - **Appointments** — schedule, mark completed, or cancel appointments.
  - **Dental Chart** — an interactive FDI-numbered tooth chart per patient;
    click a tooth to cycle through Healthy → Caries → Filled → Crown →
    Missing → Root Canal.
  - **AI Copilot** — a rule-based (not a live AI model) demo that turns a
    typed dictation into a structured SOAP note, clearly labelled as a demo.
  - **Billing** — build an invoice from line items, mark paid, and print.

## Language toggle

Click the **EN / ខ្មែរ** button in the top nav (landing page) or sidebar
(app demo) to switch languages. The choice is remembered in `localStorage`
and applies across both pages.

## Running locally

Just open `index.html` in a browser, or serve the folder with any static
file server, e.g.:

```bash
python3 -m http.server 8080
# then visit http://localhost:8080/index.html
```

## Notes

- Khmer text uses the "Noto Sans Khmer" web font (loaded from Google Fonts);
  it falls back to the system font if offline.
- This is a front-end demo/prototype, not a production medical records
  system — there is no server, authentication, or real AI model behind it.
