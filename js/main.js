/* ==========================================================================
   PERSONAL PORTFOLIO — SINGLE CONFIGURATION BLOCK
   Customize your name, bio, links, skills, projects, and timeline right here.
   No build step or frameworks required — edit, save, and refresh index.html.
   ========================================================================== */

const SITE_CONFIG = {
  // Identity & Metadata
  name: 'Alex Rivera',                         // ← Your full name
  firstName: 'Alex',                           // ← Shown in navbar wordmark
  initials: 'AR',                              // ← 2-letter logo mark
  role: 'Frontend Engineering & UI Systems',   // ← Headline role / title
  location: 'San Francisco, CA',               // ← City, Country
  timezone: 'America/Los_Angeles',             // ← IANA timezone for live clock
  status: 'Available for freelance & full-time roles',
  heroExp: '4+ Years Building for the Web',
  email: 'alex.rivera@example.com',            // ← Your contact email
  bio: 'I design and engineer fast, responsive interfaces where sharp typography, purposeful motion, and clean architecture come together.',
  aboutP1:
    "I'm a developer and interface designer who loves sitting right at the intersection of engineering rigor and visual craft. Whether building a multi-brand design system or a playful interactive experiment, I care deeply about layout rhythm, accessibility, and 60fps performance.",
  aboutP2:
    'My workflow starts with clear structure and real user constraints—then layers in tactile feedback, responsive typography, and resilient code that stays enjoyable to maintain months after launch.',

  // Rotating hero roles
  rotatingRoles: [
    'Frontend Developer',
    'UI Systems Designer',
    'Creative Technologist',
    'Problem Solver',
  ],

  // Social Links (replace URLs with your real profiles)
  socials: [
    { label: 'GitHub', url: 'https://github.com/yourhandle', icon: 'github' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/yourhandle', icon: 'linkedin' },
    { label: 'X / Twitter', url: 'https://x.com/yourhandle', icon: 'twitter' },
    { label: 'Instagram', url: 'https://instagram.com/yourhandle', icon: 'instagram' },
  ],

  // Animated Stat Counters (About Bento Grid)
  stats: [
    { value: 28, suffix: '+', label: 'Projects Shipped' },
    { value: 4, suffix: '+', label: 'Years Coding' },
    { value: 18, suffix: 'k', label: 'Open-Source Downloads' },
    { value: 99, suffix: '%', label: 'Avg. Lighthouse Score' },
  ],

  // Marquee Ticker Items
  marquee: [
    'HTML5',
    'CSS3 / Grid',
    'JavaScript ES6+',
    'TypeScript',
    'UI Architecture',
    'Design Systems',
    'Web Accessibility',
    'Canvas & Motion',
    'Figma',
    'Performance Tuning',
    'REST APIs',
    'Git & CI/CD',
    'Responsive Design',
    'Micro-Interactions',
  ],

  // Categorized Skills Grid
  skills: [
    {
      category: 'Frontend Engineering',
      items: [
        { name: 'Semantic HTML5 & Accessibility', level: 96 },
        { name: 'Modern CSS3, Grid & Custom Props', level: 95 },
        { name: 'Vanilla JavaScript (ES6+)', level: 92 },
        { name: 'TypeScript & State Modeling', level: 84 },
      ],
      tools: ['DOM APIs', 'Canvas 2D', 'IntersectionObserver', 'Web Storage'],
    },
    {
      category: 'Design & Motion Craft',
      items: [
        { name: 'UI Systems & Design Tokens', level: 91 },
        { name: 'Typography & Layout Rhythm', level: 93 },
        { name: '60fps Animation & Transitions', level: 90 },
        { name: 'Interactive Prototyping', level: 86 },
      ],
      tools: ['Figma', 'SVG', 'WCAG AA', 'CSS Keyframes'],
    },
    {
      category: 'Workflow & Shipping',
      items: [
        { name: 'Core Web Vitals Optimization', level: 92 },
        { name: 'REST & GraphQL Integration', level: 85 },
        { name: 'Cross-Browser & Mobile QA', level: 94 },
        { name: 'Git, Reviews & Documentation', level: 90 },
      ],
      tools: ['Git', 'GitHub Actions', 'DevTools', 'Static Hosting'],
    },
  ],

  // 6 Realistic Placeholder Projects (with custom SVG/CSS mockups — no broken links)
  projects: [
    {
      id: 'pulseboard',
      title: 'Pulseboard Analytics',
      category: 'Web App',
      year: '2026',
      role: 'Lead Frontend & UI',
      timeline: '8 Weeks',
      metric: '42% Faster Reports',
      description:
        'Real-time SaaS revenue and retention dashboard with keyboard-first filtering, crisp sparklines, and zero-jank dark mode.',
      challenge:
        'Growth teams were juggling five slow spreadsheets to monitor churn, expansion MRR, and cohort health during weekly reviews.',
      solution:
        'Designed a unified command view with modular bento KPI cards, progressive chart rendering, semantic color tokens, and keyboard navigation for rapid drill-downs.',
      outcome:
        'Cut weekly reporting prep time by 42% while maintaining a 99 Lighthouse performance score across desktop and tablet viewports.',
      tags: ['HTML5', 'CSS Grid', 'ES6+', 'SVG Charts'],
      liveUrl: 'https://example.com/pulseboard',
      githubUrl: 'https://github.com/yourhandle/pulseboard',
      mockup: 'analytics',
    },
    {
      id: 'solstice-ds',
      title: 'Solstice Design System',
      category: 'UI / Design',
      year: '2026',
      role: 'Design Systems Lead',
      timeline: '10 Weeks',
      metric: '48 Accessible Tokens',
      description:
        'Multi-brand token architecture and accessible component documentation supporting dark, light, and high-contrast themes.',
      challenge:
        'Three product squads shipped inconsistent buttons, spacing, and focus rings, creating visual drift and accessibility regressions.',
      solution:
        'Built a semantic CSS custom-property pipeline with documented contrast ratios, interactive state matrices, and reusable layout primitives.',
      outcome:
        'Adopted across 4 products, cutting UI QA defects by 61% and speeding up new feature prototyping by nearly half.',
      tags: ['Design Tokens', 'CSS Variables', 'WCAG AA', 'Docs'],
      liveUrl: 'https://example.com/solstice',
      githubUrl: 'https://github.com/yourhandle/solstice-ds',
      mockup: 'design-system',
    },
    {
      id: 'synthwave-canvas',
      title: 'Drift Particle Studio',
      category: 'Creative Dev',
      year: '2025',
      role: 'Creative Developer',
      timeline: '4 Weeks',
      metric: '60fps Locked',
      description:
        'Interactive HTML5 Canvas field generator with pointer gravity, harmonic wave presets, and exportable wallpaper frames.',
      challenge:
        'Most browser visualizers drop frames on laptops or ignore reduced-motion preferences, draining battery and distracting users.',
      solution:
        'Engineered a lightweight particle engine using typed arrays, DPR clamping, visibility-aware pausing, and smooth preset interpolation.',
      outcome:
        'Featured in three web design showcases and downloaded over 8,000 times as a lightweight ambient backdrop snippet.',
      tags: ['Canvas 2D', 'requestAnimationFrame', 'Math', 'UI Controls'],
      liveUrl: 'https://example.com/drift-studio',
      githubUrl: 'https://github.com/yourhandle/drift-studio',
      mockup: 'creative-canvas',
    },
    {
      id: 'kanso-notes',
      title: 'Kanso Workspace',
      category: 'Web App',
      year: '2025',
      role: 'Solo Builder',
      timeline: '6 Weeks',
      metric: '100% Local-First',
      description:
        'Distraction-free note taking and daily planning workspace featuring instant fuzzy search, tags, and local browser persistence.',
      challenge:
        'Knowledge workers wanted the speed of a native scratchpad without account sign-ups, bloated toolbars, or sluggish cloud sync.',
      solution:
        'Crafted an editorial split-pane editor with Cmd+K quick switching, structured keyboard shortcuts, and automatic localStorage snapshots.',
      outcome:
        'Loads in under 120ms from cold cache and earns consistent praise for calm typography and zero-friction daily capture.',
      tags: ['LocalStorage', 'Keyboard UX', 'Typography', 'Vanilla JS'],
      liveUrl: 'https://example.com/kanso-notes',
      githubUrl: 'https://github.com/yourhandle/kanso-notes',
      mockup: 'notes',
    },
    {
      id: 'gridsmith',
      title: 'Gridsmith CSS Tool',
      category: 'Open Source',
      year: '2025',
      role: 'Creator & Maintainer',
      timeline: '5 Weeks',
      metric: '1.2k GitHub Stars',
      description:
        'Visual bento and editorial CSS Grid builder that outputs clean, semantic, responsive code with zero runtime dependencies.',
      challenge:
        'Developers often resort to deeply nested flex hacks when prototyping asymmetric bento layouts that break awkwardly on small screens.',
      solution:
        'Built a drag-to-span visual canvas that generates crisp grid-template-columns rules and accessible mobile stacking breakpoints automatically.',
      outcome:
        'Used by over 18,000 developers and designers with community contributions translating the guide into four languages.',
      tags: ['Open Source', 'CSS Grid', 'Codegen', 'Responsive'],
      liveUrl: 'https://example.com/gridsmith',
      githubUrl: 'https://github.com/yourhandle/gridsmith',
      mockup: 'grid-tool',
    },
    {
      id: 'meridian-travel',
      title: 'Meridian Field Guides',
      category: 'UI / Design',
      year: '2024',
      role: 'UI Designer & Dev',
      timeline: '6 Weeks',
      metric: '3.4× Time on Page',
      description:
        'Editorial city-guide experience pairing atmospheric gradient cards, interactive route maps, and curated neighborhood itineraries.',
      challenge:
        'Conventional travel sites overwhelm readers with cluttered booking ads and dense walls of unformatted tips.',
      solution:
        'Reframed the experience like an interactive print magazine using generous whitespace, tactile map markers, and saveable day plans.',
      outcome:
        'Increased average reading session by 3.4× and became a benchmark template for boutique editorial web launches.',
      tags: ['Editorial UI', 'Interactive SVG', 'Responsive', 'Motion'],
      liveUrl: 'https://example.com/meridian',
      githubUrl: 'https://github.com/yourhandle/meridian-guides',
      mockup: 'travel',
    },
  ],

  // Experience & Education Timeline
  timeline: [
    {
      type: 'Experience',
      period: '2024 — Present',
      role: 'Senior Frontend Developer',
      org: 'Northstar Digital Studio · Remote',
      description:
        'Leading UI architecture, design-system governance, and high-craft interactive launches for product startups and SaaS teams.',
      highlights: ['Design Systems', 'Performance Audits', 'Mentorship'],
    },
    {
      type: 'Experience',
      period: '2022 — 2024',
      role: 'Frontend Developer & UI Engineer',
      org: 'Beacon Labs · San Francisco, CA',
      description:
        'Shipped responsive web applications, interactive data dashboards, and accessibility overhauls that lifted user engagement and Lighthouse scores.',
      highlights: ['WCAG AA Compliance', 'Interactive Charts', 'CSS Architecture'],
    },
    {
      type: 'Freelance',
      period: '2021 — 2022',
      role: 'Independent Web Designer & Developer',
      org: 'Self-Employed',
      description:
        'Partnered with founders, creators, and studios to craft bespoke marketing sites, portfolios, and fast static landing pages from concept to launch.',
      highlights: ['Brand Systems', 'Responsive Builds', 'Client Strategy'],
    },
    {
      type: 'Education',
      period: '2018 — 2022',
      role: 'B.S. in Computer Science (HCI Track)',
      org: 'University of California',
      description:
        'Focused on human-computer interaction, software engineering fundamentals, computer graphics, and accessible interface design.',
      highlights: ['HCI Research', 'Web Graphics', 'Graduated w/ Honors'],
    },
  ],

  // Optional Contact Form Endpoint (leave empty for simulated demo mode)
  // Example Formspree: 'https://formspree.io/f/yourFormId'
  contactEndpoint: '',
};

/* ==========================================================================
   Inline SVG Icons & Project Mockup Generators (zero external image files)
   ========================================================================== */
const SOCIAL_ICONS = {
  github:
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.11.79-.25.79-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.53-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>',
  linkedin:
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.06c.53-1 1.83-2.06 3.76-2.06 4.02 0 4.78 2.65 4.78 6.1V21h-4v-5.58c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.94V21h-4V9Z"/></svg>',
  twitter:
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.25l-4.9-6.4L6.45 22H3.33l7.24-8.28L.8 2h6.4l4.43 5.85L18.9 2Zm-1.1 18h1.73L6.26 3.9H4.4L17.8 20Z"/></svg>',
  instagram:
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
};

function createProjectMockup(type, uid) {
  const safeId = `m-${type}-${uid}`;
  switch (type) {
    case 'analytics':
      return `
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pulseboard Analytics UI mockup">
          <defs>
            <linearGradient id="${safeId}-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#0b1324"/>
              <stop offset="100%" stop-color="#111936"/>
            </linearGradient>
            <linearGradient id="${safeId}-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#22d3ee"/>
              <stop offset="100%" stop-color="#818cf8"/>
            </linearGradient>
            <linearGradient id="${safeId}-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="#22d3ee" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <rect width="480" height="300" fill="url(#${safeId}-bg)"/>
          <circle cx="410" cy="48" r="130" fill="#818cf8" opacity="0.16"/>
          <rect x="26" y="24" width="428" height="252" rx="16" fill="#0f172a" fill-opacity="0.88" stroke="#ffffff" stroke-opacity="0.1"/>
          <circle cx="48" cy="46" r="4" fill="#f87171"/>
          <circle cx="62" cy="46" r="4" fill="#fbbf24"/>
          <circle cx="76" cy="46" r="4" fill="#34d399"/>
          <rect x="102" y="40" width="110" height="12" rx="6" fill="#ffffff" fill-opacity="0.12"/>
          <rect x="46" y="74" width="118" height="62" rx="12" fill="#1e293b" fill-opacity="0.7" stroke="#22d3ee" stroke-opacity="0.28"/>
          <rect x="60" y="88" width="54" height="7" rx="3.5" fill="#94a3b8" fill-opacity="0.5"/>
          <rect x="60" y="105" width="76" height="16" rx="4" fill="#22d3ee" fill-opacity="0.9"/>
          <rect x="180" y="74" width="118" height="62" rx="12" fill="#1e293b" fill-opacity="0.6" stroke="#ffffff" stroke-opacity="0.08"/>
          <rect x="194" y="88" width="60" height="7" rx="3.5" fill="#94a3b8" fill-opacity="0.5"/>
          <rect x="194" y="105" width="68" height="16" rx="4" fill="#818cf8" fill-opacity="0.88"/>
          <rect x="314" y="74" width="118" height="62" rx="12" fill="#1e293b" fill-opacity="0.6" stroke="#ffffff" stroke-opacity="0.08"/>
          <rect x="328" y="88" width="48" height="7" rx="3.5" fill="#94a3b8" fill-opacity="0.5"/>
          <rect x="328" y="105" width="80" height="16" rx="4" fill="#34d399" fill-opacity="0.85"/>
          <rect x="46" y="154" width="386" height="104" rx="12" fill="#0b1120" stroke="#ffffff" stroke-opacity="0.08"/>
          <path d="M64 234 L112 212 L162 222 L212 192 L262 200 L312 174 L362 182 L412 164 L412 246 L64 246 Z" fill="url(#${safeId}-area)"/>
          <path d="M64 234 L112 212 L162 222 L212 192 L262 200 L312 174 L362 182 L412 164" fill="none" stroke="url(#${safeId}-line)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="312" cy="174" r="5" fill="#22d3ee"/>
          <circle cx="412" cy="164" r="5" fill="#c084fc"/>
        </svg>`;

    case 'design-system':
      return `
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Solstice Design System mockup">
          <defs>
            <linearGradient id="${safeId}-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#131126"/>
              <stop offset="100%" stop-color="#0b192c"/>
            </linearGradient>
            <linearGradient id="${safeId}-accent" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#22d3ee"/>
              <stop offset="55%" stop-color="#818cf8"/>
              <stop offset="100%" stop-color="#c084fc"/>
            </linearGradient>
          </defs>
          <rect width="480" height="300" fill="url(#${safeId}-bg)"/>
          <circle cx="96" cy="52" r="120" fill="#22d3ee" opacity="0.16"/>
          <circle cx="390" cy="240" r="130" fill="#c084fc" opacity="0.18"/>
          <rect x="34" y="32" width="128" height="236" rx="16" fill="#0f172a" fill-opacity="0.86" stroke="#ffffff" stroke-opacity="0.12"/>
          <rect x="52" y="54" width="92" height="34" rx="10" fill="#22d3ee"/>
          <rect x="52" y="100" width="92" height="34" rx="10" fill="#818cf8"/>
          <rect x="52" y="146" width="92" height="34" rx="10" fill="#c084fc"/>
          <rect x="52" y="192" width="92" height="34" rx="10" fill="#334155"/>
          <rect x="180" y="32" width="266" height="106" rx="16" fill="#0f172a" fill-opacity="0.86" stroke="#ffffff" stroke-opacity="0.12"/>
          <text x="204" y="76" fill="#f3f5f8" font-family="system-ui, sans-serif" font-size="30" font-weight="700">Aa Bb</text>
          <rect x="204" y="92" width="154" height="8" rx="4" fill="#94a3b8" fill-opacity="0.45"/>
          <rect x="204" y="110" width="98" height="8" rx="4" fill="#22d3ee" fill-opacity="0.7"/>
          <rect x="180" y="154" width="266" height="114" rx="16" fill="#0f172a" fill-opacity="0.86" stroke="#ffffff" stroke-opacity="0.12"/>
          <rect x="204" y="178" width="108" height="34" rx="17" fill="url(#${safeId}-accent)"/>
          <rect x="324" y="178" width="96" height="34" rx="17" fill="none" stroke="#818cf8" stroke-width="1.6"/>
          <rect x="204" y="226" width="54" height="22" rx="11" fill="#22d3ee" fill-opacity="0.18" stroke="#22d3ee" stroke-opacity="0.4"/>
          <rect x="268" y="226" width="64" height="22" rx="11" fill="#818cf8" fill-opacity="0.18" stroke="#818cf8" stroke-opacity="0.4"/>
          <rect x="342" y="226" width="76" height="22" rx="11" fill="#34d399" fill-opacity="0.18" stroke="#34d399" stroke-opacity="0.4"/>
        </svg>`;

    case 'creative-canvas':
      return `
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Drift Particle Studio mockup">
          <defs>
            <linearGradient id="${safeId}-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#050811"/>
              <stop offset="100%" stop-color="#111630"/>
            </linearGradient>
            <radialGradient id="${safeId}-orb" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.9"/>
              <stop offset="48%" stop-color="#818cf8" stop-opacity="0.42"/>
              <stop offset="100%" stop-color="#c084fc" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="480" height="300" fill="url(#${safeId}-bg)"/>
          <circle cx="240" cy="146" r="126" fill="url(#${safeId}-orb)"/>
          <g stroke="#22d3ee" stroke-opacity="0.35" stroke-width="1">
            <line x1="88" y1="78" x2="178" y2="122"/>
            <line x1="178" y1="122" x2="246" y2="82"/>
            <line x1="246" y1="82" x2="338" y2="136"/>
            <line x1="178" y1="122" x2="220" y2="196"/>
            <line x1="220" y1="196" x2="338" y2="136"/>
            <line x1="338" y1="136" x2="394" y2="86"/>
            <line x1="118" y1="204" x2="220" y2="196"/>
            <line x1="220" y1="196" x2="306" y2="232"/>
            <line x1="306" y1="232" x2="390" y2="194"/>
          </g>
          <circle cx="88" cy="78" r="4" fill="#22d3ee"/>
          <circle cx="178" cy="122" r="6" fill="#f3f5f8"/>
          <circle cx="246" cy="82" r="5" fill="#818cf8"/>
          <circle cx="338" cy="136" r="6.5" fill="#22d3ee"/>
          <circle cx="394" cy="86" r="4" fill="#c084fc"/>
          <circle cx="118" cy="204" r="4" fill="#818cf8"/>
          <circle cx="220" cy="196" r="5.5" fill="#c084fc"/>
          <circle cx="306" cy="232" r="4.5" fill="#22d3ee"/>
          <circle cx="390" cy="194" r="4" fill="#f3f5f8"/>
          <rect x="134" y="246" width="212" height="30" rx="15" fill="#0f172a" fill-opacity="0.82" stroke="#ffffff" stroke-opacity="0.14"/>
          <rect x="154" y="258" width="64" height="6" rx="3" fill="#22d3ee"/>
          <rect x="228" y="258" width="52" height="6" rx="3" fill="#818cf8" fill-opacity="0.7"/>
          <rect x="290" y="258" width="38" height="6" rx="3" fill="#c084fc" fill-opacity="0.65"/>
        </svg>`;

    case 'notes':
      return `
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kanso Workspace mockup">
          <defs>
            <linearGradient id="${safeId}-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#0c111b"/>
              <stop offset="100%" stop-color="#172033"/>
            </linearGradient>
          </defs>
          <rect width="480" height="300" fill="url(#${safeId}-bg)"/>
          <circle cx="390" cy="240" r="110" fill="#22d3ee" opacity="0.12"/>
          <rect x="30" y="26" width="420" height="248" rx="16" fill="#0b101a" stroke="#ffffff" stroke-opacity="0.12"/>
          <rect x="30" y="26" width="128" height="248" rx="16" fill="#111827"/>
          <rect x="142" y="26" width="16" height="248" fill="#111827"/>
          <rect x="48" y="48" width="84" height="10" rx="5" fill="#22d3ee" fill-opacity="0.8"/>
          <rect x="48" y="74" width="90" height="26" rx="7" fill="#1e293b" stroke="#22d3ee" stroke-opacity="0.3"/>
          <rect x="48" y="110" width="90" height="20" rx="6" fill="#1e293b" fill-opacity="0.4"/>
          <rect x="48" y="138" width="90" height="20" rx="6" fill="#1e293b" fill-opacity="0.4"/>
          <rect x="48" y="166" width="90" height="20" rx="6" fill="#1e293b" fill-opacity="0.4"/>
          <rect x="184" y="54" width="164" height="18" rx="5" fill="#f3f5f8" fill-opacity="0.9"/>
          <rect x="184" y="88" width="232" height="8" rx="4" fill="#94a3b8" fill-opacity="0.45"/>
          <rect x="184" y="106" width="206" height="8" rx="4" fill="#94a3b8" fill-opacity="0.38"/>
          <rect x="184" y="124" width="174" height="8" rx="4" fill="#94a3b8" fill-opacity="0.32"/>
          <rect x="184" y="158" width="232" height="44" rx="10" fill="#1e293b" fill-opacity="0.72" stroke="#818cf8" stroke-opacity="0.32"/>
          <rect x="200" y="176" width="112" height="8" rx="4" fill="#818cf8"/>
          <rect x="330" y="173" width="68" height="14" rx="7" fill="#22d3ee" fill-opacity="0.2"/>
          <rect x="184" y="220" width="14" height="14" rx="4" fill="#34d399" fill-opacity="0.85"/>
          <rect x="208" y="223" width="136" height="8" rx="4" fill="#94a3b8" fill-opacity="0.42"/>
        </svg>`;

    case 'grid-tool':
      return `
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gridsmith CSS builder mockup">
          <defs>
            <linearGradient id="${safeId}-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#090e1a"/>
              <stop offset="100%" stop-color="#141831"/>
            </linearGradient>
            <linearGradient id="${safeId}-b1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.35"/>
              <stop offset="100%" stop-color="#818cf8" stop-opacity="0.18"/>
            </linearGradient>
          </defs>
          <rect width="480" height="300" fill="url(#${safeId}-bg)"/>
          <g stroke="#ffffff" stroke-opacity="0.06" stroke-dasharray="4 6">
            <line x1="120" y1="0" x2="120" y2="300"/>
            <line x1="240" y1="0" x2="240" y2="300"/>
            <line x1="360" y1="0" x2="360" y2="300"/>
            <line x1="0" y1="100" x2="480" y2="100"/>
            <line x1="0" y1="200" x2="480" y2="200"/>
          </g>
          <rect x="38" y="34" width="248" height="122" rx="14" fill="url(#${safeId}-b1)" stroke="#22d3ee" stroke-opacity="0.7" stroke-width="1.5"/>
          <rect x="302" y="34" width="140" height="122" rx="14" fill="#1e293b" fill-opacity="0.6" stroke="#818cf8" stroke-opacity="0.55" stroke-width="1.5"/>
          <rect x="38" y="172" width="136" height="94" rx="14" fill="#1e293b" fill-opacity="0.6" stroke="#c084fc" stroke-opacity="0.55" stroke-width="1.5"/>
          <rect x="190" y="172" width="252" height="94" rx="14" fill="#1e293b" fill-opacity="0.52" stroke="#ffffff" stroke-opacity="0.2" stroke-width="1.5"/>
          <text x="58" y="64" fill="#f3f5f8" font-family="ui-monospace, monospace" font-size="11">span 2 × 1</text>
          <text x="322" y="64" fill="#818cf8" font-family="ui-monospace, monospace" font-size="11">1fr</text>
          <text x="58" y="202" fill="#c084fc" font-family="ui-monospace, monospace" font-size="11">auto</text>
          <text x="210" y="202" fill="#94a3b8" font-family="ui-monospace, monospace" font-size="11">grid-template-columns</text>
          <rect x="210" y="218" width="168" height="10" rx="5" fill="#22d3ee" fill-opacity="0.5"/>
        </svg>`;

    default:
      return `
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Meridian Field Guides mockup">
          <defs>
            <linearGradient id="${safeId}-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#0d1526"/>
              <stop offset="100%" stop-color="#1c1534"/>
            </linearGradient>
            <linearGradient id="${safeId}-route" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#22d3ee"/>
              <stop offset="100%" stop-color="#c084fc"/>
            </linearGradient>
          </defs>
          <rect width="480" height="300" fill="url(#${safeId}-bg)"/>
          <circle cx="340" cy="86" r="110" fill="#22d3ee" opacity="0.16"/>
          <path d="M52 220 C128 190, 142 98, 226 130 S348 214, 428 74" fill="none" stroke="url(#${safeId}-route)" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="6 7"/>
          <circle cx="52" cy="220" r="8" fill="#22d3ee"/>
          <circle cx="226" cy="130" r="9" fill="#818cf8" stroke="#f3f5f8" stroke-width="2.5"/>
          <circle cx="428" cy="74" r="8" fill="#c084fc"/>
          <rect x="44" y="34" width="174" height="94" rx="14" fill="#0f172a" fill-opacity="0.86" stroke="#ffffff" stroke-opacity="0.14"/>
          <rect x="60" y="52" width="66" height="8" rx="4" fill="#22d3ee"/>
          <rect x="60" y="70" width="124" height="14" rx="4" fill="#f3f5f8" fill-opacity="0.9"/>
          <rect x="60" y="94" width="94" height="8" rx="4" fill="#94a3b8" fill-opacity="0.5"/>
          <rect x="268" y="190" width="172" height="76" rx="14" fill="#0f172a" fill-opacity="0.86" stroke="#ffffff" stroke-opacity="0.14"/>
          <rect x="284" y="210" width="110" height="10" rx="5" fill="#c084fc" fill-opacity="0.9"/>
          <rect x="284" y="232" width="132" height="8" rx="4" fill="#94a3b8" fill-opacity="0.45"/>
        </svg>`;
  }
}

/* ==========================================================================
   Core Initialization
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // 1. Populate dynamic content from SITE_CONFIG
  hydrateConfig();
  renderStats();
  renderMarquee();
  renderSkills();
  renderProjectsModule();
  renderTimeline();
  renderSocials();
  initLocalClock();

  // 2. Global chrome & interactive effects
  initPreloader(prefersReducedMotion);
  initThemeToggle();
  initMobileDrawer();
  initScrollEffects();
  initRevealObserver(prefersReducedMotion);
  initTypewriter(prefersReducedMotion);
  initHeroCanvas(prefersReducedMotion);
  initCustomCursor(isFinePointer, prefersReducedMotion);
  initMagneticButtons(isFinePointer, prefersReducedMotion);
  initSpotlightCards(isFinePointer, prefersReducedMotion);
  initCopyEmail();
  initContactForm();
});

/* ==========================================================================
   Hydration & Dynamic Renderers
   ========================================================================== */
function hydrateConfig() {
  document.title = `${SITE_CONFIG.name} — ${SITE_CONFIG.role}`;

  document.querySelectorAll('[data-config]').forEach((el) => {
    const key = el.getAttribute('data-config');
    if (key === 'firstName') {
      el.innerHTML = `${escapeHtml(SITE_CONFIG.firstName)}<span class="accent-dot">.</span>`;
    } else if (key in SITE_CONFIG) {
      el.textContent = SITE_CONFIG[key];
    }
  });

  const yearEl = document.getElementById('copyright-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return map[ch];
  });
}

