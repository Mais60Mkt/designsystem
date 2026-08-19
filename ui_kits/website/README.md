# Mais60 Website UI Kit

Hi-fi, click-through recreation of the mais60saude.com.br homepage and adjacent flows, built from the attached Figma pseudocode.

## Screens
- **Home** — hero slider, three pillar tiles (Assistência / Tecnologia / Educação), services card with 8 disciplines + no-limit claim, "Cuide da sua saúde" band, 5 unit cards, Google reviews row, footer.
- **Agendar Consulta** — 4-step scheduler (dados → unidade → horário → confirmação).
- **Contato** — message form with direct contacts aside.
- **Unidade detail** — opened from a unit card on the homepage.

## Files
- `index.html` — mounts the React app; persists current route in localStorage.
- `Primitives.jsx` — shared data (`M60_UNITS`, `M60_PHONE`), Lucide-style icons, colored social.
- `Header.jsx` — utility bar + main nav + CTA.
- `Footer.jsx` — four-column footer + copyright strip.
- `Home.jsx` — Hero, PillarTiles, ServicesBlock, CuideBand, UnitsSection, ReviewsSection, WhatsFab.
- `Schedule.jsx` — SchedulePage, ContactPage, UnitDetailPage.
- `styles.css` — kit-local classes; tokens come from the root `colors_and_type.css`.

Designed at **1290px content width** (page canvas 1920; 315px side padding normalized to 40px for a more responsive preview).
