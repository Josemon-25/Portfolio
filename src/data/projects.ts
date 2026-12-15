import bankingErDiagram from '../assets/banking-er-diagram.png';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  status: string;
  statusTone: 'wip' | 'built' | 'academic' | 'experiment';
  featured: boolean;
  shortDescription: string;
  overview: string;
  motivation: string;
  features: string[];
  technologies: string[];
  githubUrl?: string;
  githubNote: string;
  image?: {
    src: string;
    alt: string;
    caption: string;
  };
  architectureSummary: {
    label: string;
    detail: string;
  }[];
  honestNote?: string;
}

export interface GitHubRepoCard {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  updated_at: string;
  topics?: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tradelens-ai',
    number: '01',
    title: 'TradeLens AI',
    subtitle: 'NSE Stock Analysis & Trade Setup Concept',
    category: 'AI-Powered Stock Analysis & Quantitative Finance',
    status: 'Work in Progress',
    statusTone: 'wip',
    featured: true,
    shortDescription:
      'An ongoing personal project focused on building an intelligent NSE stock analysis and structured trade setup platform with risk-reward awareness and paper trading workflows.',
    overview:
      'TradeLens AI is a personal software and quantitative analysis project exploring how structured market data, trend evaluation, and disciplined risk management can be combined into a unified NSE stock analysis platform.',
    motivation:
      'Retail learners often look at isolated price charts without systematic market-condition context, defined stop-loss boundaries, or structured risk-reward tracking. TradeLens AI aims to organize these analytical steps into an interpretable workflow.',
    features: [
      'NSE stock analysis and market trend identification',
      'Structured entry-zone generation with stop-loss suggestions',
      'Target and exit guidance grounded in risk-reward analysis',
      'Market-condition awareness across changing volatility regimes',
      'Paper trading workflow for risk-free strategy evaluation',
      'Portfolio monitoring and active trade exit tracking',
    ],
    technologies: [
      'Python',
      'Data Analysis',
      'Quantitative Methods',
      'Financial Market Data',
      'Algorithm Development',
    ],
    githubNote: 'Active local development — no public GitHub repository published yet.',
    architectureSummary: [
      { label: 'Focus Market', detail: 'NSE Equities & Market Context' },
      { label: 'Core Loop', detail: 'Trend → Setup → Risk-Reward → Paper Monitor' },
      { label: 'Stage', detail: 'Active Research & Iterative Build' },
    ],
    honestNote:
      'TradeLens AI is an experimental work in progress built for educational analysis and paper trading exploration. It makes no claims of live trading profitability, guaranteed accuracy, or predictive returns.',
  },
  {
    id: 'edupilot-ai',
    number: '02',
    title: 'EduPilot AI',
    subtitle: 'Adaptive Learning & Grounded AI Study Platform',
    category: 'AI-Powered Education Platform',
    status: 'Implemented Full-Stack App',
    statusTone: 'built',
    featured: true,
    shortDescription:
      'A full-stack personalized learning platform featuring PDF lecture ingestion, deterministic quiz scoring, weak-topic decay ranking, grounded AI tutoring, and progress telemetry.',
    overview:
      'EduPilot AI transforms static lecture PDFs and study notes into a closed-loop adaptive learning workflow: extracting sections, generating diagnostic quizzes, ranking weak concepts, scheduling daily revision within available hours, and measuring pre- vs. post-revision deltas.',
    motivation:
      'Students often reread slides passively without knowing which concepts are decaying or how much improvement revision actually produced. EduPilot AI combines structured assessment with citation-grounded explanations.',
    features: [
      'Multipart PDF upload (<10MB validation), text extraction via pdf-parse, and section chunking',
      'Deterministic server-side quiz scoring with instant answer validation',
      'Adaptive weak-topic ranking using accuracy, recency decay, and exam proximity',
      'Grounded AI Tutor citing uploaded lecture sections and misconception coaching',
      'Time-constrained daily study planner balancing tasks within declared study hours',
      'Progress analytics with pre- vs. post-revision score delta tracking and Recharts visuals',
      'Modular AI provider layer (Gemini, OpenAI, Anthropic) plus offline Demo Mode & 7 unit tests',
    ],
    technologies: [
      'React 18',
      'Vite',
      'Tailwind CSS',
      'Recharts',
      'Node.js',
      'Express.js',
      'Multer & pdf-parse',
      'AI Integration',
    ],
    githubUrl: 'https://github.com/Josemon-25/EduPilot-AI',
    githubNote: 'Verified public repository on GitHub (Josemon-25/EduPilot-AI).',
    architectureSummary: [
      { label: 'Frontend', detail: 'React 18 + Vite + Tailwind + Recharts' },
      { label: 'Backend', detail: 'Express REST API + Atomic JSON Store' },
      { label: 'Verification', detail: '7/7 Backend Unit Tests Implemented' },
    ],
  },
  {
    id: 'campuskart',
    number: '03',
    title: 'CampusKart',
    subtitle: 'Peer-to-Peer Student Marketplace (VJCET)',
    category: 'Full-Stack Web Application',
    status: 'Academic Project (VJCET IT)',
    statusTone: 'academic',
    featured: false,
    shortDescription:
      'A centralized student marketplace built for the VJCET campus community to list, search, filter, and exchange academic textbooks, electronics, and drawing kits.',
    overview:
      'Developed under the Department of Information Technology (PBITT504 – Web Application Development) at VJCET, CampusKart replaces fragmented WhatsApp/Telegram sale posts with a structured, searchable campus marketplace.',
    motivation:
      'Valuable student listings in campus chat groups get buried within minutes and lack status tracking, category filters, or seller accountability. CampusKart establishes a dedicated, moderated platform for sustainable peer reuse.',
    features: [
      'JWT stateless authentication with bcryptjs password hashing and role-based access (Student & Admin)',
      'Full product listing lifecycle: create, edit, mark as sold, relist, and delete items',
      'Keyword search and multi-criteria filtering across Books, Electronics, Stationery, and Drawing Kits',
      'Attribute-based item recommendations matching category, condition, and price proximity',
      'Cloudinary cloud media pipeline for product photos and profile avatars',
      'Buyer–seller inquiry/request tracking and dedicated administrative moderation dashboard',
    ],
    technologies: [
      'React 18',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Mongoose',
      'Cloudinary & JWT',
    ],
    githubNote: 'Documented in VJCET IT project report — source repository not published on public GitHub.',
    architectureSummary: [
      { label: 'Stack', detail: 'MERN (MongoDB, Express, React, Node)' },
      { label: 'Security', detail: 'JWT Bearer Tokens + bcryptjs' },
      { label: 'Media', detail: 'Cloudinary Cloud Storage' },
    ],
  },
  {
    id: 'banking-system',
    number: '04',
    title: 'Banking System',
    subtitle: 'Relational Database Schema & Flask Web Portal',
    category: 'Programming & Database Development',
    status: 'Implemented Prototype',
    statusTone: 'built',
    featured: false,
    shortDescription:
      'A MySQL-backed banking database design paired with a Python Flask web portal supporting customer signup, balance dashboards, transaction history, and admin oversight.',
    overview:
      'Combines a normalized relational database schema (BankingSystemDB) with a Python Flask web interface connected via mysql-connector-python. The schema models branches, customers, employees, accounts, transactions, audit logs, loans, and service requests.',
    motivation:
      'Built to gain hands-on experience designing normalized SQL entity-relationship models and connecting relational tables to server-rendered web portals for customer and administrator workflows.',
    features: [
      'Normalized MySQL schema covering Branch, Customer, Employee, Account, Transactions, Login, TransactionLog, Loan, and ServiceRequest',
      'Unified Flask login flow routing between Customer Dashboard and Admin Panel',
      'Customer registration endpoint creating linked customer records and session state',
      'Customer dashboard displaying account type, current balance, and 10 most recent transactions',
      'Admin panel querying branches, employees, customers, accounts, and recent transaction records',
    ],
    technologies: ['Python', 'Flask', 'MySQL', 'SQL Schema Design', 'HTML & CSS'],
    githubNote: 'Local database & Flask workspace project — not published on public GitHub.',
    image: {
      src: bankingErDiagram,
      alt: 'MySQL Workbench Entity-Relationship Diagram for BankingSystemDB',
      caption: 'Verified Entity-Relationship Diagram (er.png) from the BankingSystemDB workspace',
    },
    architectureSummary: [
      { label: 'Backend', detail: 'Python Flask + mysql-connector-python' },
      { label: 'Database', detail: 'MySQL (9-table normalized schema)' },
      { label: 'Views', detail: 'Auth Portal, User Dashboard, Admin Panel' },
    ],
  },
  {
    id: 'game-development',
    number: '05',
    title: 'Game Development Projects',
    subtitle: 'Chroma Jump (HTML5 Canvas) & Game Over Workshop',
    category: 'Game Development & Experimentation',
    status: 'Playable Build & Workshop',
    statusTone: 'experiment',
    featured: false,
    shortDescription:
      'Includes Chroma Jump — a 30-level HTML5 Canvas arcade game built in modular JavaScript — alongside technical experimentation from the Game Over workshop.',
    overview:
      'Chroma Jump (Color Rush — Workshop Edition) is a browser-based 16:9 arcade game engineered from scratch with HTML5 Canvas and Vanilla JavaScript, paired with binary/game-mechanics exploration from the Game Over workshop.',
    motivation:
      'Game development provides immediate feedback on physics math, state machines, collision math, and frame-rate-independent rendering loops.',
    features: [
      'Delta-time calibrated gravity, jump impulse, and smooth vertical camera tracking on a high-DPI 1280×720 Canvas',
      'Four animated obstacle types: Rotating Circles, Rotating Squares, Horizontal Bars, and Vertical Bars',
      'Color-matching collision detection, color-changer orbs, collectible stars, and particle bursts',
      '30 progressively scaled levels (Tutorial through Expert) with localStorage progress & high-score persistence',
      'Custom Web Audio API synthesizer generating background music and sound effects without external audio files',
      'Game Over Workshop exploration inspecting Unity game assemblies and memory mechanics',
    ],
    technologies: ['HTML5 Canvas', 'JavaScript (ES6)', 'CSS3', 'Web Audio API', 'Game Physics'],
    githubNote: 'Local workshop & game project — not published on public GitHub.',
    architectureSummary: [
      { label: 'Engine', detail: 'Custom Vanilla JS Loop & State Machine' },
      { label: 'Audio', detail: 'Web Audio API Procedural Synth' },
      { label: 'Progression', detail: '30 Levels + LocalStorage Persistence' },
    ],
  },
];

// Fallback repository metadata verified via GitHub API for Josemon-25
export const VERIFIED_GITHUB_REPOS: GitHubRepoCard[] = [
  {
    name: 'EduPilot-AI',
    html_url: 'https://github.com/Josemon-25/EduPilot-AI',
    description:
      'AI-powered educational platform that helps students learn smarter through AI tutoring, PDF-based study materials, practice quizzes, personalized study planning, and learning progress analytics.',
    language: 'JavaScript',
    updated_at: '2026-10-27T09:41:29Z',
    topics: ['react', 'nodejs', 'express', 'education', 'ai'],
  },
  {
    name: 'python-todo-docker',
    html_url: 'https://github.com/Josemon-25/python-todo-docker',
    description: null,
    language: 'Python',
    updated_at: '2026-06-23T15:31:37Z',
  },
  {
    name: 'smart-productivity-manager',
    html_url: 'https://github.com/Josemon-25/smart-productivity-manager',
    description: null,
    language: 'HTML',
    updated_at: '2025-04-08T02:59:46Z',
  },
];
