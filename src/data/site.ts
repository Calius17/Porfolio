export interface ProjectLink {
  readonly label: string;
  readonly href: string;
}

export interface Project {
  readonly title: string;
  readonly summary: string;
  readonly status?: string;
  readonly stack?: readonly string[];
  readonly links?: readonly ProjectLink[];
}

export interface Milestone {
  readonly role: string;
  readonly organization: string;
  readonly start: string;
  readonly end: string;
  readonly startDateTime: string;
  readonly endDateTime: string;
}

export interface SkillGroup {
  readonly label: string;
  readonly items: readonly string[];
}

export interface BilingualLabel {
  readonly en: string;
  readonly ja: string;
}

/**
 * Public facts about the site owner and the site itself.
 * Only include details the owner has explicitly supplied.
 */
export const site = {
  name: "Tanvin Adnan Turag",
  shortName: "Taturag",
  role: "Backend Engineer",
  roles: ["Full Stack Engineer", "AI Engineer", "Backend Engineer"],
  location: "Dhaka",
  availability: "Open to remote work",
  github: "https://github.com/Calius17",
  githubLabel: "github.com/Calius17",
} as const;

/** Owner-supplied English/Japanese label pairs for hover and focus swaps. */
export const labels = {
  work: { en: "Work", ja: "作品" },
  about: { en: "About", ja: "自己紹介" },
  journey: { en: "Journey", ja: "経歴" },
  skills: { en: "Skills", ja: "技術" },
  contact: { en: "Contact", ja: "連絡先" },
  resume: { en: "Resume", ja: "履歴書" },
  selectedWork: { en: "Selected work", ja: "主な作品" },
  remote: { en: "Open to remote work", ja: "リモート勤務希望" },
  dawn: { en: "Dawn", ja: "夜明け" },
  day: { en: "Day", ja: "昼" },
  dusk: { en: "Dusk", ja: "夕暮れ" },
  night: { en: "Night", ja: "夜" },
  name: { en: site.name, ja: "タンヴィン・アドナン・トゥラグ" },
} as const satisfies Record<string, BilingualLabel>;

export const contact = {
  email: "turag17@gmail.com",
  linkedin: "https://www.linkedin.com/in/taturag/",
  linkedinLabel: "linkedin.com/in/taturag",
} as const;

/** Fixed public path; replace the file in public/resume/ without touching markup. */
export const resume = {
  href: "/resume/cv.pdf",
} as const;

export const about = {
  degree: "BSc. in Computer Science & Engineering",
  school: "East West University",
  major: "Software Engineering",
  minor: "AI",
  graduation: "Sep 2027",
  current: "Studying for JLPT N3",
} as const;

export const projects: readonly Project[] = [
  {
    title: "EWU AI Assistant",
    summary:
      "An educational web app answering questions about East West University in Bengali, Banglish and English, with a tuition fee calculator.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Vercel Functions",
      "Google Gemini API",
    ],
    links: [
      { label: "Live", href: "https://ewu-ai-assistant.vercel.app" },
      {
        label: "Code",
        href: "https://github.com/Calius17/ewu-ai-assistant",
      },
    ],
  },
  {
    title: "DualKey",
    summary: "Payment authorization prototype.",
    stack: ["Python", "Flask"],
    links: [{ label: "Code", href: "https://github.com/Calius17/Dualkey" }],
  },
  {
    title: "PayGuard",
    summary: "Payment ledger.",
    status: "In progress",
  },
];

/** Newest first, with dates shown for every milestone. */
export const milestones: readonly Milestone[] = [
  {
    role: "TechOps Specialist (Lead)",
    organization: "Doin Tech",
    start: "Jan 2026",
    end: "Dec 2026",
    startDateTime: "2026-01",
    endDateTime: "2026-12",
  },
  {
    role: "Tech Support",
    organization: "Doin Tech",
    start: "Jan 2025",
    end: "Dec 2025",
    startDateTime: "2025-01",
    endDateTime: "2025-12",
  },
  {
    role: "Full Stack Web Developer",
    organization: "Freelance on Fiverr",
    start: "Mar 2021",
    end: "Dec 2024",
    startDateTime: "2021-03",
    endDateTime: "2024-12",
  },
  {
    role: "Frontend Developer",
    organization: "CZX Inc.",
    start: "Jan 2018",
    end: "Mar 2019",
    startDateTime: "2018-01",
    endDateTime: "2019-03",
  },
];

/**
 * Grouped directly from the facts above. No additional tools,
 * proficiency levels, or unstated experience are implied.
 */
export const skillGroups: readonly SkillGroup[] = [
  { label: "Backend", items: ["Python", "Flask"] },
  { label: "Payments", items: ["Payment authorization", "Payment ledger"] },
  { label: "Web", items: ["Full Stack Web Development", "Frontend Development"] },
  { label: "Operations", items: ["TechOps", "Tech Support"] },
  { label: "Study", items: ["Computer Science & Engineering", "Software Engineering", "AI"] },
];
