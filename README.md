# 🍫 The Brownie Wagon

A one-page landing site for **The Brownie Wagon** — handcrafted chocolate chewy brownies by Shianne.

Built with **React + TypeScript + Vite + Tailwind CSS**, deployable to Vercel with zero config.

---

## Pages / Sections

| Section    | Description                                                         |
| ---------- | ------------------------------------------------------------------- |
| **Hero**   | Full-viewport stripe background, logo icon, tagline, and CTA        |
| **Menu**   | Product cards for Plain Brownies (R15) and Pecan Nut Brownies (R20) |
| **Order**  | WhatsApp order form — opens a pre-filled chat to Shianne            |
| **Footer** | Contact pill with name and phone number                             |

---

## Tech Stack

- [Vite](https://vite.dev/) — build tool & dev server
- [React 19](https://react.dev/) + TypeScript
- [Tailwind CSS v3](https://tailwindcss.com/) — utility-first styling
- [lucide-react](https://lucide.dev/) — icons

---

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build

# Preview production build locally
npm run preview
```

---

## Project Structure

```
src/
├── components/
│   ├── Hero.tsx       # Landing banner
│   ├── Menu.tsx       # Product cards
│   ├── Order.tsx      # WhatsApp order form
│   └── Footer.tsx     # Contact footer
├── App.tsx
├── main.tsx
└── index.css          # Tailwind directives + custom utilities
```

---

## Deploying to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
3. Vercel auto-detects Vite. Click **Deploy**.

A `vercel.json` SPA rewrite rule is already included.

---

## Contact

**Shianne** · 068-116-5666
