# Gadgetpro Technology — Website

Single-page website for Gadgetpro Technology, console & controller repairs at 76 Main Rd, Muizenberg, Cape Town.

- Self-contained `index.html` (no build step)
- WhatsApp ordering and quote links (083 703 9219)
- Live open/closed status in South African time
- LocalBusiness structured data for Google

## Deploy
- **Vercel / Netlify:** import this repo, framework "Other", no build command, output directory `/`.
- **GitHub Pages:** Settings → Pages → Deploy from branch → `main` / root (needs a public repo or a paid plan).

## Features
- Repair quote builder that writes the WhatsApp message
- Parts shop with search, filters and a basket that sends one WhatsApp order
- Mobile menu, live open/closed status, LocalBusiness schema, Open Graph tags

## Before launch
- Logo and product photos currently load from the old AbuCart storage. Run
  `bash scripts/localise-images.sh` to copy them into `images/` so the site no longer depends on it
- Point the domain (e.g. gadgetprotechnology.co.za) at the host

Built by JM dev.
