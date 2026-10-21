import { ProfileConfig } from '@/types';

/**
 * Centralized Profile Configuration for Rahul Lal
 * 
 * IMPORTANT: This file holds verified profile information.
 * Placeholders are marked with "" or commented clearly so the UI
 * gracefully hides them until valid URLs/data are provided.
 */
export const profileConfig: ProfileConfig = {
  name: "Rahul Lal",
  kanjiName: "ラル・ラフル", // Restrained Japanese phonetic styling
  title: "Computer Science Engineering Student",
  subTitle: "Aspiring Software Development Engineer",
  headline: "Building Intelligent Experiences. Engineering What Comes Next.",
  tagline: "I build software projects that combine full-stack engineering, intelligent systems, and interactive experiences.",
  bio: "I'm a Computer Science Engineering undergraduate at Chitkara University, focused on building practical software solutions through full-stack development, AI-powered applications, and computer vision. I enjoy turning ideas into working products and continuously improving my engineering skills.",
  
  education: {
    institution: "Chitkara University",
    location: "Himachal Pradesh, India",
    degree: "B.E. in Computer Science Engineering",
    period: "2024 – 2028",
    level: "Third-year undergraduate",
    cgpa: "8.78",
  },
  
  careerObjective: "Software Development Engineer (SDE) / Software Development Intern",
  
  interests: [
    "Full-Stack Development",
    "AI-Powered Applications",
    "Computer Vision & Gesture Recognition",
    "Software Engineering Architecture",
    "Data Structures & Algorithms",
  ],
  
  // External social links: leave empty if not verified.
  // The UI checks for non-empty string before rendering live external buttons.
  socials: {
    github: "", // e.g. "https://github.com/rahullal" - configure when verified
    linkedin: "", // e.g. "https://linkedin.com/in/rahullal" - configure when verified
    email: "", // e.g. "rahul.lal@example.com" - configure when verified
    twitter: "",
  },
  
  // Centralized resume file configuration
  resume: {
    fileName: "Rahul_Lal_Resume.pdf",
    filePath: "/resume/Rahul_Lal_Resume.pdf",
    isAvailable: false, // Set to true once Rahul Lal places the genuine PDF in /public/resume/
    lastUpdated: "2026-10",
  },
};
