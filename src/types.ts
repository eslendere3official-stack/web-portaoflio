export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  details: string[];
  year: string;
  client: string;
  image: string;
  tags: string[];
  link?: string;
  links?: {
    label: string;
    url: string;
  }[];
}

export interface Service {
  id: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  color: string; // Theme accent for sticky transitions
  image?: string;
}

export interface BentoStat {
  id: string;
  value: string;
  label: string;
  sub: string;
  colSpan: string; // tailwind grid col classes
  bgGradient: string;
}

export type LegalPageType = "privacy" | "terms" | "cookies";