function renderSocials() {
  const targets = [
    document.getElementById('contact-socials'),
    document.getElementById('footer-socials'),
    document.getElementById('mobile-socials'),
  ];

  targets.forEach((container, index) => {
    if (!container) return;
    const isPill = index === 0;
    container.innerHTML = SITE_CONFIG.socials
      .map((s) => {
        const icon = SOCIAL_ICONS[s.icon] || '';
        if (isPill) {
          return `<a href="${escapeHtml(s.url)}" class="social-pill" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(s.label)}">${icon}<span>${escapeHtml(s.label)}</span></a>`;
        }
        return `<a href="${escapeHtml(s.url)}" class="icon-btn" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(s.label)}" title="${escapeHtml(s.label)}">${icon}</a>`;
      })
      .join('');
  });
}

function renderStats() {
  const grid = document.getElementById('stats-grid');
  if (!grid) return;

  grid.innerHTML = SITE_CONFIG.stats
    .map(
      (s) => `
        <div class="stat-item">
          <span class="stat-value" data-count-target="${s.value}" data-count-suffix="${escapeHtml(s.suffix || '')}">0${escapeHtml(s.suffix || '')}</span>
          <span class="stat-label">${escapeHtml(s.label)}</span>
        </div>`
    )
    .join('');
}

