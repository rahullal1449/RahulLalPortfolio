import React from 'react';
import {
  User,
  FolderKanban,
  Cpu,
  Clock,
  Award,
  Mail,
  FileText,
  Terminal,
} from 'lucide-react';
import { AccentColor, AppId } from '@/types';
import { portfolioData } from '@/data/portfolio.data';

export interface AppDefinition {
  id: AppId;
  label: string;
  shortDesc: string;
  accent: AccentColor;
  icon: React.ReactNode;
  titleBarClass: string;
  iconBgClass: string;
  dotColorClass: string;
}

export const ALL_APPS: AppDefinition[] = [
  {
    id: 'about',
    label: 'About',
    shortDesc: 'Profile & Education',
    accent: 'blue',
    icon: <User className="w-6 h-6" />,
    titleBarClass: 'bg-blue text-white',
    iconBgClass: 'bg-gradient-to-br from-[#4f6bff] to-[#3451e8] text-white',
    dotColorClass: 'bg-blue',
  },
  {
    id: 'projects',
    label: 'Projects',
    shortDesc: 'Case Studies & Builds',
    accent: 'violet',
    icon: <FolderKanban className="w-6 h-6" />,
    titleBarClass: 'bg-violet text-white',
    iconBgClass: 'bg-gradient-to-br from-[#9b5cff] to-[#7c3aed] text-white',
    dotColorClass: 'bg-violet',
  },
  {
    id: 'skills',
    label: 'Skills',
    shortDesc: 'Tech Stack & Filter',
    accent: 'mint',
    icon: <Cpu className="w-6 h-6" />,
    titleBarClass: 'bg-mint text-ink',
    iconBgClass: 'bg-gradient-to-br from-[#2fd6a3] to-[#12b886] text-ink',
    dotColorClass: 'bg-mint',
  },
  {
    id: 'experience',
    label: 'Experience',
    shortDesc: 'Verified Timeline',
    accent: 'sun',
    icon: <Clock className="w-6 h-6" />,
    titleBarClass: 'bg-sun text-ink',
    iconBgClass: 'bg-gradient-to-br from-[#ffc145] to-[#f59f00] text-ink',
    dotColorClass: 'bg-sun',
  },
  {
    id: 'certificates',
    label: 'Certificates',
    shortDesc: 'Verified Credentials',
    accent: 'violet',
    icon: <Award className="w-6 h-6" />,
    titleBarClass: 'bg-violet text-white',
    iconBgClass: 'bg-gradient-to-br from-[#9b5cff] to-[#4f6bff] text-white',
    dotColorClass: 'bg-violet',
  },
  {
    id: 'contact',
    label: 'Contact',
    shortDesc: 'Message & Links',
    accent: 'coral',
    icon: <Mail className="w-6 h-6" />,
    titleBarClass: 'bg-coral text-white',
    iconBgClass: 'bg-gradient-to-br from-[#ff6b6b] to-[#eb4d4b] text-white',
    dotColorClass: 'bg-coral',
  },
  {
    id: 'resume',
    label: 'Resume',
    shortDesc: 'CV Preview & PDF',
    accent: 'blue',
    icon: <FileText className="w-6 h-6" />,
    titleBarClass: 'bg-ink text-white',
    iconBgClass: 'bg-gradient-to-br from-[#14123a] to-[#4f6bff] text-white',
    dotColorClass: 'bg-ink',
  },
  {
    id: 'terminal',
    label: 'Terminal',
    shortDesc: 'Interactive CLI',
    accent: 'ink',
    icon: <Terminal className="w-6 h-6" />,
    titleBarClass: 'bg-ink text-white',
    iconBgClass: 'bg-gradient-to-br from-[#14123a] to-[#2b2868] text-mint',
    dotColorClass: 'bg-ink',
  },
];

/** Hide Certificates app automatically when no verified certificates exist */
export function getVisibleApps(): AppDefinition[] {
  return ALL_APPS.filter((app) => {
    if (app.id === 'certificates' && portfolioData.certificates.length === 0) {
      return false;
    }
    return true;
  });
}
