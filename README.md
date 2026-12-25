# Cleaning company sample website

A static site for pitching local cleaning businesses. The business name, prices and contact details are samples.

- `docs/config.js`: name, phone, WhatsApp, city, prices, services, ZIP codes
- `docs/index.html`: page and colors
- `docs/img`: photos, plus `share.jpg`, the picture shown when the link is shared
- Link preview text and address: the `og:` tags at the top of `docs/index.html`
- Hosting: GitHub Pages serves the `docs` folder of `main`. `Dockerfile` and `Caddyfile` are only for running it on a server instead
