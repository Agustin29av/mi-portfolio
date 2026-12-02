// src/types/index.ts

export interface PersonalInfo {
  name: string;
  /** Línea corta sobre el titular: rol y tecnologías principales. */
  roleLine: string;
  headline: { lead: string; accent: string };
  bio: string;
  email: string;
  linkedin: string;
  github: string;
  cvUrl: string;
  location: string;
}

/** Fila de la ficha del hero (ubicación, ahora, antes, estudio). */
export interface Fact {
  label: string;
  value: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Highlight {
  title: string;
  text: string;
}

/** Paso del diagrama de flujo de un trabajo (ver Sweet). */
export interface FlowStep {
  label: string;
  text: string;
  /** El paso que decide: se pinta invertido. */
  emphasis?: boolean;
}

export interface Flow {
  claim: { lead: string; accent: string };
  steps: FlowStep[];
}

/** Un proyecto o una experiencia laboral. */
export interface Work {
  /** También es el nombre de la carpeta en src/assets/capturas/. */
  id: string;
  name: string;
  role?: string;
  period: string;
  context?: string;
  summary: string;
  highlights: Highlight[];
  stack: string[];
  link?: { label: string; url: string };
  flow?: Flow;
  /** Epígrafes por nombre de archivo sin extensión, p. ej. { "01-vitrina": "…" }. */
  captions?: Record<string, string>;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface EducationItem {
  period: string;
  title: string;
  place: string;
}

export interface PortfolioData {
  personal: PersonalInfo;
  facts: Fact[];
  stats: Stat[];
  featured: Work;
  experiences: Work[];
  skills: SkillGroup[];
  education: EducationItem[];
}

export type SectionId =
  | 'inicio'
  | 'proyecto'
  | 'experiencia'
  | 'stack'
  | 'formacion'
  | 'contacto';

export interface NavLink {
  id: SectionId;
  label: string;
}
