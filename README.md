# Seyofi Intelligent Core: studio home page

The home page of Seyofi Intelligent Core, Hussam Seyofi's studio for company websites, business automation and AI chatbots, in Arabic and English.

**Live:** https://seyofi.github.io/seyofi-intelligent-core/

![Portfolio section](img/mizan.webp)
<!-- Screenshot placeholder: replace with a full-page screenshot of the hero, e.g. docs/hero.png -->

## What is on the page

- An animated 3D hero drawn in plain WebGL
- What the studio builds: systems, apps, websites and stores, AI features
- A filterable portfolio of the studio's own products ([Mizan](https://github.com/seyofi/mizan), [Daftar](https://github.com/seyofi/daftar)) and its concept sites, each labelled as a concept where it is one
- How the work runs, FAQ and a contact form that opens a ready message in WhatsApp or e-mail (the page stores nothing)

## How it is built

Static HTML, CSS and JavaScript with no build step and no libraries. Arabic and English with full right-to-left support. Respects reduced-motion settings.

```bash
python -m http.server 8000   # then open http://localhost:8000
```

Font: IBM Plex Sans Arabic, SIL Open Font License (`fonts/OFL.txt`).

© 2026 Seyofi Intelligent Core
