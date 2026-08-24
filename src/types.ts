export type ProjectCategory = 'Consumer Behaviour' | 'Digital Culture' | 'Marketing' | 'Technology' | 'Brand Strategy';

export type ProjectLabel = 'Concept Study' | 'Independent Analysis' | 'Hypothetical Case Study' | 'Independent Exploration' | 'Academic Project';

export interface ProjectFinding {
  type: 'evidence' | 'conceptual';
  title: string;
  description: string;
}

export interface ProjectCaseStudy {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  label: ProjectLabel;
  year: string;
  summary: string;
  theQuestion: string;
  context: string;
  approach: string[];
  findings: ProjectFinding[];
  strategicTakeaway: string;
  tags: string[];
  frameworkTitle?: string;
  frameworkPoints?: { title: string; desc: string }[];
}

export interface SkillCategory {
  id: string;
  title: string;
  tagline: string;
  items: {
    name: string;
    description: string;
    application: string;
  }[];
}

export interface JourneyMilestone {
  period: string;
  title: string;
  subtitle: string;
  category: 'Education' | 'Projects' | 'Exploration' | 'Future';
  description: string;
  highlights: string[];
}

export interface InterestTile {
  id: string;
  category: string;
  headline: string;
  shortDesc: string;
  expandedDetails: {
    curation: string;
    favorites: string[];
    insight: string;
  };
}

export interface CurrentlyItem {
  type: 'Learning' | 'Building' | 'Exploring' | 'Reading';
  topic: string;
  detail: string;
  meta?: string;
  notes?: string;
}
