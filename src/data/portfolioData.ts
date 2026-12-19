export type WindowId =
  | 'welcome'
  | 'about'
  | 'projects'
  | 'stack'
  | 'terminal'
  | 'contact'
  | 'resume'
  | `project:${string}`;

export type DesktopIconId =
  | 'about'
  | 'projects'
  | 'stack'
  | 'terminal'
  | 'contact'
  | 'resume';

export interface ArchitectureNode {
  title: string;
  role: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  fileName: string;
  title: string;
  subtitle?: string;
  category: 'FULL-STACK' | 'AI / AUTOMATION' | 'WEB3';
  year: string;
  shortDesc: string;
  stack: string[];
  problemSolved: string;
  architecture: string;
  technicalFlex: string;
  architectureNodes: ArchitectureNode[];
  status: string;
  repoUrl: string;
  repoLabel: string;
  liveNote?: string;
}

export interface StackCategory {
  id: string;
  label: string;
  code: string;
  items: { name: string; role: string }[];
}

export interface DesktopIconConfig {
  id: DesktopIconId;
  windowId: WindowId;
  label: string;
  kind: 'file' | 'folder' | 'sys' | 'terminal' | 'mail' | 'pdf';
}

export const OWNER = {
  name: 'Mayank Biswas',
  osName: 'MAYANK_OS v2.6',
  roleTarget: 'SWE / Full-Stack Engineering',
  education: 'B.Tech CSE, Jagannath University',
  gradYear: '2027',
  cgpa: '8.2 CGPA',
  focusAreas: ['Full-Stack Engineering', 'AI / LLM Automation', 'DSA (Java)'],
  statusBadge: 'OPEN TO SWE / FULL-STACK ROLES',
  email: 'mayanktest46@gmail.com',
  githubUrl: 'https://github.com/Mayank466',
  githubDisplay: 'github.com/Mayank466',
  linkedinUrl: 'https://www.linkedin.com/in/mayank-biswas-7741b8293/',
  linkedinDisplay: 'linkedin.com/in/mayank-biswas',
  location: 'India (IST / UTC+5:30)',
  tagline:
    'Building pragmatic full-stack systems, webhook-driven AI automation pipelines, and fast interactive web interfaces.',
  bioParagraphs: [
    'I am Mayank Biswas, a Computer Science & Engineering undergraduate at Jagannath University (Class of 2027, 8.2 CGPA). I focus on designing clean, reliable software across the stack—from responsive React/TypeScript interfaces to containerized backend workflows.',
    'Recently, my engineering work has gravitated toward AI/LLM automation pipelines (combining webhooks, Redis, Postgres, and Gemini LLM), interactive algorithm tooling, and applied smart-contract verification systems.',
    'I sharpen my core problem-solving fundamentals through Data Structures & Algorithms in Java, favoring readable abstractions and predictable system behavior over unnecessary complexity.',
  ],
};

