# Sunny's Tech World — Website

Official website for **Sunny's Tech World** (Sunif "Sunny" Jagirdar, Pune, India):
DevOps / cloud training, platform consulting, and AI-infrastructure readiness.

**Live:** deployed on Netlify (free `*.netlify.app` subdomain for now).
A custom domain can be attached later in Netlify → Domain settings without rebuilding —
the site is plain static HTML/CSS/JS with no build step.

## What's inside

- `index.html` — one-page site: services, courses (filterable), free tools, proof, FAQ, contact
- `styles.css` — dark, lime/cyan design system, responsive, reduced-motion aware
- `app.js` — course filter, path finder, AI setup sizer, cloud readiness check
- `netlify.toml` — publish config + security/cache headers
- `404.html` — custom not-found page
- Contact form uses **Netlify Forms** (`data-netlify="true"`) — submissions appear in
  Netlify dashboard → Forms. No backend needed.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

Connected to Netlify via GitHub: every push to `main` auto-deploys.
Manual alternative: drag this folder into Netlify → Sites → "Deploy manually".

## Later: custom domain + business email

1. Buy a domain (e.g. `sunnystechworld.in`) at any registrar / cloud DNS.
2. Netlify → Domain management → Add custom domain → follow the DNS records shown.
3. For email on that domain: Zoho Mail free tier or Cloudflare Email Routing (forwarding).
4. Update the contact email + `og:` tags in `index.html`, push, done.

## Honesty note

Sunny's Tech World is an independent training & consulting practice.
AI hardware guidance is vendor-neutral; procurement routes through authorised
distributors. No partner status is claimed that is not held.
