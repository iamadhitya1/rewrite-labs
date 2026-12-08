# Rewrite Labs

**AI tools for the problems costing engineers the most.**

[![Live Site](https://img.shields.io/badge/Live%20Site-rewritelabs.vercel.app-39FF14?style=for-the-badge)](https://rewritelabs.vercel.app)
[![Built by M. Adhitya](https://img.shields.io/badge/Built%20by-M.%20Adhitya-0a0a0a?style=for-the-badge)](https://www.linkedin.com/in/iamadhitya/)
[![9 Tools Live](https://img.shields.io/badge/Tools-9%20Live-39FF14?style=for-the-badge)]()
[![100% Bootstrapped](https://img.shields.io/badge/Funding-Bootstrapped-0a0a0a?style=for-the-badge)]()

---

## What Is Rewrite Labs?

Rewrite Labs is an AI tool studio for engineers and builders. Every tool is built around one principle: **specific beats general**. ChatGPT can do everything passably. These tools do one thing exceptionally — and they're all free to start.

🌐 **[rewritelabs.vercel.app](https://rewritelabs.vercel.app)**

---

## The Eight Tools

| Tool | Problem It Solves | Tier |
|---|---|---|
| [**Unclause**](https://unclause-rwl.vercel.app) | You sign contracts without understanding them | Free + Pro ₹199/mo |
| [**ToneFix**](https://tonefix-rwl.vercel.app) | Your messages land wrong and cost you opportunities | Free + Pro ₹199/mo |
| [**FocusVision**](https://focusvision-rwl.vercel.app) | You can't focus long enough to ship | Free + Pro ₹199/mo |
| [**Lectura.AI**](https://lectura-rwl.vercel.app) | You read a lot but retain almost nothing | Free + Pro ₹199/mo |
| [**DataPulse**](https://datapulse-rwl.vercel.app) | Your data won't tell you what it means fast enough | Free + Pro ₹199/mo |
| [**Rewrite OS**](https://rewriteos-rwl.vercel.app) | Your goals are scattered and never execute | Free |
| [**Sage**](https://sage-rwl.vercel.app) | Logging meals feels like a second job | Free + Pro ₹399/mo |
| [**Nura**](https://meetnura.vercel.app) | You need someone to talk to but access is expensive | Free + Pro ₹399/mo |

---

## Tech Stack

The main website is a React + Vite SPA deployed on Vercel.

| Layer | Tech |
|---|---|
| Framework | React 19 + Vite 7 |
| Routing | React Router v7 |
| Animations | Framer Motion v12 |
| SEO | react-helmet-async (per-page meta + JSON-LD) |
| Icons | Lucide React |
| Backend | Firebase |
| Deployment | Vercel |

Each individual tool is a separate Vercel project with its own serverless API routes.

---

## Design & Animation System

The site uses a custom cinematic animation layer built on top of Framer Motion:

| Feature | Implementation |
|---|---|
| **Cursor spotlight** | Fixed radial gradient overlay that follows mouse via `requestAnimationFrame` |
| **Glassmorphism cards** | `backdrop-filter: blur(14px)` + neon green border glow on hover |
| **Magnetic buttons** | Spring-physics cursor pull on hero CTAs (`useMotionValue` + `useSpring`) |
| **Title mask reveal** | `overflow:hidden` clip + `y: 110% → 0%` slide on scroll into view |
| **Cinematic entrances** | `blur(14px) → blur(0)` + `y: 56px → 0` on all section scroll triggers |
| **Word-by-word hero** | Staggered per-word blur-clear reveal on page load |
| **Animated counters** | `requestAnimationFrame` count-up for stats when scrolled into view |
| **Ambient orbs** | 3 slowly drifting radial gradient blobs behind the hero |

---

## Repo Structure

```
rewrite-labs/
├── api/
│   ├── check-sub.js              # GET /api/check-sub?email=X — cross-app Pro status check
│   ├── create-subscription.js    # Creates Razorpay bundle subscription server-side
│   └── razorpay-webhook.js       # Webhook handler — syncs subscription state to Clerk
├── src/
│   ├── components/
│   │   ├── Navbar.jsx            # Fixed nav with mobile menu
│   │   ├── Footer.jsx            # Dynamic — auto-populates from products.js
│   │   ├── SEO.jsx               # Per-page meta tags, Open Graph, JSON-LD
│   │   ├── CursorSpotlight.jsx   # Apple-style ambient cursor glow
│   │   ├── MagneticButton.jsx    # Spring-physics magnetic pull on hover
│   │   └── RevealText.jsx        # Keynote-style mask reveal for headings
│   ├── data/
│   │   ├── products.js           # Single source of truth for all 8 tools
│   │   ├── libraries.js          # 7 open-source packages metadata
│   │   ├── blog.js               # Blog post metadata (slug, title, date, category)
│   │   └── changelog.js          # Changelog entries
│   ├── content/
│   │   └── posts/                # 8 fully-written SEO article components
│   ├── hooks/
│   │   └── useRewritePro.js      # Hook for Rewrite Labs bundle Pro status via Clerk
│   ├── pages/
│   │   ├── Home.jsx              # Landing page — hero, problems, tools, OSS, proof
│   │   ├── Tools.jsx             # Full tool breakdown page
│   │   ├── OpenSource.jsx        # 7 OSS libraries page
│   │   ├── Pricing.jsx           # Pricing comparison page
│   │   ├── Account.jsx           # User account + subscription management
│   │   ├── Changelog.jsx         # Product changelog
│   │   ├── Manifesto.jsx         # Philosophy page
│   │   ├── About.jsx             # Founder + press recognition
│   │   ├── Legal.jsx             # Privacy · Terms · Refund · Contact
│   │   ├── Blog.jsx              # Blog index — auto-populates from blog.js
│   │   └── BlogPost.jsx          # Individual post renderer with per-post SEO
│   ├── App.jsx                   # Router + layout shell + CursorSpotlight
│   └── App.css                   # Full design system (dark, terminal, glassmorphism)
├── scripts/
│   └── build-vercel.mjs          # Custom deploy script (copies outside git repo)
├── public/
│   ├── sitemap.xml               # All routes for SEO
│   └── robots.txt
└── vercel.json                   # SPA rewrite rules + static file headers
```

> **Adding a new tool is one step:** add one object to `src/data/products.js`. Footer, Home grid, and Tools page all update automatically.

> **Adding a new blog post:** add metadata to `src/data/blog.js`, create the article component in `src/content/posts/<slug>.jsx`, and register it in `BlogPost.jsx`.

---

## Local Development

```bash
git clone https://github.com/iamadhitya1/rewrite-labs.git
cd rewrite-labs
npm install
npm run dev
```

---

## Deploying to Vercel

Vercel Hobby plan blocks deploys from inside a git repo. This project uses a custom build script that copies the output to a sibling folder outside the repo before deploying.

```powershell
npm run build:vercel
cd ..\rewrite-labs-deploy
vercel --prod
```

`build:vercel` runs `vite build` then copies `dist/`, `vercel.json`, and `.vercel/project.json` into `../rewrite-labs-deploy/`. No git context = no author check = clean deploy every time.

---

## The Philosophy

> *Talent is not the bottleneck. Tooling is.*

Every tool at Rewrite Labs was built because I hit the problem first — not because a market gap appeared in a spreadsheet. No tools designed for a pitch deck. No features added to justify a price hike. Just real friction, and the cleanest fix possible.

**[Read the full manifesto →](https://rewritelabs.vercel.app/manifesto)**

---

## The Builder

**M. Adhitya** — CS Engineer · AI Researcher · Published Author · Builder

- Built 8 live AI tools, solo, 100% bootstrapped
- Author of *The Rewrite*
- Google & Microsoft certified in AI/prompting fundamentals

[![LinkedIn](https://img.shields.io/badge/LinkedIn-M.%20Adhitya-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/iamadhitya/)
[![Dev.to](https://img.shields.io/badge/Dev.to-iamadhitya-0A0A0A?style=flat-square&logo=devdotto)](https://dev.to/iamadhitya)
[![Medium](https://img.shields.io/badge/Medium-m__adhitya__-12100E?style=flat-square&logo=medium)](https://medium.com/@m_adhitya_)
[![Rewrite Labs](https://img.shields.io/badge/Site-rewritelabs.vercel.app-39FF14?style=flat-square)](https://rewritelabs.vercel.app)

---

© 2026 Rewrite Labs · M Adhitya. All rights reserved.

---

## Set up on a new laptop

Install [Git](https://git-scm.com) and [Node.js 22](https://nodejs.org). Then:

```powershell
git clone https://github.com/iamadhitya1/rewrite-labs.git rewrite-labs
```

```powershell
cd rewrite-labs
```

```powershell
npm ci
```

### Keys

Create `.env.local` in the project folder. Never commit it. Add the same values in the Vercel
project under Settings, Environment Variables.

| Name | Where to get it |
|---|---|
| `VITE_CLERK_PUBLISHABLE_KEY` | Clerk dashboard, API keys |
| `CLERK_SECRET_KEY` | Clerk dashboard, API keys (server only) |
| `VITE_RAZORPAY_KEY_ID` | Razorpay dashboard, API keys (public key id) |
| `RAZORPAY_KEY_SECRET` | Razorpay dashboard, API keys (server only) |
| `RAZORPAY_WEBHOOK_SECRET` | Razorpay dashboard, Webhooks |
| `VITE_RAZORPAY_PRO_MONTHLY_PLAN_ID` | Razorpay dashboard, Subscription plans |
| `VITE_RAZORPAY_PRO_YEARLY_PLAN_ID` | Razorpay dashboard, Subscription plans |

### Run, test and deploy

```powershell
npm run dev
```

`npm run dev` serves the frontend only. The functions in `api/` run on Vercel (or with `npx vercel dev`).

Deploy. Link the project once. The build script then writes a separate deploy folder:

```powershell
npx vercel link --project rewritelabs
```

```powershell
npm run build:vercel
```

```powershell
cd ../rewrite-labs-deploy
```

```powershell
npx vercel --prod
```

## Licence

All rights reserved. See [LICENSE](LICENSE).
