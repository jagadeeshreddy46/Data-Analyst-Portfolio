# M Jagadeeswarreddy — Data Analyst Portfolio

A premium, responsive portfolio website for a Data Analyst / Business Intelligence profile, built with plain HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step — it runs by opening `index.html`.

## 1. Portfolio overview

- **Hero** with animated role text, availability badge, sample profile photo and floating analytics cards
- **About** with introduction, internship mention and info cards
- **Skills** grouped into four categories with clean chips
- **Experience** timeline (ApexPlanet Software Pvt. Ltd. internship + portfolio repo link)
- **Projects** — 4 cards with sample screenshots, GitHub / Live Demo buttons where real links exist, and a detail modal
- **Interactive analytics** — Chart.js dashboard with clearly labelled *sample* data, a date-range selector and KPI cards
- **Education, Certifications, Resume download, Contact form** with validation and a mailto fallback
- **Dark / light theme** switcher (saved in `localStorage`), GSAP scroll reveals with CSS fallback, reduced-motion support

## 2. Technologies used

- HTML5, CSS3, Vanilla JavaScript (ES6)
- [Chart.js](https://www.chartjs.org/) — interactive sample dashboard
- [GSAP + ScrollTrigger](https://gsap.com/) — scroll animations (graceful CSS fallback)
- [Lucide Icons](https://lucide.dev/) — icon set
- Google Fonts — Sora (headings) + Inter (body)

## 3. Folder structure

```text
data-analyst-portfolio/
├── index.html
├── README.md
├── .gitignore
├── robots.txt
├── sitemap.xml
├── css/
│   ├── style.css          # design tokens + all components
│   ├── responsive.css     # breakpoints
│   └── animations.css     # keyframes, reveals, reduced-motion
├── js/
│   ├── main.js            # boot, skills, navbar, modals, scroll-spy
│   ├── projects.js        # project data + cards + modal
│   ├── animations.js      # reveals, typing, particles, cursor
│   ├── charts.js          # Chart.js sample dashboard
│   ├── contact.js         # validation + mailto fallback
│   └── theme.js           # dark/light theme with persistence
├── assets/
│   ├── images/            # profile.jpg, about.jpg, hero-background.jpg
│   ├── projects/          # 4 sample dashboard screenshots
│   ├── certificates/      # 2 sample certificate images
│   ├── icons/             # logo.png (also used as favicon)
│   └── documents/         # resume.pdf (placeholder)
└── tools/
    └── generate_assets.py # script that created the sample images (optional)
```

## 4. How to run locally

- Double-click `index.html`, **or**
- Serve the folder (recommended so charts and fonts load smoothly):
  - VS Code: install the *Live Server* extension → "Go Live"
  - Terminal: `python3 -m http.server 8080` then open http://localhost:8080

## 5. How to replace the profile image

1. Replace `assets/images/profile.jpg` (hero photo, square crop works best) and `assets/images/about.jpg` (about section, portrait).
2. Keep the same filenames — no code change needed.
3. Current photos are **sample stock photos** and are not you. Replace them before sharing the site.

## 6. How to replace project screenshots

1. Replace files in `assets/projects/` — keep the same names:
   - `amazon-dashboard.png` · `hr-attrition.png` · `chocolate-sales.png` · `exam-helper.png`
2. The current images are generated **sample mock-ups** marked "SAMPLE IMAGE". Drop in your real dashboard exports and the watermark disappears.
3. Recommended export: 1280×720 (16:9).

## 7. How to replace certificate images

1. Replace `assets/certificates/power-bi.png` and `assets/certificates/python-data-science.png` with scans of your real certificates (same filenames).
2. Update the issuing-organization text in `index.html` (search for "Issuing organization") once verified — do not leave it blank forever.
3. Current images are **sample placeholders** and clearly marked as such.

## 8. How to replace the resume PDF

Replace `assets/documents/resume.pdf` with your real resume, keeping the filename. The current file is a **one-page placeholder** that says so inside. Both download buttons ("Download Resume" in the hero/nav and "Download My Resume") point at this path.

## 9. How to update project information

Open `js/projects.js` — every project lives in the `PROJECTS` array at the top of the file. Edit the `title`, `description`, `tech`, `features`, `image`, and set `github` / `demo` to a real URL or `null`. Cards and the detail modal update automatically. Skills are edited the same way in the `SKILLS` array in `js/main.js`.

## 10. How to configure the contact form

Right now the form **validates input and opens the visitor's email client** (mailto) with everything prefilled — it never shows a fake "sent" message.

To send directly from the page instead, use EmailJS:

1. Create a free account at [emailjs.com](https://www.emailjs.com/) and add an email service + template (variables: `from_name`, `from_email`, `subject`, `message`).
2. Add before the other scripts in `index.html`:
   `<script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>`
3. In `js/contact.js`, replace the `mailto` block in the submit handler with:
   ```js
   emailjs.init("YOUR_PUBLIC_KEY");
   emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
     from_name: name, from_email: email, subject: subject, message: message,
   }).then(() => {
     status.textContent = "Message sent successfully!";
     status.classList.add("success");
     form.reset();
   }).catch(() => {
     status.textContent = "Something went wrong — please email me directly.";
     status.classList.add("error");
   });
   ```

## 11. How to change colors and themes

All colors are CSS custom properties at the top of `css/style.css`:

- Dark palette under `[data-theme="dark"]`, light palette under `[data-theme="light"]`.
- Change `--accent` / `--accent-2` (and `--glow`) in both blocks to re-brand the whole site.
- Sample chart colors live in `js/charts.js` (the `colors` arrays) — keep them in sync with your new accents.

The chosen theme persists via `localStorage` (key `mj-portfolio-theme`).

## 12. How to deploy

**GitHub Pages**

1. Create a new repository, e.g. `jagadeeshreddy46.github.io` (or any repo).
2. Commit and push this folder's contents to the repo root:
   ```bash
   git init && git add . && git commit -m "Portfolio"
   git remote add origin https://github.com/<user>/<repo>.git
   git push -u origin main
   ```
3. Repo → Settings → Pages → Source: *Deploy from a branch* → `main` / root. Your site appears at `https://<user>.github.io/<repo>/`.

**Netlify**

1. Go to [app.netlify.com](https://app.netlify.com/) → **Add new site → Deploy manually**.
2. Drag and drop this folder (or connect the Git repo; no build command needed, publish directory is the root).

After deploying, put your real URL into `sitemap.xml` and the Open Graph tags in `index.html`.

---

## Sample files you must replace

| File | What it is now |
|---|---|
| `assets/images/profile.jpg`, `assets/images/about.jpg` | Stock sample photos (not you) |
| `assets/images/hero-background.jpg` | Generated abstract background (keep or replace) |
| `assets/projects/*.png` (4 files) | Generated mock-ups marked "SAMPLE IMAGE" |
| `assets/certificates/*.png` (2 files) | Generated certificate mock-ups marked "SAMPLE IMAGE" |
| `assets/documents/resume.pdf` | Placeholder PDF saying it is not your real resume |
| `assets/icons/logo.png` | Generated "MJ" mark (fine to keep) |
| `sitemap.xml` | Contains `https://example.com` — set your real domain |