function renderMarquee() {
  const track = document.getElementById('marquee-track');
  if (!track) return;
  const itemsHtml = SITE_CONFIG.marquee
    .map((item) => `<span class="marquee-item">${escapeHtml(item)}</span>`)
    .join('');
  // Duplicated twice for seamless translateX(-50%) infinite loop
  track.innerHTML = itemsHtml + itemsHtml;
}

function renderSkills() {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;

  grid.innerHTML = SITE_CONFIG.skills
    .map(
      (group, gIdx) => `
        <article class="skill-card spotlight-card reveal" style="--delay: ${gIdx * 0.08}s" data-tilt>
          <div class="spotlight-card__glow" aria-hidden="true"></div>
          <div class="skill-card__inner">
            <div class="skill-card__head">
              <h3 class="skill-card__title">${escapeHtml(group.category)}</h3>
              <span class="skill-card__count mono">0${group.items.length}</span>
            </div>
            <div class="skill-bars">
              ${group.items
                .map(
                  (item, iIdx) => `
                    <div>
                      <div class="skill-row__top">
                        <span>${escapeHtml(item.name)}</span>
                        <span class="skill-row__pct">${item.level}%</span>
                      </div>
                      <div class="skill-bar" role="progressbar" aria-valuenow="${item.level}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(item.name)}">
                        <div class="skill-bar__fill" style="--level: ${(item.level / 100).toFixed(2)}; --bar-delay: ${0.08 + iIdx * 0.09}s"></div>
                      </div>
                    </div>`
                )
                .join('')}
            </div>
            <div class="skill-tags">
              ${group.tools.map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join('')}
            </div>
          </div>
        </article>`
    )
    .join('');
}

