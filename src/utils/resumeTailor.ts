import { portfolioData } from '@/data/portfolio.data';

export interface TailoredProjectDraft {
  id: string;
  title: string;
  tagline: string;
  techStack: string[];
  bullets: string[];
  included: boolean;
}

export interface TailoredResumeDraft {
  company: string;
  role: string;
  summary: string;
  matchedSkills: string[];
  otherSkills: string[];
  missingKeywords: string[];
  atsMatchScore: number;
  tailoringNotes: string[];
  projects: TailoredProjectDraft[];
  contactOverrides: {
    email: string;
    github: string;
    linkedin: string;
    phone: string;
  };
}

const COMMON_INDUSTRY_KEYWORDS = [
  'TypeScript',
  'Next.js',
  'Tailwind CSS',
  'Redux',
  'GraphQL',
  'Docker',
  'Kubernetes',
  'AWS',
  'PostgreSQL',
  'Redis',
  'Microservices',
  'CI/CD',
  'Unit Testing',
  'Jest',
  'PyTorch',
  'TensorFlow',
  'FastAPI',
  'Flask',
  'Spring Boot',
  'C++',
  'WebSockets',
  'Linux',
  'System Design',
];

export function buildDefaultResumeDraft(): TailoredResumeDraft {
  const { profile, skills, projects, socials } = portfolioData;
  const allSkillNames = skills.flatMap((g) => g.skills.map((s) => s.name));

  return {
    company: '',
    role: profile.careerObjective,
    summary: profile.bio,
    matchedSkills: allSkillNames,
    otherSkills: [],
    missingKeywords: [],
    atsMatchScore: 100,
    tailoringNotes: [
      'General base resume built directly from verified portfolio data.',
      'Paste a company Job Description to tailor summary, project order, and skill highlights.',
    ],
    projects: projects.map((p) => ({
      id: p.id,
      title: p.title,
      tagline: p.tagline,
      techStack: p.techStack,
      bullets: [p.solution, p.result, ...p.verifiedFeatures.slice(0, 1)],
      included: true,
    })),
    contactOverrides: {
      email: socials.email || '',
      github: socials.github || '',
      linkedin: socials.linkedin || '',
      phone: '',
    },
  };
}

export function tailorResumeLocally(
  company: string,
  role: string,
  jobDescription: string,
  currentOverrides?: TailoredResumeDraft['contactOverrides']
): TailoredResumeDraft {
  const { profile, skills, projects, socials } = portfolioData;
  const jdLower = jobDescription.toLowerCase();

  const allSkills = skills.flatMap((g) => g.skills);
  const matchedSkills: string[] = [];
  const otherSkills: string[] = [];

  for (const s of allSkills) {
    const nameMatch = jdLower.includes(s.name.toLowerCase());
    const tokenMatch = s.matchTokens.some((tok) => jdLower.includes(tok.toLowerCase()));
    if (nameMatch || tokenMatch) {
      matchedSkills.push(s.name);
    } else {
      otherSkills.push(s.name);
    }
  }

  // Detect industry keywords mentioned in JD that are not in verified skills
  const verifiedLower = new Set(allSkills.map((s) => s.name.toLowerCase()));
  const missingKeywords = COMMON_INDUSTRY_KEYWORDS.filter((kw) => {
    const kwLower = kw.toLowerCase();
    return jdLower.includes(kwLower) && !verifiedLower.has(kwLower);
  });

  // Score and sort projects by JD overlap
  const scoredProjects = projects
    .map((p) => {
      let score = 0;
      for (const kw of p.skillKeywords) {
        if (jdLower.includes(kw.toLowerCase())) score += 2;
      }
      for (const tech of p.techStack) {
        if (jdLower.includes(tech.toLowerCase())) score += 3;
      }
      if (jdLower.includes('ai') || jdLower.includes('vision') || jdLower.includes('ml')) {
        if (p.category === 'AI & Computer Vision') score += 4;
      }
      if (jdLower.includes('full stack') || jdLower.includes('backend') || jdLower.includes('web')) {
        if (p.category === 'Full Stack' || p.category === 'Competitive Tech') score += 3;
      }
      return { project: p, score };
    })
    .sort((a, b) => b.score - a.score);

  const totalChecked = matchedSkills.length + missingKeywords.length;
  const atsMatchScore =
    totalChecked > 0 ? Math.min(98, Math.round((matchedSkills.length / totalChecked) * 100)) : 75;

  const targetTitle = role.trim() || 'Software Development Intern';
  const companySuffix = company.trim() ? ` at ${company.trim()}` : '';
  const topMatched = matchedSkills.slice(0, 6);

  const tailoredSummary =
    topMatched.length > 0
      ? `Computer Science Engineering undergraduate (${profile.college}, CGPA ${profile.cgpa}) targeting the ${targetTitle} role${companySuffix}. Hands-on experience building full-stack and AI/computer-vision applications using ${topMatched.join(', ')}.`
      : `Computer Science Engineering undergraduate (${profile.college}, CGPA ${profile.cgpa}) targeting the ${targetTitle} role${companySuffix}. Focused on full-stack web engineering, computer vision systems, and strong CS fundamentals.`;

  return {
    company: company.trim(),
    role: targetTitle,
    summary: tailoredSummary,
    matchedSkills: matchedSkills.length > 0 ? matchedSkills : allSkills.map((s) => s.name).slice(0, 8),
    otherSkills: matchedSkills.length > 0 ? otherSkills : allSkills.map((s) => s.name).slice(8),
    missingKeywords,
    atsMatchScore,
    tailoringNotes: [
      `Prioritized ${scoredProjects[0].project.title} first based on JD keyword relevance.`,
      matchedSkills.length > 0
        ? `Highlighted ${matchedSkills.length} verified skills directly matching the JD.`
        : 'No exact keyword matches detected; consider expanding the JD text.',
      missingKeywords.length > 0
        ? `JD mentions ${missingKeywords.slice(0, 4).join(', ')} which are not in your verified base data.`
        : 'All detected industry keywords align with your verified stack.',
    ],
    projects: scoredProjects.map(({ project }) => ({
      id: project.id,
      title: project.title,
      tagline: project.tagline,
      techStack: project.techStack,
      bullets: [project.solution, project.result, ...project.verifiedFeatures.slice(0, 1)],
      included: true,
    })),
    contactOverrides: currentOverrides || {
      email: socials.email || '',
      github: socials.github || '',
      linkedin: socials.linkedin || '',
      phone: '',
    },
  };
}

