import { ReactNode } from 'react';

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  metrics: string[];
  image: string;
  tags: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  achievements: string[];
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'Strategy' | 'Technical' | 'Design' | 'Analytics';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface SectionProps {
  id: string;
  children?: ReactNode;
  className?: string;
}
