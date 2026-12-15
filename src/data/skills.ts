export type SkillLevelLabel =
  | 'Project Experience'
  | 'Familiar With'
  | 'Learning'
  | 'Exploring';

export interface SkillItem {
  name: string;
  level: SkillLevelLabel;
  context: string;
  iconKey: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  items: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    label: 'Programming',
    shortLabel: 'Programming',
    description: 'Core languages used across coursework, algorithms, backend scripts, and interactive builds.',
    items: [
      {
        name: 'Python',
        level: 'Project Experience',
        context: 'Flask web portals, MySQL integration, data analysis exploration, and containerized utilities.',
        iconKey: 'python',
      },
      {
        name: 'JavaScript',
        level: 'Project Experience',
        context: 'React interfaces, Express REST APIs, and HTML5 Canvas game engines.',
        iconKey: 'javascript',
      },
      {
        name: 'C++',
        level: 'Familiar With',
        context: 'Academic programming foundations, problem solving, and core algorithmic concepts.',
        iconKey: 'cpp',
      },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend & Web Development',
    shortLabel: 'Frontend',
    description: 'Building responsive, accessible interfaces with modern component architectures.',
    items: [
      {
        name: 'HTML',
        level: 'Project Experience',
        context: 'Semantic document structure, accessible markup, and Canvas-hosted web apps.',
        iconKey: 'html',
      },
      {
        name: 'CSS',
        level: 'Project Experience',
        context: 'Custom layouts, dark UI systems, animations, and responsive media queries.',
        iconKey: 'css',
      },
      {
        name: 'JavaScript',
        level: 'Project Experience',
        context: 'Interactive DOM logic, state orchestration, async API clients, and ES6+ modules.',
        iconKey: 'javascript',
      },
      {
        name: 'React',
        level: 'Project Experience',
        context: 'Multi-page SPAs with hooks, Context API, Vite bundling, and reusable UI components.',
        iconKey: 'react',
      },
      {
        name: 'Responsive Web Design',
        level: 'Project Experience',
        context: 'Mobile-first layouts, adaptive navigation, and cross-viewport Tailwind styling.',
        iconKey: 'responsive',
      },
    ],
  },
  {
    id: 'backend',
    label: 'Backend Development',
    shortLabel: 'Backend',
    description: 'Designing structured APIs, server-side validation, authentication, and database persistence.',
    items: [
      {
        name: 'Node.js',
        level: 'Project Experience',
        context: 'Server runtime powering EduPilot AI and CampusKart backend services.',
        iconKey: 'nodejs',
      },
      {
        name: 'Express.js',
        level: 'Project Experience',
        context: 'RESTful routing, Multer uploads, JWT middleware, and modular controllers.',
        iconKey: 'express',
      },
      {
        name: 'API Development',
        level: 'Project Experience',
        context: 'CRUD endpoints, structured JSON responses, validation, and frontend-backend integration.',
        iconKey: 'api',
      },
    ],
  },
  {
    id: 'ai-data',
    label: 'AI & Data Science',
    shortLabel: 'AI & Data',
    description: 'Applying intelligent workflows, data analysis, and algorithmic thinking to real problems.',
    items: [
      {
        name: 'Artificial Intelligence',
        level: 'Project Experience',
        context: 'Integrating LLM grounding, adaptive quiz generation, and study planning workflows.',
        iconKey: 'ai',
      },
      {
        name: 'Machine Learning',
        level: 'Learning',
        context: 'Studying supervised modeling, classification workflows, and evaluation fundamentals.',
        iconKey: 'ml',
      },
      {
        name: 'Data Analysis',
        level: 'Exploring',
        context: 'Inspecting structured datasets, market indicators, and educational progress metrics.',
        iconKey: 'data',
      },
      {
        name: 'Algorithm Development',
        level: 'Exploring',
        context: 'Designing adaptive ranking heuristics and rule-based quantitative analysis logic.',
        iconKey: 'algorithm',
      },
    ],
  },
  {
    id: 'cloud-devops',
    label: 'Cloud & DevOps',
    shortLabel: 'Cloud & DevOps',
    description: 'Exploring cloud platforms, containerization, and automated infrastructure workflows.',
    items: [
      {
        name: 'Docker',
        level: 'Project Experience',
        context: 'Containerizing Python applications as demonstrated in python-todo-docker.',
        iconKey: 'docker',
      },
      {
        name: 'AWS',
        level: 'Exploring',
        context: 'Learning core cloud compute, storage, and deployment fundamentals.',
        iconKey: 'aws',
      },
      {
        name: 'Microsoft Azure',
        level: 'Exploring',
        context: 'Exploring cloud services and application hosting workflows.',
        iconKey: 'azure',
      },
      {
        name: 'Ansible',
        level: 'Learning',
        context: 'Understanding configuration management and repeatable automation playbooks.',
        iconKey: 'ansible',
      },
    ],
  },
  {
    id: 'interests',
    label: 'Additional Interests',
    shortLabel: 'Interests',
    description: 'Foundational computer science disciplines and interdisciplinary engineering areas I actively pursue.',
    items: [
      {
        name: 'Data Structures & Algorithms',
        level: 'Learning',
        context: 'Practicing core structures, complexity analysis, and problem-solving patterns.',
        iconKey: 'dsa',
      },
      {
        name: 'Software Engineering',
        level: 'Project Experience',
        context: 'System design, documentation, modular architecture, and automated testing.',
        iconKey: 'swe',
      },
      {
        name: 'Quantitative Finance',
        level: 'Exploring',
        context: 'Studying NSE market structure, risk-reward frameworks, and data-driven trade analysis.',
        iconKey: 'quant',
      },
      {
        name: 'Full-Stack Development',
        level: 'Project Experience',
        context: 'Connecting responsive React frontends with Node/Express and database backends.',
        iconKey: 'fullstack',
      },
      {
        name: 'Intelligent Applications',
        level: 'Project Experience',
        context: 'Combining clean UX with adaptive logic and AI-assisted workflows.',
        iconKey: 'intelligent',
      },
    ],
  },
];
