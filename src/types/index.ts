export type AppId =
  | 'about'
  | 'projects'
  | 'skills'
  | 'experience'
  | 'certificates'
  | 'contact'
  | 'resume'
  | 'terminal';

export type AccentColor = 'blue' | 'coral' | 'sun' | 'mint' | 'violet' | 'ink';

export interface SocialLinks {
  email: string;
  github: string;
  linkedin: string;
  phone?: string;
}

export interface ProfileData {
  name: string;
  kanjiName?: string;
  initials: string;
  photoUrl: string;
  role: string;
  branch: string;
  college: string;
  location: string;
  period: string;
  graduationYear: string;
  level: string;
  cgpa: string;
  careerObjective: string;
  headline: string;
  tagline: string;
  bio: string;
  philosophy: string;
  learningFocus: string;
  interests: string[];
}

export interface ResumeConfig {
  fileName: string;
  filePath: string;
  isAvailable: boolean;
  lastUpdated: string;
}

export interface SkillItem {
  name: string;
  detail: string;
  /** Tags used to match projects when clicking a skill chip */
  matchTokens: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  accent: AccentColor;
  description: string;
  skills: SkillItem[];
}

export type ProjectCategory =
  | 'Full Stack'
  | 'AI & Computer Vision'
  | 'IoT & Embedded AI'
  | 'Competitive Tech';

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  status: string;
  problem: string;
  solution: string;
  verifiedFeatures: string[];
  result: string;
  techStack: string[];
  skillKeywords: string[];
  plannedFeatures: string[];
  technicalChallenges: string[];
  lessonsLearned: string[];
  architectureFlow?: string;
  demoType: 'interactive-network' | 'vision-pipeline' | 'code-arena-sim' | 'none';
  githubUrl: string;
  demoUrl: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  type: 'Education' | 'Core Project' | 'Technical Milestone' | 'Internship' | 'Hackathon';
  summary: string;
  tags: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  verifyUrl: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot?: string;
}

export interface PortfolioData {
  profile: ProfileData;
  socials: SocialLinks;
  resume: ResumeConfig;
  skills: SkillGroup[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  certificates: CertificateItem[];
}
