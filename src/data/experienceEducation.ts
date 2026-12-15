export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  duration: string;
  mode: string;
  description: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  achievements: string[];
}

export interface InterestItem {
  id: string;
  title: string;
  description: string;
  iconName: 'film' | 'book' | 'compass' | 'cpu' | 'code' | 'sparkles';
}

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'ipsr-internship',
    role: 'Online Technical Intern',
    organization: 'IPSR Technologies',
    duration: 'Two-Week Online Internship',
    mode: 'Remote / Online',
    description:
      'Completed a focused two-week online internship at IPSR Technologies, gaining early exposure to industry workflows and practical technical concepts.',
    highlights: [
      'Structured technical learning sessions led by industry mentors',
      'Exposure to professional software development practices and engineering discipline',
      'Practical knowledge gained through guided technical exercises and course completion',
    ],
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'vjcet-btech',
    degree: 'Bachelor of Technology — Information Technology',
    institution: 'Viswajyothi College of Engineering & Technology (VJCET)',
    location: 'Vazhakulam, Kerala',
    period: '2024 – 2028',
    status: 'Second-year undergraduate (as of December 2026)',
    achievements: [
      'Core coursework in programming, database systems, web application development, and software engineering',
      'Active builder of full-stack academic and personal projects including EduPilot AI and CampusKart',
      'Participant in campus technical communities including µLearn VJCET and UNAI hackathon initiatives',
    ],
  },
  {
    id: 'sshss-plus-two',
    degree: 'Higher Secondary Education — Computer Science',
    institution: 'SSHSS Vazhithala',
    location: 'Kerala, India',
    period: 'Completed 2024',
    status: 'Graduated with Distinction',
    achievements: [
      '95% overall score in Higher Secondary Board Examinations',
      '199 / 200 marks in Computer Science',
      'Built strong foundations in programming logic, problem solving, and computer fundamentals',
    ],
  },
];

export const BEYOND_CODING_INTERESTS: InterestItem[] = [
  {
    id: 'movies',
    title: 'Watching Movies',
    description: 'Appreciating storytelling, cinematography, pacing, and creative direction across genres.',
    iconName: 'film',
  },
  {
    id: 'reading',
    title: 'Reading',
    description: 'Exploring ideas, technical articles, and perspectives that broaden how I think and build.',
    iconName: 'book',
  },
  {
    id: 'travel',
    title: 'Travelling & Exploring Places',
    description: 'Stepping outside routine environments, discovering new landscapes, and observing different cultures.',
    iconName: 'compass',
  },
  {
    id: 'tech-innovation',
    title: 'Technology & Innovation',
    description: 'Following emerging software paradigms, AI capabilities, and how tools reshape daily workflows.',
    iconName: 'cpu',
  },
  {
    id: 'programming',
    title: 'Programming',
    description: 'Enjoying the craft of turning abstract logic into clean, working, and responsive software.',
    iconName: 'code',
  },
  {
    id: 'learning',
    title: 'Learning New Technologies',
    description: 'Experimenting continuously with unfamiliar frameworks, architectures, and engineering practices.',
    iconName: 'sparkles',
  },
];
