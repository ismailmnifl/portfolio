<div align="center">

<img src="public/favicon.svg" alt="Ismail Mnifil Logo" width="84" height="84" />

<h1>Ismail Mnifil</h1>

<p>
  <strong>Full-Stack JavaScript Developer &amp; IT Consultant</strong><br />
  Trilingual bento-grid portfolio (<strong>EN | FR | AR</strong>) showcasing scalable web apps, Electron desktop tools, offline-first PWAs, and real-time P2P systems.
</p>

<p>
  <img src="https://img.shields.io/badge/React-JavaScript%20ES6%2B-6c14f5?style=flat-square&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-v4-a518f0?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Languages-EN%20%7C%20FR%20%7C%20AR%20(RTL)-8b5cf6?style=flat-square" alt="Multi-Language EN FR AR RTL" />
  <img src="https://img.shields.io/badge/Vite-Bundler-18033c?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Cloudflare-Workers%20Static%20Assets-f38020?style=flat-square&logo=cloudflare&logoColor=white" alt="Cloudflare Workers" />
  <img src="https://img.shields.io/badge/Hosting-%240%2Fmonth-10b981?style=flat-square" alt="Free Hosting" />
</p>

<p>
  <a href="https://portfolio.ismailmnifil.workers.dev"><strong>Live Portfolio</strong></a> ·
  <a href="#multi-language--rtl-support">Multi-Language (EN/FR/AR)</a> ·
  <a href="#features">Features</a> ·
  <a href="#featured-live-applications">Live Apps</a> ·
  <a href="#tech-stack">Tech Stack</a> ·
  <a href="#project-structure">Project Structure</a>
</p>

</div>

---

## Overview

Personal developer portfolio for **Ismail Mnifil** (**Full-Stack JavaScript Developer & IT Consultant** based in Morocco, working globally). Built with **React**, **JavaScript**, and **Tailwind CSS v4**, and deployed globally on **Cloudflare Workers Static Assets** for **$0/month**.

Designed around a modular **bento-grid** architecture pairing deep obsidian-purple (`#18033c`), electric violet (`#6c14f5`), and soft lavender (`#ece6f8`) surfaces with **Poppins**, **Playfair Display**, and **Cairo** typography alongside a custom matte **`iM`** SVG brand mark.

---

## Multi-Language & RTL Support

This portfolio supports **three languages** natively with zero external i18n dependencies:

- **English (`EN`)**, **French (`FR`)**, and **Arabic (`AR`)** via an interactive `EN | FR | AR` switcher in the navigation bar.
- **Natural, Context-Aware Localization:** Written idiomatically for each language rather than literal word-for-word translation across every section, filter tab, button, and modal.
- **Automatic RTL Layout (`dir="rtl"`):** Switching to Arabic automatically updates `document.documentElement.lang` and `dir="rtl"`, switches to **Cairo** typography, disables Latin italic distortion on Arabic headings, and preserves `dir="ltr"` on URLs, terminal previews, emails, and phone numbers.
- **Persistent Preference:** Saves the visitor’s selected language in `localStorage` (`portfolio_lang`).

---

## Features

- **Split Hero & Auto-Loaded Portrait:** Live availability indicator, engineering metrics (`24+ Projects Shipped`, `< 24h Response Time`, `100% Client Success`), rotating scroll stamp, and automatic portrait loading via Vite's `import.meta.glob`.
- **2×2 Live Applications Showcase:** Highlights four production apps hosted on Cloudflare with clickable live previews, live links, and GitHub repositories.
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
| **Internationalization** | Custom React Context (`LanguageContext`) — EN / FR / AR (RTL) |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) |
| **Build Tool** | Vite |
| **Icons & Typography** | Lucide React, Custom SVG Brand Mark, Poppins, Playfair Display & Cairo |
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
│   ├── context/
│   │   └── LanguageContext.jsx     # EN / FR / AR state, localStorage & RTL sync
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx          # Brand mark, social links, EN|FR|AR switcher & CTA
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
│   │       ├── ContactModal.jsx    # Interactive localized contact dialog
│   │       └── Logo.jsx            # Matte "iM" SVG monogram + localized wordmark
│   ├── data/
│   │   └── portfolioData.js        # Trilingual EN / FR / AR portfolio content
│   ├── App.jsx
│   ├── index.css                   # Tailwind v4 theme tokens, Cairo RTL & animations
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── wrangler.jsonc                  # Cloudflare Workers SPA deployment config
└── README.md