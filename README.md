# 🎮 Grand Theft Auto VI — Fan Landing Page

> A cinematic, high-end fan-made landing page inspired by GTA VI, built with React, Three.js (React Three Fiber), Framer Motion, and Tailwind CSS.

---

## 📸 Preview

```
┌─────────────────────────────────────────────┐
│   🌆  LOADING SCREEN  (Rockstar-style)       │
│   🎮  HERO  (Three.js sunset + particles)    │
│   📖  ABOUT  (Stats + Vice City map card)    │
│   🚗  3D SCENE  (Rotating neon car)          │
│   👥  CHARACTERS  (Lucia & Jason)            │
│   ⚡  FEATURES  (6 hover cards)              │
│   🌅  PARALLAX BANNER + News Ticker          │
│   ⏳  COUNTDOWN TIMER  (Flip clock)          │
│   🎬  TRAILER  (YouTube embed)               │
│   🖼️  GALLERY  (SVG scene grid)             │
│   📌  FOOTER  (Social + Pre-order)           │
└─────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** v18 or higher
- **npm** v8 or higher

Check your versions:
```bash
node --version   # should be v18+
npm --version    # should be v8+
```

### Installation & Run

```bash
# 1. Unzip the project
unzip gtavi-landing.zip
cd gtavi

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open your browser at **http://localhost:5173**

---

## ⚡ Instant Preview (No Install Required)

The `dist/` folder contains the pre-built production files. Serve them instantly:

```bash
# Option A — using npx serve (recommended)
cd gtavi/dist
npx serve .
# → Open http://localhost:3000

# Option B — using Python
cd gtavi/dist
python3 -m http.server 8080
# → Open http://localhost:8080

# Option C — using PHP
cd gtavi/dist
php -S localhost:8080
# → Open http://localhost:8080
```

---

## 🏗️ Build for Production

```bash
npm run build
```

Output goes to `gtavi/dist/` — deploy this folder to any static hosting service.

---

## 📁 Project Structure

```
gtavi/
├── dist/                        # Pre-built production files
│   ├── index.html
│   └── assets/
│       ├── index-[hash].js      # Bundled JS (~1MB, gzip ~308KB)
│       └── index-[hash].css     # Bundled CSS (~20KB)
│
├── src/
│   ├── main.jsx                 # React entry point
│   ├── App.jsx                  # Root component — section order
│   ├── index.css                # Global styles, CSS variables, animations
│   │
│   └── components/
│       ├── LoadingScreen.jsx    # Rockstar-style loading with progress bar
│       ├── CustomCursor.jsx     # Neon dot + ring cursor (desktop)
│       ├── ScrollProgress.jsx   # Top progress bar + side nav dots
│       ├── Navbar.jsx           # Scroll-aware glassmorphism navbar
│       ├── Hero.jsx             # Full-screen hero with Three.js canvas
│       ├── ThreeScene.jsx       # Three.js background (particles, palms, sunset)
│       ├── About.jsx            # About section with animated word reveal
│       ├── SceneSection.jsx     # 3D rotating neon car with scroll camera
│       ├── Characters.jsx       # Lucia & Jason with SVG silhouettes + stat bars
│       ├── Features.jsx         # 6 feature cards with hover animations
│       ├── ParallaxBanner.jsx   # Cinematic quote + dual marquee news ticker
│       ├── Countdown.jsx        # Live flip-clock countdown to release date
│       ├── TrailerSection.jsx   # YouTube trailer embed with animated play button
│       ├── Gallery.jsx          # SVG scene art grid with hover zoom
│       ├── Footer.jsx           # Social links, pre-order CTA, branding
│       └── MusicToggle.jsx      # Audio toggle with animated equalizer bars
│
├── index.html                   # HTML entry point (Google Fonts loaded here)
├── package.json                 # Dependencies and scripts
├── vite.config.js               # Vite bundler config
├── tailwind.config.js           # Tailwind + custom colors/fonts
└── postcss.config.js            # PostCSS config
```

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **React** | 18.2 | UI framework |
| **Three.js** | 0.158 | 3D rendering engine |
| **@react-three/fiber** | 8.15 | React renderer for Three.js |
| **@react-three/drei** | 9.88 | Three.js helpers (Stars, Float, etc.) |
| **Framer Motion** | 10.16 | Animations & transitions |
| **Tailwind CSS** | 3.3 | Utility-first styling |
| **Vite** | 4.5 | Build tool & dev server |

---

## 🎨 Design System

### Color Palette

