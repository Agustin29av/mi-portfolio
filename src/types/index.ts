// src/types/index.ts

export interface PersonalInfo {
  name: string;
  role: string;
  /** Frase de portada. Lo que va entre *asteriscos* se muestra en itálica. */
  headline: string;
  /** Párrafo de presentación; se ilumina palabra por palabra al bajar. */
  about: string;
  availability: string;
  email: string;
  linkedin: string;
  github: string;
  instagram: string;
  /** Enlace de WhatsApp con el mensaje ya escrito. */
  whatsapp: string;
  cvUrl: string;
  photo: string;
}

/** Par etiqueta y valor, para las listas de datos. */
export type Fact = [label: string, value: string];

export type ProjectStatus = 'En producción' | 'En desarrollo' | 'En revisión con el cliente';

export interface Screenshot {
  src: string;
  alt: string;
}

/** Proyecto destacado: ocupa una tarjeta entera y lleva ficha técnica. */
export interface CaseStudy {
  title: string;
  /** Qué es, en pocas palabras. */
  kind: string;
  description: string;
  role: string;
  status: ProjectStatus;
  url?: string;
  /** Color de la tarjeta, y si el texto encima va claro u oscuro. */
  color: string;
  tone: 'dark' | 'light';
  stack: Fact[];
  /** La primera captura va al frente; `back` asoma detrás y `phone` se apoya encima. */
  shots: { front: Screenshot; back?: Screenshot; phone?: Screenshot };
}

export interface Project {
  title: string;
  description: string;
  stack: string;
  role?: string;
  status: ProjectStatus;
  url?: string;
  color: string;
  shot: Screenshot;
}

export interface Experience {
  title: string;
  place: string;
  period: string;
  summary?: string;
  bullets?: string[];
}

/** Función con IA que ya está andando en un proyecto. */
export interface AiCase {
  /** Título del proyecto, igual que en la lista: de ahí sale el color. */
  project: string;
  kind: string;
  title: string;
  body: string;
  tags: string[];
  visual: 'assistant' | 'scan' | 'chat';
  /** Ocupa todo el ancho, con la ilustración al costado. */
  featured?: boolean;
}

export interface AiSection {
  intro: string;
  cases: AiCase[];
  principles: { title: string; body: string }[];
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
  ai: AiSection;
  experiences: Experience[];
  skills: SkillGroup[];
}

export interface NavLink {
  href: string;
  label: string;
}
