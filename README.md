<div align="center">

![Ismail Mnifil Portfolio Banner](https://capsule-render.vercel.app/api?type=waving&color=0:18033c,50:6c14f5,100:a518f0&height=210&section=header&text=Ismail%20Mnifil&fontSize=46&fontColor=ffffff&fontAlignY=38&desc=Full-Stack%20JavaScript%20Developer%20%26%20IT%20Consultant&descSize=17&descAlignY=60&animation=fadeIn)

<p>
  <img src="https://img.shields.io/badge/React-JavaScript%20ES6%2B-6c14f5?style=flat-square&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-v4-a518f0?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vite-Bundler-18033c?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Cloudflare-Workers%20Static%20Assets-f38020?style=flat-square&logo=cloudflare&logoColor=white" alt="Cloudflare Workers" />
  <img src="https://img.shields.io/badge/Hosting-%240%2Fmonth-10b981?style=flat-square" alt="Free Hosting" />
</p>

<p>
  <a href="https://portfolio.ismailmnifil.workers.dev"><strong>Live Portfolio</strong></a> ·
  <a href="#features">Features</a> ·
  <a href="#featured-live-applications">Live Apps</a> ·
  <a href="#tech-stack">Tech Stack</a> ·
  <a href="#project-structure">Project Structure</a> ·
  <a href="#run-locally">Run Locally</a>
</p>

</div>

---

## Overview

Personal developer portfolio for **Ismail Mnifil** (**Full-Stack JavaScript Developer & IT Consultant** based in Morocco, working globally). Built with **React**, **JavaScript**, and **Tailwind CSS v4**, and deployed globally on **Cloudflare Workers Static Assets** for **$0/month**.

Designed around a modular **bento-grid** architecture pairing deep obsidian-purple (`#18033c`), electric violet (`#6c14f5`), and soft lavender (`#ece6f8`) surfaces with **Poppins** & **Playfair Display** typography and a custom matte **`iM`** SVG brand mark.

---

## Features

- **Split Hero & Auto-Loaded Portrait:** Features live availability indicator, engineering metrics (`24+ Projects Shipped`, `< 24h Response Time`, `100% Client Success`), rotating scroll stamp, and automatic asset loading via Vite's `import.meta.glob`.
- **2×2 Live Applications Showcase:** Highlights four production apps hosted on Cloudflare with direct live links and GitHub references.
- **Asymmetric Work Experience Bento:** Highlights real consulting and full-stack roles across **Canada** (*Secure Exchange*) and **Morocco** (*TNL Solutions / Inwi Telecom*, *Public & Private Sector Integrations*).
- **Interactive Technical Ecosystem:** Filterable bento tiles across **Frontend & UI**, **Backend & APIs**, **Desktop & Mobile**, and **Database Systems & Edge** with proficiency bars and dual-line tech cards.
- **Custom Matte Brand Mark & Favicon:** Precision geometric `iM` SVG emblem used in both the navigation bar and browser favicon.
- **Accessible Contact Modal & Split Footer:** Includes `Esc`-key dismissal, one-click email & phone clipboard copy, and direct `mailto:` dispatch.

---

## Featured Live Applications

| Application | Category | Live Deployment |
| :--- | :--- | :--- |
| **AirBridge** | Zero-cloud P2P file sharing (Electron + WebRTC + OPFS PWA) | [airbridge-p2p.pages.dev](https://airbridge-p2p.pages.dev) |
| **DocPress** | 100% client-side JPEG-to-PDF Progressive Web App | [docpress-pwa.ismailmnifil.workers.dev](https://docpress-pwa.ismailmnifil.workers.dev) |
| **Charcoal Music Player** | Zero-dependency offline audio PWA (`IndexedDB` + `ID3` parser) | [charcoalmusic.ismailmnifil.workers.dev](https://charcoalmusic.ismailmnifil.workers.dev) |
| **FlowBudget** | Privacy-first local expense tracker PWA with PIN & blur | [flowbudget.ismailmnifil.workers.dev](https://flowbudget.ismailmnifil.workers.dev) |

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **UI Framework** | React (Pure JavaScript / JSX) |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) |
| **Build Tool** | Vite |
| **Icons & Typography** | Lucide React, Custom SVG Brand Mark, Poppins & Playfair Display |
| **Edge Hosting** | Cloudflare Workers Static Assets (`wrangler.jsonc`) |

---

## Project Structure

```text
portfolio/
├── public/
│   └── favicon.svg                 # Custom matte "iM" SVG favicon
├── src/
│   ├── assets/
│   │   └── images/                 # Portrait photo (auto-loaded by Hero.jsx)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx          # Brand mark, social links & CTA
│   │   │   └── Footer.jsx          # Compact split CTA, copy-email & links
│   │   ├── sections/
│   │   │   ├── Hero.jsx            # Split hero, metrics & portrait frame
│   │   │   ├── Services.jsx        # Engineering & consulting capability cards
│   │   │   ├── Projects.jsx        # 2x2 live Cloudflare projects bento grid
│   │   │   ├── Experience.jsx      # Asymmetric work history bento grid
│   │   │   └── TechEcosystem.jsx   # Filterable 4-layer technical showcase
│   │   └── ui/
│   │       ├── Badge.jsx           # Light/dark pill tags
│   │       ├── BentoCard.jsx       # Rounded bento container
│   │       ├── CircularStamp.jsx   # Rotating SVG text stamp
│   │       ├── ContactModal.jsx    # Interactive contact dialog
│   │       └── Logo.jsx            # Matte "iM" SVG monogram + wordmark
│   ├── data/
│   │   └── portfolioData.js        # Centralized portfolio content & links
│   ├── App.jsx
│   ├── index.css                   # Tailwind v4 theme tokens & animations
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── wrangler.jsonc                  # Cloudflare Workers SPA deployment config
└── README.md