function renderTimeline() {
  const container = document.getElementById('timeline');
  if (!container) return;

  const html = SITE_CONFIG.timeline
    .map(
      (item, idx) => `
        <article class="timeline-item reveal" style="--delay: ${idx * 0.07}s">
          <span class="timeline-item__dot" aria-hidden="true"></span>
          <div class="timeline-card spotlight-card">
            <div class="spotlight-card__glow" aria-hidden="true"></div>
            <div class="timeline-card__inner">
              <div class="timeline-card__head">
                <span class="timeline-card__period mono">${escapeHtml(item.period)}</span>
                <span class="timeline-card__type mono">${escapeHtml(item.type)}</span>
              </div>
              <h3 class="timeline-card__role">${escapeHtml(item.role)}</h3>
              <p class="timeline-card__org">${escapeHtml(item.org)}</p>
              <p class="timeline-card__desc">${escapeHtml(item.description)}</p>
              <div class="timeline-card__highlights">
                ${item.highlights.map((h) => `<span class="chip">${escapeHtml(h)}</span>`).join('')}
              </div>
            </div>
          </div>
        </article>`
    )
    .join('');

  container.insertAdjacentHTML('beforeend', html);
}

function initLocalClock() {
  const el = document.getElementById('local-time');
  if (!el) return;

  const update = () => {
    try {
      const formatted = new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: SITE_CONFIG.timezone,
        hour12: true,
      }).format(new Date());
      el.textContent = formatted;
    } catch {
      el.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
  };

  update();
  window.setInterval(update, 30000);
}

