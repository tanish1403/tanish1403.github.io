# Tanish Jain — Personal Portfolio

A clean, professional, recruiter-friendly portfolio website built with **pure HTML + CSS + Vanilla JavaScript** — zero build step, zero dependencies, deployable anywhere for free.

## ✨ Features

- **Detector-viewport hero**: drifting oriented bounding boxes on a canvas, and the visitor's cursor gets its own detection box (paused off-screen, static with reduced motion)
- Section order: About → Experience → Work → Research → Skills → Contact
- **Experience timeline** as keyboard-accessible tabs (arrow keys, Home/End)
- **Selected work**: three flagship case studies shown large, plus a filterable, searchable grid
- **Project case-study dialog** with image gallery, full-screen lightbox and previous/next project
- **Research**: filter papers by status, one-click "Copy citation"
- **Skills**: click a tool to see which projects and roles used it
- **Command palette**: press Ctrl K / ⌘K (or /) to jump to sections, projects, papers and actions
- Light / dark theme (persisted), scroll progress bar, active-section nav, fully responsive

---

## 🚀 Running Locally

No build step needed — just open `index.html` in a browser, or serve it with any static server:

```bash
# Option 1: Python (built into most systems)
python -m http.server 8080
# → http://localhost:8080

# Option 2: Node.js npx serve
npx serve .
# → http://localhost:3000

# Option 3: VS Code Live Server extension
# Right-click index.html → "Open with Live Server"
```

---

## 📦 Deploying to GitHub Pages

### Method 1 — GitHub Actions (Recommended, automatic on push to `main`)

1. Push the project to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Source**, select **GitHub Actions**.
4. Push to `main` — the workflow at `.github/workflows/deploy.yml` will automatically deploy the site.

> The workflow deploys the **repo root** directly — no build needed.

### Method 2 — Manual Deploy from Branch

1. Go to **Settings → Pages**.
2. Under **Source**, choose **Deploy from a branch**.
3. Select **main** branch, **/ (root)** folder.
4. Click Save — GitHub Pages will serve your site automatically.

---

## 📝 Customising Content

All content lives in the **data arrays at the top of `script.js`**:

| Array | What it controls |
|---|---|
| `PROJECTS` | Project cards, modal details, metrics, tech stack |
| `PUBLICATIONS` | Research paper citations |
| `AWARDS` | Achievement cards |
| `SKILLS` | Skill badge groups |
| `CERTS` | Certification cards |
| `EXPERIENCE` | Experience timeline tabs |
| `FEATURED` | Which 3 projects are shown large, and their lead image |
| `NOW` | Phrases for the hero's "Currently working on" line |
| `SKILL_ALIASES` | Extra terms used to match a skill to projects |

Edit values there — no build, no JSX, changes take effect immediately on refresh.

---

## 🖼️ Adding Project Images

Place project screenshots in:
```
public/
  projects/
    ship-detection/cover.png, SCCOS.png, 6a13d38d-be4a-44ed-9300-bbebaefc3a5d.png, af417654-c086-45c8-aa49-c8b1dd72aa96_page-0001.jpg
    liver-segmentation/cover.png, FlowDiagram.png, ...
    neuralflow/NF1.png, NF2.png, NF3.png, cover.png
    android-camera-isp/ISP_1.png, ISP_2.png
    face-attendance/FR1.png, FR2.png, FR3.png
    heart-disease/HD_1.png, output.png
    query-engine/demo.jpg
  profile.jpg      ← already present
  resume.pdf       ← already present
```

Image paths in `script.js` already point to `public/projects/<folder>/<file>`.
These are served directly by GitHub Pages since `public/` is just a regular folder in the repo root.


---

## 📄 Adding Your Resume

Place your resume PDF at **`resume.pdf`** in the root. The "Download Résumé" button links to it.

---

## 🛠️ Tech Stack

- **HTML5** — semantic structure, accessibility
- **CSS** — custom properties (CSS vars), dark mode, responsive grid
- **Vanilla JavaScript** — dynamic rendering, modal system, filters
- Inline SVG icon sprite
- **Google Fonts**: Bricolage Grotesque, Instrument Sans, DM Mono
