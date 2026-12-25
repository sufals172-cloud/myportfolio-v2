# Sufal Saha — Portfolio v2.0

Modern, responsive, **backend-ready** developer portfolio built with clean HTML, CSS, and Vanilla JavaScript.

## What's New in v2.0
- **Obsidian Design System (`style.css`)**: Reduced from ~1,936 lines of duplicated styles to ~1,000 organized lines using `:root` variables, Dark/Light theme switcher, hairline glass borders, and mouse-tracking spotlight cards.
- **2027–2028 AI-Era UX**:
  - **`Ctrl+K` / `⌘K` Command Palette** for instant navigation & actions.
  - **Ask Sufal AI Drawer** with streaming replies grounded in `data.json`.
  - **Bento Overview** with engineering roadmap, live Kolkata IST clock, and quick AI prompt chips.
  - **Project Case Study Modal** (*Problem → Architecture → Outcome*).
  - **`llms.txt` & JSON-LD `Person` Schema** for search engines and AI agents.
- **Bug & Privacy Fixes**:
  - Removed leaked phone number from `tel:` link.
  - Fixed heading hierarchy (`<h1>` for your name), moved `<script defer>` properly, and added SEO/Open Graph tags + `favicon.svg`.
  - Replaced `alert()` skill popups with an interactive filterable grid + inline inspector that highlights matching projects.
  - Fixed `Copy Email` button wiping out its icon and added sleek toast notifications.

## Easy Updates (No HTML Edits Needed)
Edit **`data.json`** to update:
- Your projects (swap `react-vite-project` once your React + Vite app is live!)
- Your skills & learning status badges
- Your education & roadmap phases

> Note: Keep `FALLBACK_DATA` in `script.js` updated if you open `index.html` directly via `file://` without a local server.

## Plugging In Your Backend (After February 2027)
Open `script.js` and update the `CONFIG` object at the top:

```js
const CONFIG = {
    dataEndpoint: "https://your-api.com/api/portfolio", // Optional GET JSON
    contactEndpoint: "https://your-api.com/api/contact", // POST { name, email, subject, message, submittedAt }
    aiEndpoint: "https://your-api.com/api/chat"          // POST { question } -> returns { reply }
};
```

### Expected API Contracts
- **Contact (`POST /api/contact`)**:
  - Request JSON: `{ name, email, subject, message, submittedAt }`
  - Response: HTTP `200`/`201` on success
- **AI Assistant (`POST /api/chat`)**:
  - Request JSON: `{ question }`
  - Response JSON: `{ reply: "Your grounded LLM response..." }`

## Local Preview
Run any static server inside this folder (for example, VS Code Live Server or `python -m http.server 8000`) and visit `http://localhost:8000`.