/* ==========================================================================
   Preloader (< 1.2s)
   ========================================================================== */
function initPreloader(reducedMotion) {
  const preloader = document.getElementById('preloader');
  if (!preloader || reducedMotion) {
    document.body.classList.add('hero-ready');
    if (preloader) preloader.classList.add('is-hidden');
    return;
  }

  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    preloader.classList.add('is-hidden');
    document.body.classList.add('hero-ready');
    window.setTimeout(() => preloader.remove(), 500);
  };

  // Guaranteed crisp dismissal well under 1.2s
  window.setTimeout(finish, 780);
  window.addEventListener('load', () => window.setTimeout(finish, 180), { once: true });
}

/* ==========================================================================
   Dark / Light Theme Toggle
   ========================================================================== */
function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  const syncMeta = (theme) => {
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#f6f7fb' : '#08090c');
    }
  };

  syncMeta(root.getAttribute('data-theme') || 'dark');

  if (!btn) return;
  btn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    syncMeta(next);
    try {
      localStorage.setItem('portfolio-theme', next);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: next } }));
  });
}

/* ==========================================================================
   Mobile Drawer Navigation
   ========================================================================== */
function initMobileDrawer() {
  const hamburger = document.getElementById('hamburger');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const closeBtn = document.getElementById('drawer-close');
  if (!hamburger || !drawer || !backdrop) return;

  let lastFocused = null;

  const setOpen = (open) => {
    hamburger.classList.toggle('is-open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    backdrop.classList.toggle('is-open', open);
    document.body.classList.toggle('drawer-open', open);

    if (open) {
      lastFocused = document.activeElement;
      const firstLink = drawer.querySelector('a, button');
      if (firstLink) firstLink.focus();
    } else if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  };

  hamburger.addEventListener('click', () => setOpen(!drawer.classList.contains('is-open')));
  if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
  backdrop.addEventListener('click', () => setOpen(false));

  drawer.querySelectorAll('a, [data-copy-email]').forEach((item) => {
    item.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
    }
  });
}

