# 🌸 Cycle Care – PWA

A wellness Progressive Web App that calculates your menstrual cycle phase based on a fixed 28-day cycle. Built with Vanilla JavaScript, HTML, and CSS — no frameworks or libraries.

---

## 📁 Project Structure

```
cyclecare/
├── index.html              ← Main app UI
├── style.css               ← All styles (mobile-first)
├── app.js                  ← App logic + Service Worker registration
├── manifest.json           ← PWA manifest
├── sw.js                   ← Service Worker (offline support)
├── cyclecare-logo.svg      ← App logo
├── icons/
│   ├── icon-192x192.png    ← PWA icon (maskable) — YOU MUST CREATE THIS
│   └── icon-512x512.png    ← PWA icon (maskable) — YOU MUST CREATE THIS
├── README.md
├── AGENTS.md
└── .gitignore
```

---

## 🖼️ How to Create the PNG Icons

The PWA requires two PNG icons. Here is exactly how to create them:

### Step 1 — Go to PWA Builder Image Generator
👉 [https://www.pwabuilder.com/imageGenerator](https://www.pwabuilder.com/imageGenerator)

### Step 2 — Upload your logo
- Upload the file `cyclecare-logo.svg` (or `APP-ICON.png` if you have it)

### Step 3 — Download the generated icons
- It will generate all sizes automatically
- Find the `android/` folder in the download
- Grab these two files:
  - `android-launchericon-192-192.png` → rename to **`icon-192x192.png`**
  - `android-launchericon-512-512.png` → rename to **`icon-512x512.png`**

### Step 4 — Place them in your project
- Create a folder called `icons/` inside your project root
- Put both renamed PNG files inside it

✅ Your folder should look like: `icons/icon-192x192.png` and `icons/icon-512x512.png`

---

## 💻 How to Run Locally

### Option A — VS Code Live Server (Recommended)
1. Open the project folder in **VS Code**
2. Install the **Live Server** extension
3. Right-click `index.html` → **Open with Live Server**
4. Opens at `http://127.0.0.1:5500`

> The Service Worker requires localhost or HTTPS — Live Server covers this.

### Option B — Python
```bash
cd cyclecare
python -m http.server 8000
# Open http://localhost:8000
```

---

## 🚀 How to Deploy on Netlify (Recommended)

### Option 1 — Drag & Drop (Fastest, 2 minutes)
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag your entire `cyclecare/` folder onto the page
3. Netlify gives you a live HTTPS URL instantly
4. Done — your PWA is live and installable

### Option 2 — Deploy via GitHub (Recommended for submission)
1. Push your project to a **public GitHub repository**
2. Go to [https://netlify.com](https://netlify.com) → Sign up with GitHub
3. Click **"Add new site" → "Import an existing project"**
4. Select your GitHub repo
5. Leave all build settings blank (no build command needed)
6. Click **Deploy site**
7. Your site goes live at `https://your-site-name.netlify.app`

---

## 📤 How to Upload to GitHub

```bash
# 1. Initialize git in your project folder
cd cyclecare
git init

# 2. Add all files
git add .

# 3. Commit
git commit -m "Initial commit – Cycle Care PWA"

# 4. Create a new PUBLIC repo on github.com, then link it:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 5. Push
git branch -M main
git push -u origin main
```

---

## ✅ Assignment Requirements Checklist

| Requirement | Status | Details |
|---|---|---|
| Progressive Web App | ✅ | Installable, works offline |
| manifest.json | ✅ | Name, icons, theme color, display: standalone |
| sw.js (Service Worker) | ✅ | Install, activate, fetch events |
| PNG Icons 192×192 | ✅ | Maskable — see icon instructions above |
| PNG Icons 512×512 | ✅ | Maskable — see icon instructions above |
| README.md | ✅ | This file |
| AGENTS.md | ✅ | AI prompts and workflow documented |
| .gitignore | ✅ | node_modules, .env, .DS_Store excluded |
| Vanilla JS only | ✅ | No frameworks, no libraries |
| localStorage | ✅ | Saves selected date, auto-loads on refresh |
| Secure hosting (HTTPS) | ✅ | Deploy to Netlify (instructions above) |
| GitHub repository | ✅ | Public repo required for submission |

---

## ⚙️ How the App Works

1. User enters the **first day of their last period**
2. App calculates days elapsed → applies `% 28` → gets cycle day 1–28
3. Simple `if/else` assigns the phase:
   - Days 1–5 → **Menstrual** 🌙
   - Days 6–13 → **Follicular** 🌸
   - Day 14 → **Ovulation** 🔥
   - Days 15–28 → **Luteal** 🌊
4. A circular 28-day wheel highlights the current day
5. A result card shows the phase name, short message, and expandable full description
6. Date is saved to **localStorage** and auto-loaded on next visit

---

## 🛠️ Tech Stack

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, flexbox, animations
- **Vanilla JavaScript** — No frameworks
- **Canvas API** — Circular 28-day cycle wheel
- **Service Worker API** — Offline caching
- **localStorage** — Data persistence

---

*Cycle Care · WDDM 133 Project 3.1 · 2025*
