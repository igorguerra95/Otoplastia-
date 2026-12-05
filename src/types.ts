export type ServiceCategory = 'todos' | 'correcao' | 'contorno' | 'revisao';

export interface ServiceItem {
  id: string;
  number: string;
  category: Exclude<ServiceCategory, 'todos'>;
  categoryLabel: string;
  title: string;
  summary: string;
  duration: string;
  recovery: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
}

export interface PlanItem {
  id: string;
  name: string;
  subtitle: string;
  investment: string;
  investmentNote: string;
  featured?: boolean;
  description: string;
  includes: string[];
  selectValue: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  procedure: string;
  timeline: string;
  quote: string;
}

export interface MetricItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  context: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