/* ==========================================================================
   Scroll Progress, Shrinking Navbar, Timeline Fill & Scroll-Spy
   ========================================================================== */
function initScrollEffects() {
  const progressBar = document.getElementById('scroll-progress');
  const navbar = document.getElementById('navbar');
  const timeline = document.getElementById('timeline');
  const timelineProgress = document.getElementById('timeline-progress');
  const backToTop = document.getElementById('back-to-top');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[data-nav]'));

  let ticking = false;

  const updateScrollUI = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    if (navbar) {
      navbar.classList.toggle('scrolled', scrollTop > 36);
    }

    if (timeline && timelineProgress) {
      const rect = timeline.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.72;
      const ratio = (viewportMid - rect.top) / rect.height;
      const clamped = Math.min(Math.max(ratio, 0), 1);
      timelineProgress.style.transform = `scaleY(${clamped.toFixed(4)})`;
    }

    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollUI);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Scroll-Spy via IntersectionObserver
  const sections = navLinks
    .map((link) => document.getElementById(link.getAttribute('data-nav')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('data-nav') === id);
            });
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );

    sections.forEach((sec) => spyObserver.observe(sec));
  }
}

/* ==========================================================================
   Scroll-Triggered Reveals & Animated Stat Counters
   ========================================================================== */
function initRevealObserver(reducedMotion) {
  const reveals = document.querySelectorAll('.reveal');
  const counters = document.querySelectorAll('[data-count-target]');

  const animateCounter = (el) => {
    const target = Number(el.getAttribute('data-count-target')) || 0;
    const suffix = el.getAttribute('data-count-suffix') || '';

    if (reducedMotion) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 1250;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(eased * target);
      el.textContent = `${current}${suffix}`;
      if (t < 1) {
        window.requestAnimationFrame(tick);
      }
    };

    window.requestAnimationFrame(tick);
  };

  if (reducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
    counters.forEach((el) => animateCounter(el));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
  );

  reveals.forEach((el) => revealObserver.observe(el));

  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((el) => counterObserver.observe(el));
}

/* ==========================================================================
   Hero Typing / Word Rotator
   ========================================================================== */
function initTypewriter(reducedMotion) {
  const target = document.getElementById('typewriter-word');
  if (!target) return;

  const words = SITE_CONFIG.rotatingRoles;
  if (!words.length) return;
  if (reducedMotion) {
    target.textContent = words[0];
    return;
  }

  let wordIdx = 0;
  let charIdx = words[0].length;
  let isDeleting = true;

  const step = () => {
    const word = words[wordIdx];

    if (isDeleting) {
      charIdx -= 1;
      target.textContent = word.slice(0, charIdx);
      if (charIdx === 0) {
        isDeleting = false;
        wordIdx = (wordIdx + 1) % words.length;
        window.setTimeout(step, 320);
        return;
      }
      window.setTimeout(step, 40);
    } else {
      charIdx += 1;
      target.textContent = word.slice(0, charIdx);
      if (charIdx === word.length) {
        isDeleting = true;
        window.setTimeout(step, 1900);
        return;
      }
      window.setTimeout(step, 72);
    }
  };

  window.setTimeout(step, 2200);
}

/* ==========================================================================
   Hero Canvas Constellation / Particle Network
   ========================================================================== */
function initHeroCanvas(reducedMotion) {
  const canvas = document.getElementById('hero-canvas');
  const hero = document.getElementById('hero');
  if (!canvas || !hero) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let rafId = null;
  let isHeroVisible = true;
  const pointer = { x: -9999, y: -9999, active: false };

  const getPalette = () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    return isLight
      ? { dot: 'rgba(2, 132, 199, 0.55)', line: 'rgba(79, 70, 229, ', pointerLine: 'rgba(2, 132, 199, ' }
      : { dot: 'rgba(34, 211, 238, 0.6)', line: 'rgba(129, 140, 248, ', pointerLine: 'rgba(34, 211, 238, ' };
  };

  let palette = getPalette();
  window.addEventListener('themechange', () => {
    palette = getPalette();
    if (reducedMotion) drawFrame();
  });

  const createParticles = () => {
    const area = width * height;
    const count = Math.min(Math.max(Math.floor(area / 19000), 28), 72);
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.36,
      vy: (Math.random() - 0.5) * 0.36,
      r: Math.random() * 1.6 + 1.1,
    }));
  };

  const resize = () => {
    const rect = hero.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createParticles();
    if (reducedMotion) drawFrame();
  };

  const drawFrame = () => {
    ctx.clearRect(0, 0, width, height);
    const maxDist = 128;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      if (!reducedMotion) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150 && dist > 1) {
            const force = (150 - dist) / 150;
            p.x -= (dx / dist) * force * 0.55;
            p.y -= (dy / dist) * force * 0.55;
          }
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = palette.dot;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.24;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `${palette.line}${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (pointer.active) {
        const pDist = Math.hypot(p.x - pointer.x, p.y - pointer.y);
        if (pDist < 175) {
          const alpha = (1 - pDist / 175) * 0.34;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `${palette.pointerLine}${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
  };

  const loop = () => {
    if (!isHeroVisible) {
      rafId = null;
      return;
    }
    drawFrame();
    rafId = window.requestAnimationFrame(loop);
  };

  resize();
  window.addEventListener('resize', resize, { passive: true });

  hero.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = hero.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    },
    { passive: true }
  );

  hero.addEventListener('pointerleave', () => {
    pointer.active = false;
  });

  if (reducedMotion) {
    drawFrame();
    return;
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        isHeroVisible = entries[0].isIntersecting;
        if (isHeroVisible && !rafId) {
          rafId = window.requestAnimationFrame(loop);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(hero);
  }

  rafId = window.requestAnimationFrame(loop);
}

