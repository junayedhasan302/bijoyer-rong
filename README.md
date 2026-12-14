# বিজয়ের রঙে — Bijoyer Rong 🇧🇩

**Bangladesh Victory Day Creative Studio | 16 December 1971**

A production-ready digital celebration and interactive design platform built with **Next.js App Router**, **Tailwind CSS**, **Fabric.js**, **Framer Motion**, and **jsPDF**. Create personalized Victory Day greeting cards, upload your own photographs, customize 120+ structured templates and 12 verified historical infographics, and export high-resolution PNG, JPG, and PDF designs directly in your browser.

---

## Key Features

- **Cinematic Hero & Victory Day Countdown:** Full-screen atmospheric hero with waving national flag, pulsing red sun, Bangladesh map silhouette, and live `Asia/Dhaka` countdown (automatically switching to `"শুভ বিজয় দিবস"` on 16 December and a commemorative state afterward).
- **120+ Structured JSON Templates:** Distributed evenly across 20 categories and 6 standard dimensions (`1080×1080`, `1080×1350`, `1080×1920`, `1200×630`, `1640×624`, `1200×1600`) with search, category/format filters, sorting, favorites, recently viewed, and quick preview.
- **Interactive Fabric.js Design Studio (`/studio`):**
  - Client-side photo uploads (JPG, PNG, WEBP) with drag-and-drop, circle/rounded masks, square crop, opacity, and rotation.
  - Bengali & English typography (`Hind Siliguri`, `Noto Serif Bengali`, `Noto Sans Bengali`, `Inter`) with font size, color, alignment, and shadow controls.
  - Built-in SVG graphics library (National Flag, Red Sun, Map Silhouette, National Martyrs' Memorial, Shapla, Gold Borders, Ribbons).
  - Layer management (reorder, lock/unlock, duplicate, delete) + 30-step Undo/Redo + keyboard shortcuts + local draft persistence.
- **Interactive Infographic Creator (`/infographics`):** 12 historically verified Liberation War infographics with inline text/color editing, direct HD PNG/PDF export, and full studio editing.
- **Historical Storytelling & Wishes (`/history`, `/wishes`):** Verified timeline (1952–1971) with source citations, interactive Bangladesh map, dignified tribute wall, and customizable Bengali wishes & quotes.
- **Client-Side Privacy:** All photo processing and canvas exports run locally in the browser; no personal images are uploaded to external servers.

---

## Installation & Local Development

```bash
git clone <your-repo-url>
cd bijoyer-rong
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## Editor Architecture

- `components/editor/DesignStudio.jsx`: Dynamically imports `fabric` on the client side, manages the canvas lifecycle, 30-step JSON undo/redo history stack, keyboard shortcuts (`Ctrl+Z`, `Ctrl+Y`, `Ctrl+D`, `Delete`, Arrow nudge), mobile slide-up drawers, and `localStorage` draft persistence.
- `lib/canvas/templateToFabric.js`: Converts JSON template and infographic schemas into editable Fabric.js objects (`Textbox`, `Rect`, `Circle`, SVG `Group`, `imagePlaceholder`).
- `lib/export/canvasExport.js`: Resets viewport zoom to `1:1` and discards selection handles before exporting exact-dimension `PNG`, `High-Res PNG (2×)`, `JPG`, and `PDF` (via `jsPDF`).

---

## Template JSON Structure

Templates are defined in `data/templates/templates.js` using layout blueprints from `data/templates/layoutBlueprints.js`:

```json
{
  "id": "tpl-001",
  "title": "শুভ বিজয় দিবস",
  "category": "বিজয় দিবসের শুভেচ্ছা",
  "format": "Square",
  "width": 1080,
  "height": 1080,
  "background": { "type": "gradient", "color": "#071A15", "gradientTo": "#003B2D" },
  "elements": [
    { "id": "sun-main", "type": "circle", "x": 540, "y": 389, "radius": 227, "fill": "#E11D32" },
    { "id": "headline-1", "type": "text", "text": "শুভ বিজয় দিবস", "fontFamily": "Noto Serif Bengali", "fontSize": 89, "fill": "#FFFDF7" }
  ]
}
```

---

## Deployment (Vercel)

1. Push the repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com) or run `vercel --prod`.
3. No environment variables or external database credentials are required.
