export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: 'Full Stack' | 'Cloud & Systems' | 'AI & Data' | 'Frontend';
  featured: boolean;
  bentoSpan?: string; // custom bento column span classes
  gradient?: string;
  accentColor?: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  metrics?: { label: string; value: string }[];
  highlights: string[];
  imagePlaceholder?: string;
}

export interface SkillCategory {
  name: string;
  skills: {
    name: string;
    level: number; // 1-100
    icon?: string;
    description?: string;
  }[];
}

export interface Experience {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  technologies: string[];
  achievements: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  username: string;
  icon: string;
  primary?: boolean;
}

export interface StatItem {
  id: string;
  label: string;
  value: string;
  change?: string;
  icon: string;
}
