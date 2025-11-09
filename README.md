# HTML proofreading helper

This small tool extracts visible text from `index.html` and runs the `write-good` style linter on it.

Usage

1. Install dependencies:

```powershell
npm install
```

2. Run the proof script:

```powershell
npm run proof
```

What it does

- Removes `script`, `style`, and `noscript` elements
- Extracts visible text nodes under `body`
- Runs `write-good` on each text node and prints suggestions with a brief context

Next steps (optional)

- Integrate with an editor extension for live feedback (e.g., a VS Code task or extension)
- Use `retext` or `languagetool` for more comprehensive grammar checks

---

## Publishing on GitHub Pages

You can host this static site for free using GitHub Pages. There are two ways:

### Option A — User/Organization Site (recommended if this is your main homepage)

- Repository name must be exactly `<your-username>.github.io`.
- The site will be served at: `https://<your-username>.github.io/`.
- Put the site files at the repository root (as they are in this project).

### Option B — Project Site

- Use any repository name (e.g., `coffee-and-chips`).
- The site will be served at: `https://<your-username>.github.io/coffee-and-chips/`.
- This project uses relative links and a small loader that rewrites `data-href`/`data-src` based on depth, so it works fine under a project path without changes.

### Steps to publish

1) Create a new repository on GitHub (either `<username>.github.io` or a project repo).

2) Initialize git locally (if not already), commit, and push to the GitHub repository.

3) Enable Pages in GitHub: Repository → Settings → Pages → Source: "Deploy from a branch"; Branch: `main` (root). Save and wait 1–2 minutes.

4) Visit the published URL. Navigate into a couple of subpages (e.g., `projects/pi-hat` and `projects/ideas`) and ensure the header/footer fragments load and the Projects dropdown works.

### Custom domain (optional)

1) Add your domain in Settings → Pages (e.g., `projects.example.com`).

2) Create a DNS `CNAME` record pointing to `<username>.github.io`.

3) After validation, enforce HTTPS. GitHub will place a `CNAME` file automatically, or you can add one manually with the domain name.

### Notes

- No Jekyll needed. If you add folders that start with `_`, create an empty `.nojekyll` file in the repository root.
- A `404.html` is already present and will be served automatically for unknown paths.
- Giscus comments on `projects/ideas/index.html` need real `data-repo*` values from https://giscus.app/ to go live.
