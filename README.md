# Dark Gallery — personal artist portfolio

A dependency-free HTML/CSS/JS portfolio for acrylic paintings. No build process, no paid fonts, no analytics, no checkout or pricing. The gallery includes ten blank artwork frames and a keyboard-accessible lightbox. No actual artwork photos are included.

## Preview
Open index.html directly in your browser, or run:
```bash
python3 -m http.server 8000
```
Then visit http://localhost:8000.

## Personalize
1. Copy your ten optimized JPEG photos into images/ as 01.jpg through 10.jpg (or change the paths in artworks.js).
2. In artworks.js, replace the placeholder titles, confirm dates and medium, add dimensions such as "16 × 20 in.", and optionally add descriptions and alt text. Adjust aspect to match each original. Set featuredId to the work you want on the home section.
3. Add your real Instagram URL and optionally a public contact email in artworks.js. Keep them blank if you prefer.
4. Edit index.html for your name, short biography, introductory wording, and page metadata. The current biography and artistic direction are suggested copy.
5. You can add or remove artworks in the array; the gallery count and lightbox update automatically.
6. Change CSS variables at the top of style.css to customize the dark palette.

## Publish on GitHub Pages (free)
Create a **public** repository named art-portfolio in your own personal GitHub account (not a work account).
Extract this ZIP, then from the dark-gallery-starter folder run:

```bash
git init
git add .
git commit -m "Launch my artist portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/art-portfolio.git
git push -u origin main
```

In the repo on GitHub: Settings → Pages → Build and deployment → Deploy from a branch → main → / (root) → Save.
Your default site URL will be https://YOUR_USERNAME.github.io/art-portfolio/.
If you add or update artwork, commit and push again. GitHub automatically republishes the site.

Docs: https://docs.github.com/en/pages/quickstart

The free GitHub Pages portfolio is intended for showcasing your personal artwork, not operating an online store. This template does not include sales functionality. Public repositories and website images can be downloaded; use web-sized images and keep full-resolution originals private.
