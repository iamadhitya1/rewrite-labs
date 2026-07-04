// ─────────────────────────────────────────────────────────────
//  REWRITE LABS — Curated AI Ecosystem
//  Tools we find genuinely useful. Add new entries here.
// ─────────────────────────────────────────────────────────────

export const ECOSYSTEM = [
  {
    id: 'pentagi',
    name: 'PentAGI',
    category: 'Security AI',
    tagline: 'Autonomous AI penetration testing — no human in the loop.',
    description:
      'Open-source multi-agent system that plans and executes penetration tests inside sandboxed Docker environments. Integrates 20+ security tools including Nmap, Metasploit, and sqlmap.',
    url: 'https://github.com/vxcontrol/pentagi',
    badge: 'Open Source',
  },
  {
    id: 'mimo',
    name: 'Mimo',
    category: 'Learning AI',
    tagline: 'Learn to code in 5-minute daily sessions.',
    description:
      'AI-powered coding education app with bite-sized interactive lessons across Python, JavaScript, SQL, and more. Has an AI builder that turns plain-English prompts into working apps.',
    url: 'https://mimo.org',
    badge: 'Free',
  },
  {
    id: 'cursor',
    name: 'Cursor',
    category: 'Dev Tools',
    tagline: 'The AI-first code editor.',
    description:
      'VS Code fork with deep AI integration — multi-file edits, codebase-aware chat, and AI that understands your entire project context, not just the open file.',
    url: 'https://cursor.com',
    badge: 'Freemium',
  },
  {
    id: 'perplexity',
    name: 'Perplexity',
    category: 'Research AI',
    tagline: 'AI search that cites its sources.',
    description:
      'Real-time AI search engine that returns cited answers instead of links. Useful for technical research, fact-checking, and getting up-to-date information without sifting through results.',
    url: 'https://perplexity.ai',
    badge: 'Freemium',
  },
  {
    id: 'v0',
    name: 'v0 by Vercel',
    category: 'Dev Tools',
    tagline: 'Describe a UI. Get production-ready code.',
    description:
      'AI UI generator that turns plain-English prompts into React + Tailwind components. Outputs clean, copy-paste-ready code — not wireframes.',
    url: 'https://v0.dev',
    badge: 'Freemium',
  },
  {
    id: 'bolt',
    name: 'Bolt.new',
    category: 'Dev Tools',
    tagline: 'Full-stack AI development in the browser.',
    description:
      'Prompt-to-full-stack app generator that runs entirely in the browser. Handles routing, state, API calls, and deployment — from idea to live URL in minutes.',
    url: 'https://bolt.new',
    badge: 'Freemium',
  },
  {
    id: 'elevenlabs',
    name: 'ElevenLabs',
    category: 'Audio AI',
    tagline: 'Human-quality AI voice generation.',
    description:
      'Text-to-speech and voice cloning platform with studio-quality output. Used for AI narration, content dubbing, and building voice-enabled products.',
    url: 'https://elevenlabs.io',
    badge: 'Freemium',
  },
  {
    id: 'notebooklm',
    name: 'NotebookLM',
    category: 'Research AI',
    tagline: 'AI research assistant grounded in your documents.',
    description:
      'Google\'s AI notebook that reads your PDFs, docs, and notes and lets you query them directly. Generates summaries, answers, and even podcast-style audio overviews.',
    url: 'https://notebooklm.google.com',
    badge: 'Free',
  },
  {
    id: 'replit',
    name: 'Replit',
    category: 'Dev Tools',
    tagline: 'Code, deploy, and host — all in one place.',
    description:
      'Browser-based IDE with an AI coding agent that builds, debugs, and deploys full applications. Zero local setup — great for rapid prototyping and shipping fast.',
    url: 'https://replit.com',
    badge: 'Freemium',
  },
  {
    id: 'claude',
    name: 'Claude',
    category: 'General AI',
    tagline: 'The AI built for nuanced, long-context work.',
    description:
      'Anthropic\'s frontier model — best-in-class for coding, document analysis, reasoning, and writing. Handles massive context windows with consistent quality throughout.',
    url: 'https://claude.ai',
    badge: 'Freemium',
  },
];

export const ECOSYSTEM_CATEGORIES = [
  'All',
  ...Array.from(new Set(ECOSYSTEM.map((t) => t.category))),
];
