export interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  status: 'Em desenvolvimento' | 'Concluído';
  technologies: string[];
  features: string[];
  highlight?: boolean;
  liveUrl?: string;
  repoUrl?: string;
}

export interface TechGroup {
  category: string;
  items: string[];
}

export interface ContactLink {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}
