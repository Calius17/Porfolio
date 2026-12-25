export interface Project {
  readonly title: string;
  readonly summary: string;
  readonly status?: string;
  readonly stack?: readonly string[];
  readonly href?: string;
  readonly linkLabel?: string;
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

/**
 * Public facts about the site owner and the site itself.
 * Only include details the owner has explicitly supplied.
 */
export const site = {
  name: "Tanvin Adnan Turag",
  shortName: "Taturag",
  role: "Backend developer",
  roles: ["Full Stack Developer", "AI Engineer", "Backend Developer"],
  location: "Dhaka",
  availability: "Open to remote work",
  github: "https://github.com/Calius17",
  githubLabel: "github.com/Calius17",
} as const;

export const about = {
  school: "CSE at East West University",
  major: "Software Engineering",
  minor: "AI",
  expected: "Sep 2027",
  current: "Studying for JLPT N3",
} as const;

export const projects: readonly Project[] = [
  {
    title: "EWU AI Assistant",
    summary: "Answers university questions in Bengali, Banglish and English.",
    stack: ["React", "TypeScript", "Gemini API"],
    href: "https://github.com/Calius17/ewu-ai-assistant",
    linkLabel: "github.com/Calius17/ewu-ai-assistant",
  },
  {
    title: "DualKey",
    summary: "Payment authorization prototype.",
    stack: ["Python", "Flask"],
    href: "https://github.com/Calius17/Dualkey",
    linkLabel: "github.com/Calius17/Dualkey",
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
  { label: "Study", items: ["CSE", "Software Engineering", "AI"] },
];

export const contactPlaceholders = {
  email: {
    label: "Email",
    value: "To be added",
    hint: "Placeholder — no email address has been provided yet.",
  },
  linkedin: {
    label: "LinkedIn",
    value: "To be added",
    hint: "Placeholder — no LinkedIn profile has been provided yet.",
  },
} as const;
