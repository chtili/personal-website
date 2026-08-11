# personal-website

Personal site showcasing engineering projects. Plain HTML/CSS/JS, no build step.

## Structure

- `index.html` — About page (home)
- `projects.html` — Projects page, cards rendered from `projects.json`
- `contact.html` — Contact page
- `styles.css` — styling (sidebar layout + shared components)
- `script.js` — renders project cards from `projects.json`
- `projects.json` — project data (edit this to add/update projects)

Each page shares the same left sidebar (name, subtitle, nav, social links) markup.

## Local preview

Open `index.html` directly in a browser, or serve the folder:

```
npx serve .
```

## Deploy

Enable GitHub Pages for this repo (Settings → Pages → deploy from `main` branch, root folder).
