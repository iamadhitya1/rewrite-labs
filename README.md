# Rewrite Labs

**AI tools for the problems costing engineers the most.**

[![Live Site](https://img.shields.io/badge/Live%20Site-rewritelabs.vercel.app-39FF14?style=for-the-badge)](https://rewritelabs.vercel.app)
[![Built by M. Adhitya](https://img.shields.io/badge/Built%20by-M.%20Adhitya-0a0a0a?style=for-the-badge)](https://www.linkedin.com/in/loveadhitya/)
[![6 Tools Live](https://img.shields.io/badge/Tools-6%20Live-39FF14?style=for-the-badge)]()
[![100% Bootstrapped](https://img.shields.io/badge/Funding-Bootstrapped-0a0a0a?style=for-the-badge)]()

---

## What Is Rewrite Labs?

Rewrite Labs is an AI tool studio for engineers and builders. Every tool is built around one principle: **specific beats general**. ChatGPT can do everything passably. These tools do one thing exceptionally — and they're all free to start.

🌐 **[rewritelabs.vercel.app](https://rewritelabs.vercel.app)**

---

## The Six Tools

| Tool | Problem It Solves | Tier |
|---|---|---|
| [**Unclause**](https://unclause-rwl.vercel.app) | You sign contracts without understanding them | Free + Pro |
| [**ToneFix**](https://tonefix-rwl.vercel.app) | Your messages land wrong and cost you opportunities | Free + Pro |
| [**FocusVision**](https://focusvision-rwl.vercel.app) | You can't focus long enough to ship | Free + Pro |
| [**Lectura.AI**](https://lectura-rwl.vercel.app) | You read a lot but retain almost nothing | Free + Pro |
| [**DataPulse**](https://datapulse-rwl.vercel.app) | Your data won't tell you what it means fast enough | Free + Pro |
| [**Rewrite OS**](https://rewriteos-rwl.vercel.app) | Your goals are scattered and never execute | Free |

---

## Tech Stack

The main website is a React + Vite SPA deployed on Vercel.

| Layer | Tech |
|---|---|
| Framework | React 19 + Vite 7 |
| Routing | React Router v7 |
| Animations | Framer Motion |
| SEO | react-helmet-async (per-page meta + JSON-LD) |
| Icons | Lucide React |
| Deployment | Vercel |

Each individual tool is a separate Vercel project with its own serverless API routes.

---

## Repo Structure

```
rewrite-labs/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # React Router nav with active states
│   │   ├── Footer.jsx        # Dynamic — auto-populates from products.js
│   │   └── SEO.jsx           # Per-page meta tags, Open Graph, JSON-LD
│   ├── data/
│   │   ├── products.js       # Single source of truth for all 6 tools
│   │   └── blog.js           # Blog post metadata (slug, title, date, category)
│   ├── content/
│   │   └── posts/            # 8 fully-written SEO article components
│   ├── pages/
│   │   ├── Home.jsx          # Landing page with problems strip + tool grid
│   │   ├── Tools.jsx         # Full tool breakdown page
│   │   ├── Manifesto.jsx     # Philosophy page
│   │   ├── About.jsx         # Founder + press recognition
│   │   ├── Legal.jsx         # Privacy · Terms · Refund · Contact
│   │   ├── Blog.jsx          # Blog index — auto-populates from blog.js
│   │   └── BlogPost.jsx      # Individual post renderer with per-post SEO
│   ├── App.jsx               # Router + layout shell
│   └── App.css               # Full design system (dark, terminal aesthetic)
├── public/
│   ├── sitemap.xml           # 14 routes: 5 pages + blog index + 8 posts
│   └── robots.txt
└── vercel.json               # SPA rewrite rules for React Router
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

## The Philosophy

> *Talent is not the bottleneck. Tooling is.*

Every tool at Rewrite Labs was built because the founder hit the problem first — not because a market gap appeared in a spreadsheet. No tools designed for a pitch deck. No features added to justify a price hike. Just real friction, and the cleanest fix possible.

**[Read the full manifesto →](https://rewritelabs.vercel.app/manifesto)**

---

## The Builder

**M. Adhitya** — CS Engineer · AI Researcher · Published Author · Solo Founder

- Built 6 live AI tools, solo, 100% bootstrapped
- Author of *The Rewrite* — reached 3,000+ engineers
- Microsoft Certified AI Engineer
- Featured in BeerBiceps SkillHouse

[![LinkedIn](https://img.shields.io/badge/LinkedIn-M.%20Adhitya-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/loveadhitya/)
[![Rewrite Labs](https://img.shields.io/badge/Site-rewritelabs.vercel.app-39FF14?style=flat-square)](https://rewritelabs.vercel.app)

---

© 2026 Rewrite Labs · All rights reserved.
