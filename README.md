# TAIH — Transdisciplinary AI Hub

Marketing site for the Transdisciplinary AI Hub at the University of Calgary.

## Deploy to GitHub Pages

```bash
# From inside this `deploy/` folder:
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin git@github.com:Marvelrex/TAIH.git
git push -u origin main
```

Then on GitHub:

1. Go to **Settings → Pages**
2. Under **Build and deployment**, set **Source** to **GitHub Actions**
3. The included workflow (`.github/workflows/pages.yml`) will deploy automatically on every push to `main`
4. Site will be live at `https://marvelrex.github.io/TAIH/`

## Local preview

Open `index.html` through any static server (the site uses ES modules & Babel standalone, so `file://` won't work):

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Structure

- `index.html` — entry point, global styles, routing
- `Header.jsx` / `Hero.jsx` / `Pillars.jsx` / `Members.jsx` / `Events.jsx` / `Sponsors.jsx` / `Footer.jsx` / `UCalgaryFooter.jsx` — page components
- `colors_and_type.css` — design tokens (UCalgary brand)
- `assets/` — logos, people photos, event imagery, sponsor logos
