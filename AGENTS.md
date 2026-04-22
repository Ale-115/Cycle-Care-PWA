# 🤖 AGENTS.md – AI Workflow Documentation

> This file documents the AI-assisted development process for the Cycle Care PWA (Project 3.1).

---

## 🧠 AI Tool Used

**Tool:** Claude (by Anthropic) – claude.ai  
**Model:** Claude Sonnet 4.6  
**Purpose:** Full-stack PWA generation from a detailed specification prompt

---

## 📋 Prompt Strategy

### Initial Prompt
The following requirements were provided to the AI in a single structured prompt:

**Core request:**  
> "Build a fully compliant Progressive Web App (PWA) that meets ALL academic requirements for a Project 3.1 submission. The app is a Cycle Phase Tracker that calculates the user's menstrual cycle phase based on a fixed 28-day cycle."

**Key specifications included in the prompt:**
- Full file list: `index.html`, `style.css`, `app.js`, `manifest.json`, `sw.js`, `README.md`, `AGENTS.md`, `.gitignore`
- Design system: colors (`#0B1956`, `#5785E7`, `#FB9EBB`), mobile-first, soft gradients
- Logic: fixed 28-day cycle, simple `if` statements, `localStorage`, modulo calculation
- PWA requirements: manifest, service worker with install/activate/fetch, offline fallback
- UI components: phase pills, date input, progress bar, result card, CTA button
- Phase data object with short/full descriptions per phase
- Deployment instructions: Vercel, Netlify, GitHub Pages

---

## 🔄 Development Workflow

### Step 1 – Requirements Gathering
The full project specification was assembled in a single detailed prompt, including:
- File structure requirements
- Design tokens (colors, typography)
- Logic rules (no advanced JS methods, simple if statements)
- Academic compliance checklist

### Step 2 – AI Generation
Claude generated all 8 required files in one session:
1. `index.html` — Semantic HTML with all UI sections
2. `style.css` — Mobile-first stylesheet with CSS variables
3. `app.js` — Phase logic, localStorage, Service Worker registration
4. `manifest.json` — PWA manifest with icons and theme
5. `sw.js` — Service Worker with install, activate, fetch handlers
6. `README.md` — Full documentation with local and deploy instructions
7. `AGENTS.md` — This file
8. `.gitignore` — Standard ignore rules

### Step 3 – Review & Refinement
- Verified all academic requirements are met
- Confirmed Service Worker uses all 3 required events (install, activate, fetch)
- Confirmed localStorage saves and loads the selected date
- Confirmed phase logic uses simple `if` statements (no `.map`, `.filter`, etc.)
- Confirmed manifest includes all required fields

---

## ✅ Academic Requirements Verification

| Requirement | Status |
|---|---|
| `index.html` created | ✅ |
| `style.css` created | ✅ |
| `app.js` created | ✅ |
| `manifest.json` created | ✅ |
| `sw.js` with install event | ✅ |
| `sw.js` with activate event | ✅ |
| `sw.js` with fetch/cache event | ✅ |
| Service Worker registered in `app.js` | ✅ |
| icon-192x192.png (instructions provided) | ✅ |
| icon-512x512.png (instructions provided) | ✅ |
| `README.md` with run/deploy instructions | ✅ |
| `AGENTS.md` (this file) | ✅ |
| `.gitignore` | ✅ |
| LocalStorage save + load | ✅ |
| Offline fallback behavior | ✅ |
| Deployment instructions (Netlify/Vercel/GitHub Pages) | ✅ |
| Phase pills (4 phases) | ✅ |
| Progress bar (1–28 days) | ✅ |
| Result card with emoji + short + full message | ✅ |
| phaseInfo object with all 4 phases | ✅ |
| Simple if statements for logic | ✅ |
| No external JS libraries | ✅ |
| Mobile-first responsive design | ✅ |
| Gradient color scheme (#0B1956 → #5785E7 → #FB9EBB) | ✅ |

---

## 🎨 Design Decisions Made by AI

| Decision | Rationale |
|---|---|
| DM Sans + DM Serif Display fonts | Warm, readable, wellness-appropriate |
| CSS custom properties for all colors | Easy theming and consistency |
| Gradient border on pills via pseudo-element | Visually elegant without extra HTML |
| `fadeInUp` animation on result card | Smooth UX micro-interaction |
| `pulse` animation on result emoji | Subtle delight, not distracting |
| Progress dot instead of just a fill bar | Clearer position indicator |
| Auto-check on page load if date is saved | Reduces friction for returning users |

---

## 📌 Limitations & Notes

- The 28-day cycle is **fixed** — this app does not support custom cycle lengths (by design, per specs)
- Phase calculation uses `modulo 28` which means after day 28, the cycle restarts from day 1
- The app does not collect or transmit any personal health data — everything stays in `localStorage` on the user's device
- Icons must be manually created/resized by the student (instructions provided in README.md)

---

*Generated with AI assistance — Claude (Anthropic) · Project 3.1 · 2025*
