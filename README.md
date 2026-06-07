# 🚀 Nilesh Suryavanshi — Full Stack Developer Portfolio

A modern, fully responsive developer portfolio built with **React.js**, **Tailwind CSS**, and **Framer Motion**.  
Designed for Full Stack Developers targeting top product-based companies.

---

## ✨ Features

- **Dark / Light mode** — persisted in localStorage
- **Smooth animations** — Framer Motion page reveals, staggered children, hover states
- **Animated skill bars** — triggered on scroll using IntersectionObserver
- **Typewriter hero** — cycling role titles via `react-type-animation`
- **Project filter tabs** — All / Featured / Live
- **Contact form** — EmailJS integration, no backend required
- **SEO optimised** — `react-helmet-async`, JSON-LD structured data, Open Graph
- **Performance** — code-split vendor/framer/router chunks, font preconnect
- **Deployable** — Vercel & Netlify configs included, GitHub Actions CI

---

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   ├── og-image.png             ← 1200×630 social preview image
│   └── resume-nilesh-sharma.pdf  ← your resume
│
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx       ← sticky nav, mobile drawer, scroll spy
│   │   │   └── Footer.jsx
│   │   │
│   │   ├── sections/            ← one file per page section
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Expertise.jsx
│   │   │   ├── Experience.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Certifications.jsx
│   │   │   ├── Education.jsx
│   │   │   ├── Testimonials.jsx
│   │   │   └── Contact.jsx
│   │   │
│   │   └── ui/
│   │       └── SectionHeader.jsx  ← reusable heading block
│   │
│   ├── data/
│   │   └── portfolioData.js     ← ✏️  EDIT THIS FILE to update all content
│   │
│   ├── hooks/
│   │   └── index.js             ← useScrollSpy, useInView, useLocalStorage, useMediaQuery
│   │
│   ├── utils/
│   │   └── index.js             ← cn(), Framer variants, scrollTo, colorMap
│   │
│   ├── App.jsx                  ← ThemeContext + Router + page assembly
│   ├── main.jsx                 ← React root, HelmetProvider, Toaster
│   └── index.css                ← Tailwind layers + custom utilities
│
├── index.html                   ← SEO meta, fonts, JSON-LD
├── vite.config.js               ← path aliases, chunk splitting
├── tailwind.config.js           ← custom tokens (fonts, colors, shadows, keyframes)
├── postcss.config.js
├── vercel.json                  ← SPA rewrite + cache headers
├── netlify.toml                 ← SPA redirect + cache headers
└── .github/workflows/deploy.yml ← CI build + lint on every push
```

---

## 🛠️ Local Setup

### Prerequisites

- Node.js 18+
- npm 9+

### 1 — Clone & install

```bash
git clone https://github.com/your-username/portfolio.git
cd portfolio
npm install
```

### 2 — Start dev server

```bash
npm run dev
# → http://localhost:5173
```

### 3 — Build for production

```bash
npm run build
npm run preview   # preview the dist/ locally
```

---

## ✏️ Customisation

**All content lives in one file:**

```
src/data/portfolioData.js
```

Edit the exported objects:
| Export | What it controls |
|---|---|
| `personal` | Name, bio, socials, resume URL, hero stats |
| `skills` | Skill categories and proficiency bars |
| `expertise` | Domain expertise chips |
| `experience` | Work timeline |
| `projects` | Project cards (title, description, links, status) |
| `certifications` | Cert cards |
| `education` | Degree info |
| `testimonials` | Quotes and authors |

---

## 📧 Contact Form Setup (EmailJS)

1. Create a free account at [emailjs.com](https://emailjs.com)
2. Add an **Email Service** (Gmail / Outlook / custom SMTP)
3. Create an **Email Template** using these variables:
   - `{{from_name}}` — sender name
   - `{{reply_to}}` — sender email
   - `{{subject}}` — subject
   - `{{message}}` — body
4. Copy your Service ID, Template ID, and Public Key
5. Paste them in `src/components/sections/Contact.jsx`:

```js
const EMAILJS_SERVICE = "service_xxxxxxx";
const EMAILJS_TEMPLATE = "template_xxxxxxx";
const EMAILJS_PUBLIC = "xxxxxxxxxxxxxxxx";
```

---

## 🚀 Deployment

### Vercel (recommended — zero config)

```bash
# Option A — Vercel CLI
npm i -g vercel
vercel

# Option B — GitHub import
# 1. Push to GitHub
# 2. Go to vercel.com → New Project → Import repo
# 3. Framework: Vite  →  Deploy
```

### Netlify

```bash
# Option A — Netlify CLI
npm i -g netlify-cli
netlify deploy --prod --dir=dist

# Option B — Drag & Drop
# Run `npm run build`, then drag the dist/ folder to netlify.com/drop
```

Both platforms pick up `vercel.json` / `netlify.toml` automatically for SPA routing and cache headers.

---

## 📦 Tech Stack

| Layer          | Library               |
| -------------- | --------------------- |
| UI             | React 18 + Vite       |
| Styling        | Tailwind CSS 3        |
| Animation      | Framer Motion 11      |
| Routing        | React Router 6        |
| Icons          | Lucide React          |
| Type animation | react-type-animation  |
| Contact form   | EmailJS               |
| Toast          | react-hot-toast       |
| SEO            | react-helmet-async    |
| Utilities      | clsx + tailwind-merge |

---

## 🎨 Recommended Assets

| Asset               | Source                                                                     |
| ------------------- | -------------------------------------------------------------------------- |
| Profile / OG image  | Generate with [og-playground.vercel.app](https://og-playground.vercel.app) |
| Favicon             | [favicon.io](https://favicon.io)                                           |
| Project screenshots | Record with [shots.so](https://shots.so)                                   |
| Illustrations       | [undraw.co](https://undraw.co) (MIT)                                       |
| Icons               | [lucide.dev](https://lucide.dev) (already installed)                       |

---

## 📝 License

MIT — free to use and adapt for your own portfolio.
