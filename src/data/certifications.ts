export interface CertificateRecord {
  id: string;
  title: string;
  issuer: string;
  year?: string;
  category: 'Internship' | 'Course' | 'Hackathon' | 'Competition' | 'Workshop' | 'Webinar';
  recordType: string;
  summary: string;
  verifiedContext: string;
}

export const CERTIFICATIONS: CertificateRecord[] = [
  {
    id: 'ipsr-internship',
    title: 'IPSR Technologies Internship Certificate',
    issuer: 'IPSR Technologies',
    category: 'Internship',
    recordType: 'Internship Completion',
    summary:
      'Awarded upon completing a two-week online technical internship at IPSR Technologies.',
    verifiedContext:
      'Reflects structured technical learning, exposure to professional software development workflows, and hands-on practical sessions.',
  },
  {
    id: 'ipsr-course',
    title: 'IPSR Technologies Course Completion Certificate',
    issuer: 'IPSR Technologies',
    category: 'Course',
    recordType: 'Course Completion',
    summary:
      'Certificate of course completion issued by IPSR Technologies.',
    verifiedContext:
      'Documents structured coursework completion aligned with technical skill building.',
  },
  {
    id: 'brainx-2026',
    title: 'BRAINX – The Ultimate Brain Challenge (2026)',
    issuer: 'BRAINX (2026)',
    year: '2026',
    category: 'Competition',
    recordType: 'Participation Record',
    summary:
      'Participation in BRAINX – The Ultimate Brain Challenge in 2026.',
    verifiedContext:
      'Analytical and problem-solving challenge participation during undergraduate studies.',
  },
  {
    id: 'missing-piece-hackathon-2026',
    title: 'THE MISSING PIECE – HACKATHON 2026',
    issuer: 'UNAI & µLearn VJCET',
    year: '2026',
    category: 'Hackathon',
    recordType: 'Hackathon Participation',
    summary:
      'Participated in THE MISSING PIECE – HACKATHON 2026 conducted under UNAI and µLearn VJCET.',
    verifiedContext:
      'Collaborative rapid prototyping and problem-solving event hosted at Viswajyothi College of Engineering & Technology.',
  },
  {
    id: 'bodhi-participation',
    title: 'BODHI Participation',
    issuer: 'BODHI Technical Event',
    category: 'Competition',
    recordType: 'Event Participation',
    summary:
      'Certificate of participation for the BODHI technical event.',
    verifiedContext:
      'Engaged in campus technical activities and peer learning.',
  },
  {
    id: 'game-over-participation',
    title: 'Game Over Participation',
    issuer: 'Game Over Workshop',
    category: 'Workshop',
    recordType: 'Workshop Participation',
    summary:
      'Participated in the Game Over technical workshop exploring game mechanics and inspection.',
    verifiedContext:
      'Hands-on session exploring game architecture, runtime behavior, and security concepts.',
  },
  {
    id: 'game-dev-participation',
    title: 'Game Development Participation',
    issuer: 'Game Development Session',
    category: 'Workshop',
    recordType: 'Participation Record',
    summary:
      'Participation in a game development learning session and project exercise.',
    verifiedContext:
      'Covered interactive game loop mechanics, canvas rendering, and player input design.',
  },
  {
    id: 'webinar-certificates',
    title: 'Two Webinar Certificates',
    issuer: 'Technical Webinars',
    category: 'Webinar',
    recordType: '2 Participation Certificates',
    summary:
      'Two certificates documenting attendance and continuous learning in technical webinars.',
    verifiedContext:
      'Ongoing self-directed learning beyond the university classroom.',
  },
];
