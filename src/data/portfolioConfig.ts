export interface SocialConfig {
  githubUsername: string;
  githubUrl: string;
  linkedinUrl: string;
  contactEmail: string;
  cvUrl: string; // Leave empty string until an actual CV PDF is placed in /public
}

export const PORTFOLIO_CONFIG = {
  identity: {
    name: 'Josemon James',
    monogram: 'JJ',
    designation: 'Software Engineer Aspirant',
    location: 'Kerala, India',
    statusBadge: 'Currently Learning & Building',
    headline: 'Building ideas into meaningful digital experiences.',
    careerObjective:
      'Become a skilled software engineer by continuously learning, developing practical applications, solving problems, and exploring emerging technologies.',
    shortIntro:
      'Information Technology undergraduate passionate about software engineering, artificial intelligence, full-stack development, and turning practical ideas into working software.',
    aboutParagraphs: [
      'I am an Information Technology undergraduate passionate about software development, programming, artificial intelligence, and building meaningful digital solutions.',
      'I enjoy exploring technologies, experimenting with new ideas, developing practical projects, and continuously improving my technical knowledge.',
      'My interests span software engineering, artificial intelligence, machine learning, full-stack development, and intelligent applications.',
      'I believe in learning by building, improving through experimentation, and turning ideas into useful digital experiences.',
    ],
    academicHighlights: [
      { label: 'Plus Two Overall', value: '95%', detail: 'Higher Secondary (Computer Science)' },
      { label: 'Computer Science Score', value: '199 / 200', detail: 'SSHSS Vazhithala, 2024' },
      { label: 'Undergraduate Degree', value: 'B.Tech IT', detail: 'VJCET, 2024–2028' },
    ],
    languages: ['English', 'Hindi', 'Malayalam'],
  },
  social: {
    githubUsername: 'Josemon-25',
    githubUrl: 'https://github.com/Josemon-25',
    linkedinUrl: 'https://www.linkedin.com/in/josemon-james-00a349333/',
    contactEmail: 'josemonjames77@gmail.com',
    cvUrl: '',
  } satisfies SocialConfig,
  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'education', label: 'Education' },
    { id: 'beyond-coding', label: 'Beyond Coding' },
    { id: 'contact', label: 'Contact' },
  ],
} as const;