/* ==========================================================================
   Custom Desktop Cursor (Auto-disabled on touch & reduced motion)
   ========================================================================== */
function initCustomCursor(isFinePointer, reducedMotion) {
  if (!isFinePointer || reducedMotion) return;

  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  const label = document.getElementById('cursor-label');
  if (!dot || !ring) return;

  document.body.classList.add('has-custom-cursor');

  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;
  let visible = false;

  window.addEventListener(
    'mousemove',
    (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

      if (!visible) {
        visible = true;
        document.body.classList.add('cursor-visible');
      }
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    visible = false;
    document.body.classList.remove('cursor-visible');
  });

  document.addEventListener('mouseover', (e) => {
    const card = e.target.closest('[data-cursor]');
    const interactive = e.target.closest('a, button, input, textarea, [role="tab"]');

    if (card) {
      document.body.classList.add('cursor-card');
      document.body.classList.remove('cursor-hover');
      if (label) label.textContent = card.getAttribute('data-cursor') || 'VIEW';
    } else if (interactive) {
      document.body.classList.add('cursor-hover');
      document.body.classList.remove('cursor-card');
    } else {
      document.body.classList.remove('cursor-hover', 'cursor-card');
    }
  });

  const renderRing = () => {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;
    window.requestAnimationFrame(renderRing);
  };

  window.requestAnimationFrame(renderRing);
}

/* ==========================================================================
   Magnetic Buttons
   ========================================================================== */
function initMagneticButtons(isFinePointer, reducedMotion) {
  if (!isFinePointer || reducedMotion) return;

  document.querySelectorAll('.magnetic').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      btn.style.transform = `translate3d(${(dx * 0.18).toFixed(1)}px, ${(dy * 0.22).toFixed(1)}px, 0)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate3d(0, 0, 0)';
    });
  });
}

/* ==========================================================================
   Spotlight Glow + 3D Perspective Tilt Cards
   ========================================================================== */
function initSpotlightCards(isFinePointer, reducedMotion) {
  if (!isFinePointer) return;

  document.addEventListener(
    'mousemove',
    (e) => {
      const card = e.target.closest('.spotlight-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mx', `${x.toFixed(1)}px`);
      card.style.setProperty('--my', `${y.toFixed(1)}px`);
      card.style.setProperty('--spotlight-opacity', '1');

      if (!reducedMotion && card.hasAttribute('data-tilt')) {
        const px = x / rect.width - 0.5;
        const py = y / rect.height - 0.5;
        const rotateX = (-py * 5.5).toFixed(2);
        const rotateY = (px * 5.5).toFixed(2);
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
      }
    },
    { passive: true }
  );

  // Reset spotlight and tilt smoothly on pointer leave
  document.addEventListener(
    'mouseout',
    (e) => {
      const card = e.target.closest('.spotlight-card');
      if (!card || card.contains(e.relatedTarget)) return;
      card.style.setProperty('--spotlight-opacity', '0');
      if (card.hasAttribute('data-tilt')) {
        card.style.transform = '';
      }
    },
    { passive: true }
  );
}

/* ==========================================================================
   Filterable Projects Grid + Sliding Indicator + Case-Study Modal
   ========================================================================== */
function renderProjectsModule() {
  const filterBar = document.getElementById('filter-bar');
  const indicator = document.getElementById('filter-indicator');
  const grid = document.getElementById('projects-grid');
  const countEl = document.getElementById('project-count');
  if (!filterBar || !grid) return;

  const categories = ['All', ...new Set(SITE_CONFIG.projects.map((p) => p.category))];
  let activeCategory = 'All';

  const buttonsHtml = categories
    .map(
      (cat, idx) => `
        <button
          type="button"
          class="filter-btn ${idx === 0 ? 'is-active' : ''}"
          role="tab"
          aria-selected="${idx === 0 ? 'true' : 'false'}"
          data-filter="${escapeHtml(cat)}"
        >${escapeHtml(cat)}</button>`
    )
    .join('');

  filterBar.insertAdjacentHTML('beforeend', buttonsHtml);

  const moveIndicator = () => {
    const activeBtn = filterBar.querySelector('.filter-btn.is-active');
    if (!activeBtn || !indicator) return;
    const barRect = filterBar.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    indicator.style.width = `${btnRect.width}px`;
    indicator.style.transform = `translateX(${btnRect.left - barRect.left}px)`;
    indicator.style.opacity = '1';
  };

  const renderGrid = (category) => {
    const list =
      category === 'All'
        ? SITE_CONFIG.projects
        : SITE_CONFIG.projects.filter((p) => p.category === category);

    if (countEl) {
      const padded = String(list.length).padStart(2, '0');
      countEl.textContent = `${padded} ${list.length === 1 ? 'PROJECT' : 'PROJECTS'}`;
    }

    grid.innerHTML = list
      .map(
        (p, idx) => `
          <article
            class="project-card spotlight-card"
            tabindex="0"
            role="button"
            aria-label="Open case study for ${escapeHtml(p.title)}"
            data-project-id="${escapeHtml(p.id)}"
            data-cursor="VIEW"
            data-tilt
            style="animation-delay: ${idx * 0.05}s"
          >
            <div class="spotlight-card__glow" aria-hidden="true"></div>
            <div class="project-card__media">
              ${createProjectMockup(p.mockup, idx)}
              <span class="project-card__year mono">${escapeHtml(p.year)}</span>
            </div>
            <div class="project-card__body">
              <div class="project-card__top">
                <span class="project-card__cat mono">${escapeHtml(p.category)}</span>
                <span class="project-card__arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M7 17 17 7M7 7h10v10"></path>
                  </svg>
                </span>
              </div>
              <h3 class="project-card__title">${escapeHtml(p.title)}</h3>
              <p class="project-card__desc">${escapeHtml(p.description)}</p>
              <div class="project-card__tags">
                ${p.tags.map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join('')}
              </div>
            </div>
          </article>`
      )
      .join('');
  };

  renderGrid(activeCategory);
  window.requestAnimationFrame(moveIndicator);
  window.addEventListener('resize', moveIndicator, { passive: true });
  // Re-measure after webfonts load so indicator aligns perfectly
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(moveIndicator);
  }

  filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    const nextCat = btn.getAttribute('data-filter');
    if (nextCat === activeCategory) return;

    activeCategory = nextCat;
    filterBar.querySelectorAll('.filter-btn').forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle('is-active', isActive);
      b.setAttribute('aria-selected', String(isActive));
    });

    moveIndicator();

    const existing = grid.querySelectorAll('.project-card');
    existing.forEach((card) => card.classList.add('is-filtering-out'));
    window.setTimeout(() => renderGrid(activeCategory), 180);
  });

  // Case-Study Modal Wiring
  const modal = document.getElementById('project-modal');
  const dialog = modal ? modal.querySelector('.modal__dialog') : null;
  let lastTrigger = null;

  const openModal = (projectId) => {
    if (!modal || !dialog) return;
    const project = SITE_CONFIG.projects.find((p) => p.id === projectId);
    if (!project) return;

    lastTrigger = document.activeElement;

    document.getElementById('modal-media').innerHTML = createProjectMockup(project.mockup, 'modal');
    document.getElementById('modal-category').textContent = project.category.toUpperCase();
    document.getElementById('modal-year').textContent = project.year;
    document.getElementById('modal-title').textContent = project.title;
    document.getElementById('modal-summary').textContent = project.description;
    document.getElementById('modal-challenge').textContent = project.challenge;
    document.getElementById('modal-solution').textContent = project.solution;
    document.getElementById('modal-outcome').textContent = project.outcome;

    document.getElementById('modal-facts').innerHTML = `
      <div><span class="modal__fact-label mono">Role</span><span class="modal__fact-value">${escapeHtml(project.role)}</span></div>
      <div><span class="modal__fact-label mono">Timeline</span><span class="modal__fact-value">${escapeHtml(project.timeline)}</span></div>
      <div><span class="modal__fact-label mono">Key Result</span><span class="modal__fact-value">${escapeHtml(project.metric)}</span></div>
    `;

    document.getElementById('modal-tags').innerHTML = project.tags
      .map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`)
      .join('');

    document.getElementById('modal-live').setAttribute('href', project.liveUrl);
    document.getElementById('modal-github').setAttribute('href', project.githubUrl);

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    dialog.scrollTop = 0;

    window.setTimeout(() => {
      const closeBtn = modal.querySelector('.modal__close');
      if (closeBtn) closeBtn.focus();
    }, 60);
  };

  const closeModal = () => {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  };

  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.project-card');
    if (card) openModal(card.getAttribute('data-project-id'));
  });

  grid.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.project-card');
    if (card) {
      e.preventDefault();
      openModal(card.getAttribute('data-project-id'));
    }
  });

  if (modal) {
    modal.querySelectorAll('[data-modal-close]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('is-open')) return;

      if (e.key === 'Escape') {
        closeModal();
        return;
      }

      // Simple focus trap inside open modal
      if (e.key === 'Tab' && dialog) {
        const focusable = dialog.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }
}

/* ==========================================================================
   Copy-to-Clipboard Email & Toast Notification
   ========================================================================== */
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  const msgEl = document.getElementById('toast-message');
  if (!toast || !msgEl) return;

  msgEl.textContent = message;
  toast.classList.add('is-open');

  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove('is-open');
  }, 2800);
}

