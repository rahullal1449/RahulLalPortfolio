export interface SocialLinks {
  github?: string;
  linkedin?: string;
  email?: string;
  twitter?: string;
}

export interface ProfileConfig {
  name: string;
  kanjiName?: string;
  title: string;
  subTitle: string;
  headline: string;
  tagline: string;
  bio: string;
  education: {
    institution: string;
    degree: string;
    period: string;
    level: string;
    cgpa: string;
    location: string;
  };
  careerObjective: string;
  interests: string[];
  socials: SocialLinks;
  resume: {
    fileName: string;
    filePath: string;
    isAvailable: boolean;
    lastUpdated?: string;
  };
}

export type ProjectCategory = 'Full Stack' | 'AI & Computer Vision' | 'Competitive Tech';

export interface ProjectItem {
  id: string;
  title: string;
  kanjiSub?: string;
  tagline: string;
  problem: string;
  description: string;
  verifiedFeatures: string[];
  plannedFeatures: string[];
  techStack: string[];
  category: ProjectCategory;
  architectureDiagram?: {
    nodes: { label: string; type: 'client' | 'server' | 'database' | 'ai' }[];
    flow: string;
  };
  githubUrl?: string; // Configured, empty if not yet provided
  liveUrl?: string; // Configured, empty if not yet deployed
  status: 'Integrated & Verified' | 'Prototype & Active' | 'Planned Phase';
  demoType: 'interactive-network' | 'vision-pipeline' | 'code-arena-sim' | 'none';
  technicalChallenges: string[];
  lessonsLearned: string[];
}

export interface SkillItem {
  name: string;
  category: string;
  notes?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  kanji: string;
  description: string;
  skills: SkillItem[];
}

export interface TimelineItem {
  id: string;
  title: string;
  period: string;
  category: 'Education' | 'Core Project' | 'Technical Milestone';
  summary: string;
  verified: boolean;
  tags: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot?: string;
}