export async function tailorResumeWithAI(
  company: string,
  role: string,
  jobDescription: string,
  currentOverrides: TailoredResumeDraft['contactOverrides']
): Promise<
  | { status: 'success'; draft: TailoredResumeDraft }
  | { status: 'unconfigured'; error: string }
  | { status: 'error'; error: string }
> {
  const endpoint = import.meta.env.VITE_TAILOR_API_URL?.trim() || '/api/tailor-resume';

  const baseProfile = {
    profile: {
      name: portfolioData.profile.name,
      branch: portfolioData.profile.branch,
      college: portfolioData.profile.college,
      period: portfolioData.profile.period,
      cgpa: portfolioData.profile.cgpa,
      bio: portfolioData.profile.bio,
    },
    skills: portfolioData.skills.flatMap((g) => g.skills.map((s) => s.name)),
    projects: portfolioData.projects.map((p) => ({
      id: p.id,
      title: p.title,
      tagline: p.tagline,
      category: p.category,
      techStack: p.techStack,
      problem: p.problem,
      solution: p.solution,
      result: p.result,
      verifiedFeatures: p.verifiedFeatures,
    })),
    experience: portfolioData.experience,
    certificates: portfolioData.certificates,
  };

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ company, role, jobDescription, baseProfile }),
    });

    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return {
        status: 'unconfigured',
        error:
          'Serverless AI endpoint (/api/tailor-resume) is not running in this environment. Deploy to Vercel with GEMINI_API_KEY or use Smart Keyword Match offline.',
      };
    }

    const data = await res.json();
    if (res.status === 503 || data.configured === false) {
      return {
        status: 'unconfigured',
        error:
          data.error ||
          'GEMINI_API_KEY is not configured yet on Vercel. Use Smart Keyword Match below in the meantime.',
      };
    }

    if (!res.ok || !data.result) {
      return {
        status: 'error',
        error: data.error || 'AI tailoring failed. Please try again or use Smart Keyword Match.',
      };
    }

    const ai = data.result;
    return {
      status: 'success',
      draft: {
        company: company.trim(),
        role: role.trim() || portfolioData.profile.careerObjective,
        summary: typeof ai.tailoredSummary === 'string' ? ai.tailoredSummary : portfolioData.profile.bio,
        matchedSkills: Array.isArray(ai.matchedSkills) ? ai.matchedSkills : [],
        otherSkills: Array.isArray(ai.otherSkills) ? ai.otherSkills : [],
        missingKeywords: Array.isArray(ai.missingKeywords) ? ai.missingKeywords : [],
        atsMatchScore: typeof ai.atsMatchScore === 'number' ? ai.atsMatchScore : 80,
        tailoringNotes: Array.isArray(ai.tailoringNotes) ? ai.tailoringNotes : [],
        projects: Array.isArray(ai.tailoredProjects)
          ? ai.tailoredProjects.map((tp: TailoredProjectDraft) => ({
              id: tp.id,
              title: tp.title,
              tagline: tp.tagline,
              techStack: Array.isArray(tp.techStack) ? tp.techStack : [],
              bullets: Array.isArray(tp.bullets) ? tp.bullets : [],
              included: true,
            }))
          : buildDefaultResumeDraft().projects,
        contactOverrides: currentOverrides,
      },
    };
  } catch {
    return {
      status: 'unconfigured',
      error:
        'Could not reach /api/tailor-resume. On Vercel with GEMINI_API_KEY this runs automatically; locally use Smart Keyword Match below.',
    };
  }
}
