export interface Project {
  id: string;
  name: string;
  role: string;
  description: string;
  problem: string;
  solution: string;
  impact: string;
  tags: string[];
  gradient: string;
  image?: string;
  link?: string;
  github?: string;
}

export interface Experience {
  title: string;
  organization: string;
  period: string;
  description: string;
  type: "leadership" | "community" | "project";
}

export interface SkillItem {
  name: string;
  level: number;
}

export interface Skill {
  category: string;
  items: SkillItem[];
}

export interface TerminalCommand {
  command: string;
  output: string[];
  delay: number;
}