function initCopyEmail() {
  document.querySelectorAll('[data-copy-email]').forEach((trigger) => {
    trigger.addEventListener('click', async () => {
      const email = SITE_CONFIG.email;
      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch {
          copied = false;
        }
      }

      // Fallback for file:// or older browsers
      if (!copied) {
        const temp = document.createElement('textarea');
        temp.value = email;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        try {
          copied = document.execCommand('copy');
        } catch {
          copied = false;
        }
        document.body.removeChild(temp);
      }

      showToast(copied ? `Copied ${email}` : `Email: ${email}`);
    });
  });
}

/* ==========================================================================
   Static Contact Form Validation + Simulated Submission
   To connect Formspree: set SITE_CONFIG.contactEndpoint = 'https://formspree.io/f/XXXX'
   To connect EmailJS: replace the simulated block below with emailjs.send(...)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  const submitBtn = document.getElementById('contact-submit');
  if (!form || !feedback || !submitBtn) return;

  const validators = {
    name: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).'),
    email: (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.',
    subject: (v) => (v.trim().length >= 3 ? '' : 'Please add a short subject line.'),
    message: (v) =>
      v.trim().length >= 12 ? '' : 'Please share a bit more detail (at least 12 characters).',
  };

  const validateField = (name) => {
    const input = form.elements[name];
    const errorEl = document.getElementById(`error-${name}`);
    const fieldWrap = input ? input.closest('.field') : null;
    if (!input || !errorEl || !fieldWrap) return true;

    const msg = validators[name](input.value);
    errorEl.textContent = msg;
    fieldWrap.classList.toggle('has-error', Boolean(msg));
    return !msg;
  };

  Object.keys(validators).forEach((name) => {
    const input = form.elements[name];
    if (!input) return;
    input.addEventListener('blur', () => validateField(name));
    input.addEventListener('input', () => {
      if (input.closest('.field').classList.contains('has-error')) {
        validateField(name);
      }
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    feedback.hidden = true;

    const results = Object.keys(validators).map(validateField);
    if (results.includes(false)) {
      const firstInvalid = form.querySelector('.field.has-error input, .field.has-error textarea');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const originalLabel = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Sending...</span>';

    const payload = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      subject: form.elements.subject.value.trim(),
      message: form.elements.message.value.trim(),
    };

    try {
      if (SITE_CONFIG.contactEndpoint) {
        // Real submission when Formspree endpoint is configured
        const res = await fetch(SITE_CONFIG.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error('Request failed');
        feedback.innerHTML =
          '<strong>Message sent!</strong> Thanks for reaching out — I will get back to you soon.';
      } else {
        // Simulated success for static preview
        await new Promise((resolve) => window.setTimeout(resolve, 650));
        feedback.innerHTML = `<strong>Demo message captured!</strong> Validation passed for <em>${escapeHtml(payload.name)}</em>. To receive real emails, add your Formspree URL to <code>SITE_CONFIG.contactEndpoint</code> in <code>js/main.js</code> (or wire up EmailJS).`;
      }

      feedback.hidden = false;
      form.reset();
      showToast('Message sent successfully!');
    } catch {
      feedback.innerHTML =
        '<strong>Could not send right now.</strong> Please try again or copy my email address directly.';
      feedback.hidden = false;
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalLabel;
    }
  });
}
