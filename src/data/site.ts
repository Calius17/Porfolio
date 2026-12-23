export interface Project {
  readonly title: string;
  readonly year: string;
  readonly summary: string;
  readonly role: string;
  readonly tags: readonly string[];
  readonly href?: string;
  readonly linkLabel?: string;
}

/**
 * Public facts about the site owner and the site itself.
 * Only add values here that the owner has explicitly provided or confirmed.
 */
export const site = {
  name: "Tanvin Adnan Turag",
  shortName: "Taturag",
  url: "https://taturag.me",
  repo: "https://github.com/Calius17/Porfolio",
  github: "https://github.com/Calius17",
} as const;

/**
 * Only add projects supplied by the owner, with facts exactly as given.
 * An empty list is intentional: the Work section renders an honest empty state.
 */
export const projects: readonly Project[] = [];
