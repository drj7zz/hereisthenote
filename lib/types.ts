// Shared data types for the whole app.

export type Status = "live" | "soon";

export interface Semester {
  id: string;
  slug: string;
  title: string;
  year: number;
  term: number;
  status: Status;
  collection: string;
  description: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export type ResourceType = "notes" | "pdf" | "lab" | "past-paper" | "syllabus" | "other";

export interface Resource {
  id: string;
  semesterId: string;
  code: string;
  title: string;
  description: string;
  type: ResourceType;
  url: string;
  status: Status;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  author: string;
  subject: string;
  url: string;
  year: number;
  verified: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export type TeamGroup = "cofounder" | "developer" | "contributor";

export interface TeamLink {
  label: string;
  url: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
  photo: string;
  group: TeamGroup;
  links: TeamLink[];
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface PolicyBlock {
  title: string;
  body: string;
}

export interface Settings {
  siteName: string;
  college: string;
  location: string;
  programme: string;
  email: string;
  contributionFormUrl: string;
  heroHeadline: string;
  heroAccent: string;
  heroSub: string;
  notice: string;
  siteUrl: string;
  ogImage: string;
  policies: PolicyBlock[];
  updatedAt: string;
}

export interface Database {
  semesters: Semester[];
  resources: Resource[];
  assignments: Assignment[];
  team: TeamMember[];
  settings: Settings;
}