export const DESKTOP_ICONS: DesktopIconConfig[] = [
  { id: 'about', windowId: 'about', label: 'ABOUT.TXT', kind: 'file' },
  { id: 'projects', windowId: 'projects', label: 'PROJECTS/', kind: 'folder' },
  { id: 'stack', windowId: 'stack', label: 'STACK.SYS', kind: 'sys' },
  { id: 'terminal', windowId: 'terminal', label: 'TERMINAL.SH', kind: 'terminal' },
  { id: 'contact', windowId: 'contact', label: 'CONTACT.MAIL', kind: 'mail' },
  { id: 'resume', windowId: 'resume', label: 'RESUME.PDF', kind: 'pdf' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'devsummit-2026',
    slug: 'devsummit-2026',
    fileName: 'DEVSUMMIT26.APP',
    title: 'DevSummit2026 — Hackathon Website',
    subtitle: '"HACK UPSIDE DOWN" — 24-Hour Hackathon Landing & Event Site',
    category: 'FULL-STACK',
    year: '2026',
    shortDesc:
      'Designed and built the promotional web experience for DevSummit2026, a 24-hour hackathon themed around "HACK UPSIDE DOWN".',
    stack: ['React', 'Vite', 'Tailwind CSS', 'TypeScript', 'Event Branding'],
    problemSolved:
      'Participants needed a fast, high-contrast mobile-first site to absorb tracks, schedules, rules, and team details before registering for a 24-hour hackathon.',
    architecture:
      'Crafted retro-80s typography, high-contrast Signal Vermilion visual hierarchy, modular event schedule/rules sections, and responsive mobile-first layouts engineered for fast registration flow.',
    technicalFlex:
      'Zero-clutter event storytelling balancing bold "Upside Down" retro-80s branding with crisp readability and frictionless CTA conversion across desktop and mobile.',
    architectureNodes: [
      {
        title: 'Landing Hero ("HACK UPSIDE DOWN")',
        role: 'ENTRY / BRANDING',
        detail:
          'High-contrast Signal Vermilion retro-80s hero framing the 24-hour theme, countdown cue, and instant registration anchor.',
      },
      {
        title: 'Event Timeline & Tracks',
        role: 'SCHEDULE MODULE',
        detail:
          'Responsive vertical/grid schedule breaking down hacking milestones, mentor checkpoints, and judging tracks.',
      },
      {
        title: 'Rules & Team Info',
        role: 'CONTENT LAYER',
        detail:
          'Structured eligibility rules, judging criteria, FAQs, and organizer contacts scannable on mobile screens.',
      },
      {
        title: 'Registration / CTA Flow',
        role: 'CONVERSION',
        detail:
          'Frictionless primary call-to-action routing teams directly into signup with zero modal clutter or dead ends.',
      },
    ],
    status: 'FEATURED',
    repoUrl: 'https://github.com/Mayank466',
    repoLabel: 'GitHub Profile',
    liveNote: '24-Hour Hackathon Landing & Event Site',
  },
  {
    id: 'dsvisualizer',
    slug: 'dsvisualizer',
    fileName: 'DSVISUALIZER.APP',
    title: 'DSVisualizer',
    category: 'FULL-STACK',
    year: '2025',
    shortDesc:
      'Interactive data structure and algorithm visualizer built as a high-speed single-page application.',
    stack: ['Vite', 'React', 'TypeScript', 'GitHub Pages'],
    problemSolved:
      'Static textbook diagrams make step-by-step algorithm execution and state transitions difficult to intuit when studying core CS concepts.',
    architecture:
      'Client-side React + TypeScript SPA bundled with Vite and deployed statically via GitHub Pages for instant load times and zero backend latency.',
    technicalFlex:
      'Deterministic step playback state machine rendering data structure mutations cleanly without frame jank or tangled component state.',
    architectureNodes: [
      {
        title: 'React + TS State',
        role: 'CONTROL LAYER',
        detail:
          'Typed React state captures user inputs, selected algorithm, playback speed, and pause/reset actions deterministically.',
      },
      {
        title: 'Step Queue',
        role: 'EXECUTION ENGINE',
        detail:
          'Pre-computes discrete snapshots of comparisons, swaps, and pointer updates into an indexed playback queue.',
      },
      {
        title: 'Canvas/DOM Renderer',
        role: 'VISUAL OUTPUT',
        detail:
          'Reads the active queue frame to animate highlighted nodes, edges, and sorting bars smoothly at 60fps.',
      },
    ],
    status: 'DEPLOYED',
    repoUrl: 'https://github.com/Mayank466',
    repoLabel: 'GitHub Profile',
    liveNote: 'Hosted on GitHub Pages',
  },
  {
    id: 'n8n-incident-triage',
    slug: 'n8n-incident-triage',
    fileName: 'TRIAGE_PIPE.WF',
    title: 'n8n Incident Triage Pipeline',
    category: 'AI / AUTOMATION',
    year: '2026',
    shortDesc:
      'Local webhook-driven automated triage pipeline using API-key auth, LLM classification, JS code nodes, and Postgres ticket persistence.',
    stack: ['n8n', 'Docker', 'PostgreSQL', 'Redis', 'Gemini LLM', 'JS'],
    problemSolved:
      'Manual incident intake wastes engineering triage cycles on categorizing severity, parsing noisy payloads, and routing duplicate alerts into tracking tables.',
    architecture:
      'Containerized local stack via Docker orchestrating n8n webhook ingress with API-key authentication, Redis-backed coordination, Gemini LLM structured classification, custom JS transformation nodes, and PostgreSQL persistence.',
    technicalFlex:
      'End-to-end automated pipeline turning raw authenticated webhooks into normalized, LLM-triaged, SQL-persisted incident tickets with deterministic JS post-processing.',
    architectureNodes: [
      {
        title: 'Webhook (POST)',
        role: 'INGRESS',
        detail:
          'Receives incoming incident JSON payloads from monitoring hooks or external alerting tools inside Dockerized n8n.',
      },
      {
        title: 'X-API-Key Auth / If',
        role: 'GATEKEEPER',
        detail:
          'Validates the request X-API-Key header via conditional branching, dropping unauthorized payloads immediately.',
      },
      {
        title: 'JS Code Node',
        role: 'NORMALIZER',
        detail:
          'Sanitizes raw payload fields, extracts metadata, and prepares compact deterministic prompts for classification.',
      },
      {
        title: 'Gemini LLM Chain',
        role: 'AI CLASSIFIER',
        detail:
          'Scores incident severity, assigns category/team routing, and outputs a concise structured triage summary.',
      },
      {
        title: 'PostgreSQL (incident_tickets)',
        role: 'PERSISTENCE',
        detail:
          'Writes validated ticket rows into PostgreSQL with Redis available for coordination and repeat-alert buffering.',
      },
    ],
    status: 'LOCAL STACK',
    repoUrl: 'https://github.com/Mayank466',
    repoLabel: 'GitHub Profile',
    liveNote: 'Docker + n8n orchestrated locally',
  },
  {
    id: 'genai-telegram-bot',
    slug: 'genai-telegram-bot',
    fileName: 'GENAI_BOT.PY',
    title: 'GenAI Telegram Bot',
    category: 'AI / AUTOMATION',
    year: '2025',
    shortDesc:
      'Deployed Python generative AI bot running live webhook processing on Render.',
    stack: ['Python', 'Webhooks', 'Render', 'Generative AI'],
    problemSolved:
      'Provides immediate conversational access to generative AI workflows directly inside Telegram without requiring users to install custom clients.',
    architecture:
      'Event-driven Python backend exposing HTTPS webhook endpoints deployed continuously on Render to receive Telegram updates and return generated responses.',
    technicalFlex:
      'Lightweight webhook architecture avoiding polling overhead, keeping hosting footprint minimal while handling live cloud requests cleanly.',
    architectureNodes: [
      {
        title: 'Telegram API',
        role: 'CLIENT EVENTS',
        detail:
          'Dispatches user messages and command updates as HTTPS JSON events instead of requiring long polling.',
      },
      {
        title: 'Render Webhook',
        role: 'CLOUD ENDPOINT',
        detail:
          'Public HTTPS endpoint hosted on Render receives incoming Telegram updates with low idle overhead.',
      },
      {
        title: 'Python Handler',
        role: 'ORCHESTRATOR',
        detail:
          'Parses chat context, routes commands, and calls the generative AI backend with error-safe async handling.',
      },
      {
        title: 'GenAI Response',
        role: 'OUTPUT',
        detail:
          'Formats the generated reply and posts it straight back to the originating Telegram chat thread.',
      },
    ],
    status: 'LIVE / RENDER',
    repoUrl: 'https://github.com/Mayank466/GenAI-Telegram-Bot',
    repoLabel: 'View Source Repo',
    liveNote: 'Active webhook deployment on Render',
  },
  {
    id: 'blockchain-cert-portal',
    slug: 'blockchain-cert-portal',
    fileName: 'CERT_CHAIN.SOL',
    title: 'Blockchain Certificate Verification Portal',
    category: 'WEB3',
    year: '2025',
    shortDesc:
      'Academic credential verification portal combining smart-contract integrity with a lightweight web backend.',
    stack: ['Flask', 'Solidity', 'Web3.js', 'Ganache', 'SQLite'],
    problemSolved:
      'Traditional paper and PDF academic certificates are easy to forge and slow to verify across institutions or recruiters.',
    architecture:
      'Hybrid verification flow pairing a Flask + SQLite web backend with Solidity smart contracts deployed on Ganache, bridged from the client via Web3.js.',
    technicalFlex:
      'Splits fast metadata indexing (SQLite/Flask) from tamper-evident cryptographic hash verification on-chain (Solidity/Web3.js).',
    architectureNodes: [
      {
        title: 'Flask UI',
        role: 'WEB BACKEND',
        detail:
          'Serves credential upload, issuance, and lookup forms while coordinating document hash generation.',
      },
      {
        title: 'Solidity Smart Contract',
        role: 'IMMUTABLE LEDGER',
        detail:
          'Stores verified certificate hashes on-chain so tampering invalidates verification instantaneously.',
      },
      {
        title: 'Web3.js / Ganache',
        role: 'RPC BRIDGE',
        detail:
          'Connects browser verification actions to the local Ganache blockchain node via Web3.js contract calls.',
      },
      {
        title: 'SQLite Cache',
        role: 'METADATA INDEX',
        detail:
          'Persists fast searchable certificate metadata off-chain while keeping cryptographic proof on-chain.',
      },
    ],
    status: 'PROTOTYPE',
    repoUrl: 'https://github.com/Mayank466',
    repoLabel: 'GitHub Profile',
    liveNote: 'Local Ganache chain + Flask API',
  },
];

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: 'languages',
    label: 'LANGUAGES',
    code: 'SYS_01',
    items: [
      { name: 'Java', role: 'DSA & Core OOP' },
      { name: 'Python', role: 'Automation & AI Services' },
      { name: 'JS / ES6+', role: 'Runtime & Workflow Nodes' },
      { name: 'TypeScript', role: 'Type-Safe Applications' },
    ],
  },
  {
    id: 'frontend',
    label: 'FRONTEND',
    code: 'SYS_02',
    items: [
      { name: 'React', role: 'Component Architecture' },
      { name: 'Vite', role: 'Fast Build & Bundling' },
      { name: 'HTML / CSS', role: 'Semantic UI & Layout' },
      { name: 'Tailwind CSS', role: 'Utility Design Systems' },
    ],
  },
  {
    id: 'backend',
    label: 'BACKEND / INFRA',
    code: 'SYS_03',
    items: [
      { name: 'Node.js', role: 'Server Runtime' },
      { name: 'Flask', role: 'Lightweight Python APIs' },
      { name: 'PostgreSQL', role: 'Relational Persistence' },
      { name: 'SQLite', role: 'Embedded Storage' },
      { name: 'Redis', role: 'Caching & Queues' },
      { name: 'Docker', role: 'Containerization' },
      { name: 'n8n', role: 'Workflow Orchestration' },
      { name: 'Git / GitHub', role: 'Version Control & Pages' },
    ],
  },
];

export const QUICK_MENU_ITEMS: { label: string; windowId: WindowId }[] = [
  { label: 'About', windowId: 'about' },
  { label: 'Projects', windowId: 'projects' },
  { label: 'Terminal', windowId: 'terminal' },
  { label: 'Resume', windowId: 'resume' },
];
