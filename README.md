# Nihar Reddy Gopidi — Portfolio Website

A professional, recruiter-ready portfolio built with pure HTML, CSS, and JavaScript. No build tools, no frameworks, no dependencies — just open `index.html` in any browser or deploy directly to GitHub Pages.

---

## File Structure

```
.
├── index.html    # Single-page application markup (all sections)
├── style.css     # All styles — dark theme, animations, responsive layout
├── script.js     # Navbar, mobile menu, scroll reveal, typed text, counters
└── README.md     # This file
```

---

## Running Locally

Simply open `index.html` in any modern browser:

```bash
# macOS
open index.html

# Windows (PowerShell or Command Prompt)
start index.html

# Linux
xdg-open index.html
```

Or serve with any static file server for a more accurate preview:

```bash
# Python 3
python -m http.server 8080

# Node.js (npx, no install needed)
npx serve .

# VS Code: install the "Live Server" extension and click "Go Live"
```

---

## Deploying to GitHub Pages

### Option A — Deploy from the `main` branch (simplest)

1. Create a new **public** GitHub repository named `<your-username>.github.io`  
   (e.g., `Niharreddy.github.io`) for a root portfolio URL, **or** any other name for a project page.

2. Initialize git and push all files:

   ```bash
   cd "C:\work\New folder"
   git init
   git add index.html style.css script.js README.md
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/Niharreddy/<repo-name>.git
   git push -u origin main
   ```

3. In the repository on GitHub:
   - Go to **Settings** → **Pages**
   - Under **Source**, select **Deploy from a branch**
   - Choose branch: `main`, folder: `/ (root)`
   - Click **Save**

4. GitHub will provide a URL — typically:
   - `https://Niharreddy.github.io/` (if repo is named `Niharreddy.github.io`)
   - `https://Niharreddy.github.io/<repo-name>/` (for project-named repos)

Your site is live within ~60 seconds.

---

### Option B — Deploy with GitHub Actions (CI/CD)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy Portfolio

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/configure-pages@v4
      - uses: actions/upload-pages-artifact@v3
        with:
          path: '.'
      - id: deployment
        uses: actions/deploy-pages@v4
```

Then in **Settings → Pages**, set the source to **GitHub Actions**.

---

## Customization Guide

### Updating Content

All content lives in `index.html`. Each section is clearly commented:

| Section    | HTML comment       |
|------------|--------------------|
| Hero       | `<!-- HERO -->`        |
| About      | `<!-- ABOUT -->`       |
| Skills     | `<!-- SKILLS -->`      |
| Experience | `<!-- EXPERIENCE -->`  |
| Projects   | `<!-- PROJECTS -->`    |
| Education  | `<!-- EDUCATION -->`   |
| Contact    | `<!-- CONTACT -->`     |

### Adding a Real Profile Photo

Replace the initials avatar in the `#hero` section:

```html
<!-- Find this in the hero-content div and replace the .avatar block -->
<img
  src="assets/profile.jpg"
  alt="Nihar Reddy Gopidi"
  class="avatar-photo"
  width="120"
  height="120"
/>
```

Then add to `style.css`:

```css
.avatar-photo {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 0 0 4px var(--bg-primary), 0 0 0 6px var(--border-default);
}
```

### Adding a New Project

Copy one of the existing `<article class="project-card">` blocks in the Projects section and update:
- `id` on the `<h3>` (e.g., `proj4-title`)
- `aria-labelledby` on the `<article>`
- The GitHub link `href`
- Title, description, and tech stack tags

### Changing Colors

Edit CSS custom properties at the top of `style.css`:

```css
:root {
  --accent-blue:  #58a6ff;  /* Primary accent — links, headings */
  --accent-teal:  #64ffda;  /* Secondary accent — highlights    */
  --bg-primary:   #0d1117;  /* Main background                  */
  --bg-secondary: #161b22;  /* Alternating section background   */
}
```

### Adding a Downloadable Resume

1. Place your PDF at `assets/resume.pdf`
2. Add a download button to the hero or navbar:

```html
<a href="assets/resume.pdf" download="Nihar_Reddy_Gopidi_Resume.pdf" class="btn btn-secondary">
  Download Resume
</a>
```

---

## Browser Support

| Browser         | Support |
|-----------------|---------|
| Chrome 90+      | Full    |
| Firefox 88+     | Full    |
| Safari 14+      | Full    |
| Edge 90+        | Full    |
| IE 11           | Not supported (uses CSS custom properties, IntersectionObserver) |

---

## Performance Notes

- Zero JavaScript dependencies — no npm, no bundler
- Google Fonts loaded with `preconnect` for minimal render-blocking
- All animations use CSS `transform` and `opacity` (GPU-accelerated)
- IntersectionObserver replaces scroll-event listeners (no jank)
- `will-change` is intentionally omitted to avoid unnecessary compositing layers
- Respects `prefers-reduced-motion` for accessibility

---

## Contact

**Nihar Reddy Gopidi**  
gopidiniharreddy@gmail.com  
+1 (615) 522-3011  
[linkedin.com/in/nihar-gopidi](https://www.linkedin.com/in/nihar-gopidi/)  
[github.com/Niharreddy](https://github.com/Niharreddy)
