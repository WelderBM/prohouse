# Real Estate Rental Platform

Rental Platform aims to revolutionize the rental property market by integrating cryptocurrency payments into a secure, scalable platform that simplifies transactions for property owners and tenants.

![ProHouse landing page](public/real-estate.png)

---

## ✨ What's New in This Version

This version introduces three major enhancements to the landing page:

- **New hero background image** with a continuous Ken Burns zoom animation
- **Smooth dark/light mode toggle** — zero re-renders, pure CSS transitions synchronized at 0.4s
- **Fully responsive layout** — desktop, tablet and mobile with floating cards preserved

---

## 🌗 Dark / Light Mode

The theme system is driven by a `data-theme` attribute on `<body>`, controlled by a `ThemeContext` with no React state — so toggling the theme causes **zero component re-renders**. Every color is a CSS custom property that transitions in sync at `0.4s cubic-bezier(0.4, 0, 0.2, 1)`.

![gif mostrando a transição de light mode para dark](./public/togle-theme.gif)

---

## 🏠 Hero Section

The hero section features a full-viewport background image (`bohdan-d-fh6o-XkVQG8-unsplash.webp`) with a 20-second infinite Ken Burns zoom, two floating property cards with continuous float animations, and a blue ambient blob light.

## Dark🌑

<img src="./public/dark-mode.png" alt="print do site em dark mode"  width="500">

---

<br>

## light🌕

<img src="./public/light-mode.png" alt="print do site em light mode"  width="500">

---

## 📱 Responsiveness

The layout adapts across three breakpoints. The floating cards scale proportionally on smaller screens, preserving the overlapping angle and float animation at every size.

<img src="./public/comparation-screens.png" alt="comparação de responsividade, tela de celular e tablet" width="500">

---

## 💎 Crypto Payment Support

A secure crypto payment system that allows users to pay rent or make deposits using cryptocurrencies.

![Marketplace](public/marketplace.png)

### 🔥 Web3 is not a temporary trend — it is the future of the Internet!

#### 🚀 Are you ready to enter the Web3 Era? Let's explore a decentralized world today!

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Create React App |
| UI | Bootstrap 5, React-Bootstrap |
| Animations | Framer Motion 10 (spring physics) |
| Carousel | Swiper 10 |
| Icons | FontAwesome (local webfonts) |
| Backend | Express.js |
| Theme | CSS Custom Properties + `data-theme` |

---

## 🚀 Getting Started

### Clone

```bash
git clone <repo_url>
```

### Install dependencies

```bash
npm install
```

### Run on localhost

```bash
npm start
```

This starts both the React frontend (`localhost:3000`) and the Express backend concurrently.

---

### Running alongside another instance (e.g. prohouse-original)

If you need to run two copies simultaneously, create a `.env` file in the project root:

```env
PORT=3001
```

And the Express server will automatically pick up `SERVER_PORT` from the environment (default `3100`), avoiding conflicts with the original instance on ports `3000` / `3099`.

---

## 📁 Project Structure (modified files)

```
prohouse/
├── src/
│   ├── style.css                          ← theme system, animations, responsiveness
│   ├── context/
│   │   └── ThemeContext.js                ← theme toggle (zero re-render)
│   ├── pages/
│   │   └── Header.js                      ← hero section, spring animations
│   ├── components/
│   │   ├── navbar/
│   │   │   ├── Navbar.js                  ← theme toggle button (CSS-driven icons)
│   │   │   └── navbar.css                 ← glassmorphism, transitions
│   │   └── functions/
│   │       └── AnimationTitles.js         ← spring physics per-letter stagger
│   └── server/
│       └── server.js                      ← SERVER_PORT env var
├── .env                                   ← PORT=3001 (optional, for parallel run)
└── README.md
```