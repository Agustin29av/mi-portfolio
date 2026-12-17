// src/types/index.ts

export interface PersonalInfo {
  name: string;
  role: string;
  bio: string;
  email: string;
  linkedin: string;
  github: string;
  cvUrl: string;
  photo: string;
}

/** Par etiqueta y valor, para las listas de datos. */
export type Fact = [label: string, value: string];

export interface Screenshot {
  src: string;
  alt: string;
}

/** Proyecto destacado: ocupa todo el ancho y lleva ficha técnica. */
export interface CaseStudy {
  title: string;
  description: string;
  url: string;
  background: string;
  /** `className` ubica cada captura dentro del marco. */
  shots: (Screenshot & { className: string })[];
  facts: Fact[];
}

export interface Project {
  title: string;
  description: string;
  stack: string;
  background: string;
  shot: Screenshot;
  /** Con `url` se muestra el link; sin ella, el estado. */
  url?: string;
  status?: string;
}

export interface Experience {
  title: string;
  period: string;
  summary?: string;
  bullets?: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface PortfolioData {
  personal: PersonalInfo;
  facts: Fact[];
  caseStudies: CaseStudy[];
  projects: Project[];
  experiences: Experience[];
  skills: SkillGroup[];
}

export interface NavLink {
  href: string;
  label: string;
}
