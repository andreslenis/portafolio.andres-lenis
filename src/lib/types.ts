export type Project = {
  id: string;
  title: string;
  role: string;
  impact: string;
  progress: number;
  challenge: string;
  stack: string[];
  reward: string;
  url?: string;
};

export type SkillNode = {
  id: string;
  branch: "producto" | "dev" | "datos" | "ia";
  name: string;
  level: number;
  realCase: string;
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  period: string;
  bullets: string[];
};

export type HeroData = {
  badge: string;
  name: string;
  headline: string;
  subtitle: string;
  description: string;
  ctaPrimary: string;
  ctaSecondary: string;
};

export type Contact = {
  email: string;
  phone: string;
  whatsapp: string;
  whatsappMessage: string;
  linkedin: string;
  github: string;
  location: string;
  cvUrl: string;
  executiveSummary: string;
  ctaTitle: string;
  ctaSubtitle: string;
  ctaButton: string;
  availability: string;
};

export type PortfolioData = {
  hero: HeroData;
  projects: Project[];
  skills: SkillNode[];
  experience: Experience[];
  contact: Contact;
  adminPin: string;
};

export const SKILL_BRANCHES = [
  { id: "producto", label: "Producto", color: "#38BDF8" },
  { id: "dev", label: "Desarrollo & Cloud", color: "#60A5FA" },
  { id: "datos", label: "Datos & Procesos", color: "#818CF8" },
  { id: "ia", label: "Inteligencia Artificial", color: "#A78BFA" },
] as const;