```css
--neon-pink:    #FF2D78   /* Primary accent — hero, glows, borders */
--neon-purple:  #B026FF   /* Secondary accent — orbits, cards */
--neon-orange:  #FF6B35   /* Warm accent — sunset, CTA highlights */
--neon-blue:    #00D4FF   /* Cool accent — Jason, headlights */
--neon-cyan:    #00FFD1   /* Tertiary — subtle accents */
--vice-dark:    #050510   /* Main background */
--vice-mid:     #0A0A1E   /* Section backgrounds */
```

### Typography

| Font | Usage |
|---|---|
| **Bebas Neue** | Display headings, section titles, numbers |
| **Rajdhani** | Body text, buttons, navigation |
| **Share Tech Mono** | Labels, tags, HUD elements, monospace details |

### Key CSS Utilities (from `index.css`)

```css
.glow-pink        /* Text shadow neon pink glow */
.glow-blue        /* Text shadow neon blue glow */
.glass            /* Glassmorphism card base */
.gradient-text-pink  /* Pink→orange gradient text fill */
.gradient-text-blue  /* Blue→purple gradient text fill */
.shimmer          /* Animated rainbow shimmer (loading bar) */
.glitch           /* CSS glitch effect with ::before/::after */
.scanlines        /* Retro CRT scanline overlay */
.float-anim       /* Gentle up-down float keyframe */
```

---

## 🌐 Sections Overview

### 1. Loading Screen
- Animated Rockstar star icon (rotating SVG polygon)
- 5-stage progress labels: TERRAIN → TRAFFIC → NPCs → AUDIO → SHADERS
- Shimmer gradient progress bar
- Auto-dismisses at 100% with fade-out transition

### 2. Hero (Full Screen)
- Three.js canvas: neon grid, floating orbs, particle field, palm tree silhouettes, sunset disk
- Glitch CSS effect on "GRAND THEFT AUTO" title
- Oversized neon "VI" with multi-layer text-shadow glow
- Mouse parallax — scene shifts subtly with cursor position
- Animated horizontal scan line sweeping top → bottom
- "Watch Trailer" + "Pre-Order Now" CTA buttons
- Animated scroll indicator

### 3. About
- Animated word-by-word text reveal on scroll
- Vice City stylized SVG map card
- Platform/genre/developer info rows
- 4-stat strip: 400km² · 100+ Missions · 4K · 2025

### 4. 3D Scene (SceneSection)
- Low-poly neon car: chassis, cabin, 4 wheels with glowing rims & spokes, headlights, taillights, underglow strip
- 3 orbiting torus rings at different axes/speeds
- 5 floating octahedron data crystals
- Animated neon grid floor scrolling toward viewer
- Scroll-linked camera Y-position shift
- Mouse-move camera drift in Hero's ThreeScene

### 5. Characters
- Tab switcher: Lucia (pink) ↔ Jason (blue)
- Full SVG character silhouettes with neon outfit trim
- Animated stat bars (Driving / Combat / Stealth / Charisma)
- AnimatePresence slide transition between characters
- Floating idle animation on the character art

### 6. Features
- 6 cards: Open World · Realistic Graphics · Dynamic Weather · Story Mode · Online Multiplayer · Immersive Audio
- Each card has unique neon accent color
- Hover: lift, background tint, icon glow, animated arrow reveal
- Staggered entrance animation on scroll

### 7. Parallax Banner
- Large cinematic quote with parallax depth layer
- Dual marquee tracks scrolling in opposite directions
- Press quote items with source attribution

### 8. Countdown Timer
- Live countdown to September 17, 2025
- Per-unit flip animation when digit changes
- 4 units each with distinct neon colors
- Floating particle dots in background

### 9. Trailer
- Custom play button with dual pulsing ring animations
- Embedded YouTube iframe (official GTA VI Trailer 1)
- Styled thumbnail with Vice City background text
- Corner bracket decorations, HD badge

### 10. Gallery
- 6-item grid (1 large 2×2 + 5 regular)
- Each item has unique hand-crafted SVG scene art:
  - Vice City Skyline (neon buildings at night)
  - Street Racing (low-poly neon car)
  - Neon Beach (palm trees + sunset)
  - Protagonist (Lucia silhouette)
  - Police Chase (wanted stars HUD)
  - Vice City Nights (club district)
- Hover: tag/label reveal, border glow, zoom icon

### 11. Footer
- Pre-order CTA strip for PS5 / Xbox / PC
- Social icons: Twitter/X, Instagram, YouTube, Facebook
- 3-column link groups: Game · Media · Rockstar
- Copyright and tech credit

