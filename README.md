# 👑 King's Birthday Website

A cinematic, React + Tailwind birthday website for King.

---

## 🚀 Setup in VS Code (5 minutes)

### Step 1 — Open this folder in VS Code
```
File → Open Folder → select king-birthday/
```

### Step 2 — Install dependencies
Open the Terminal in VS Code (Ctrl + ` ) and run:
```bash
npm install
```
This installs React, Framer Motion, Tailwind — everything.

### Step 3 — Start the dev server
```bash
npm start
```
Opens at **http://localhost:3000** — live reloads as you edit ✨

---

## 📁 Add Your Photos & Music

### Photos
Drop your images into `/public/images/` and name them:

| File | Used In |
|------|---------|
| `him1.jpg` `him2.jpg` `him3.jpg` | Hero slideshow |
| `bday1.jpg` `bday2.jpg` `bday3.jpg` | "The Man You Are" section |
| `golf1.jpg` `golf2.jpg` `golf3.jpg` | Golf cards |
| `us1.jpg` … `us8.jpg` | "Our Story" gallery |

**Any format works:** .jpg, .jpeg, .png, .webp

### Music
Drop your MP3 into `/public/music/` named `our-song.mp3`

---

## ✏️ Personalise the Text

| File | What to edit |
|------|-------------|
| `src/components/Hero.jsx` | Subtitle under "KING." |
| `src/components/ManSection.jsx` | Word strip + quote |
| `src/components/GolfSection.jsx` | Golf card messages (the back side of each card) |
| `src/components/UsSection.jsx` | Photo captions |
| `src/components/FinalSection.jsx` | The letter to King |
| `src/components/SurpriseModal.jsx` | The secret final message |
| `src/components/SecretBall.jsx` | The ⛳ toast messages |

---

## 🚀 Deploy to Netlify (Free)

### Option A — Drag & Drop (easiest)
1. Run `npm run build` — creates a `/build` folder
2. Go to [netlify.com](https://netlify.com) → login
3. Drag the `/build` folder onto the Netlify dashboard
4. Done! You get a live URL instantly.

### Option B — Netlify CLI (from VS Code terminal)
```bash
npm run build
npx netlify-cli deploy --dir build --prod
```

### Option C — Deploy to Vercel
```bash
npm install -g vercel
vercel --prod
```
Follow the prompts — it auto-detects React.

---

## 🎨 Colour Reference

| Variable | Value | Used for |
|----------|-------|---------|
| `#0B3D2E` | Deep green | Main backgrounds |
| `#C9A84C` | Gold | Accents, text |
| `#F5EDD6` | Cream | Primary text |
| `#060A08` | Near-black | Dark sections |

---

## ✨ Features Built In

- **Cinematic hero slideshow** — auto-advances, zoom animation
- **Shimmer KING. text** — animated gold gradient
- **Scroll reveal animations** — everything fades in as you scroll
- **Golf card flip** — tap to reveal your personal message
- **Masonry photo gallery** — with hover captions
- **⛳ floating golf ball** — click for secret toast messages
- **"One More Thing" modal** — animated surprise message
- **Music button** — animated bars when playing
- **Film grain overlay** — cinematic texture throughout
- **Mobile responsive** — beautiful on his phone

---

Made with love 🤍
# big-KING