---

## 🎬 Global UI Elements

| Element | Description |
|---|---|
| **Custom Cursor** | Neon pink dot + lagging ring follower. Scales on hover over interactive elements. Hidden on mobile. |
| **Scroll Progress Bar** | Gradient bar (pink → purple → blue) pinned to top of viewport |
| **Side Nav Dots** | 5 section indicator dots on right edge (desktop only), active dot glows pink |
| **Music Toggle** | Fixed bottom-right button with animated equalizer bars |
| **Noise Overlay** | Subtle SVG fractal noise texture over entire page (opacity 3%) |
| **Scanlines** | CRT-style horizontal line overlay on Hero section |

---

## 📱 Responsive Design

| Breakpoint | Behaviour |
|---|---|
| **Mobile** (`< 768px`) | Single column layouts, custom cursor hidden, mobile hamburger nav, font sizes scale with `clamp()` |
| **Tablet** (`768px–1024px`) | 2-column grids, medium canvas sizes |
| **Desktop** (`> 1024px`) | Full 3-column grids, side nav dots visible, max-width containers |

---

## ⚙️ Configuration

### Change Release Date (Countdown)
In `src/components/Countdown.jsx`, line ~16:
```js
const target = new Date('2025-09-17T00:00:00')
```

### Change Trailer Video
In `src/components/TrailerSection.jsx`, update the YouTube embed URL:
```js
src="https://www.youtube.com/embed/YOUR_VIDEO_ID?autoplay=1"
```

### Add/Edit Features
In `src/components/Features.jsx`, edit the `features` array at the top of the file — each item takes: `title`, `subtitle`, `description`, `color`, `accent`, and an `icon` (SVG JSX).

### Modify Color Palette
Colors are defined as CSS variables in `src/index.css`:
```css
:root {
  --neon-pink:   #FF2D78;
  --neon-purple: #B026FF;
  --neon-orange: #FF6B35;
  --neon-blue:   #00D4FF;
  --vice-dark:   #050510;
}
```
And extended in `tailwind.config.js` under `theme.extend.colors`.

---

## 🚢 Deployment

### Netlify (drag & drop)
1. Run `npm run build`
2. Drag the `dist/` folder to [netlify.com/drop](https://app.netlify.com/drop)

### Vercel
```bash
npm install -g vercel
vercel --prod
```

### GitHub Pages
```bash
# In vite.config.js, set base to your repo name:
# base: '/your-repo-name/'
npm run build
# Push dist/ to gh-pages branch
```

### Any Static Host (Nginx, Apache, S3, Cloudflare Pages)
Just upload the contents of `dist/` — it's a fully self-contained static site.

---

## 🐛 Troubleshooting

**Black screen / nothing renders**
- Make sure you're serving via a local server, not opening `index.html` directly as a file (`file://`)
- Check browser console for WebGL errors — Three.js requires WebGL support

**Three.js / WebGL not working**
- Try a different browser (Chrome or Firefox recommended)
- Check if hardware acceleration is enabled in your browser settings

**Fonts not loading**
- Requires internet connection (fonts are loaded from Google Fonts CDN)
- For offline use, download and self-host the fonts locally

**`npm install` fails**
- Ensure Node.js v18+ is installed: `node --version`
- Try clearing npm cache: `npm cache clean --force`

---

## 📊 Project Stats

| Metric | Value |
|---|---|
| Total components | 17 |
| Lines of code | ~3,250 |
| Bundle size (gzip) | ~308 KB JS + 5 KB CSS |
| npm dependencies | 7 runtime, 5 dev |
| Three.js objects | 20+ (meshes, lights, geometries) |
| Framer Motion animations | 50+ |

---

## ⚠️ Disclaimer

> This is a **fan-made, non-commercial project** created for educational and portfolio purposes only.
> Grand Theft Auto VI, GTA VI, Vice City, Rockstar Games, and all related marks are trademarks of **Take-Two Interactive Software, Inc.**
> This project is not affiliated with, endorsed by, or sponsored by Rockstar Games or Take-Two Interactive.

---

## 📄 License

This project is open-source and free to use for **personal and educational purposes**.
Do not use for commercial purposes or claim as an official Rockstar Games product.

---

<div align="center">

Made with ❤️ using **React** · **Three.js** · **Framer Motion** · **Tailwind CSS**

*© 2025 — Fan Project. Not affiliated with Rockstar Games.*

</div>
