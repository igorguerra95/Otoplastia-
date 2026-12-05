import consultationSuiteImg from '../assets/images/service_consultation_suite_1796492095399.jpg';
import recoveryCareImg from '../assets/images/service_recovery_care_1796492096731.jpg';
import type {
  FaqItem,
  MetricItem,
  PlanItem,
  ServiceItem,
  TestimonialItem,
} from '../types';

export const HERO_METRICS: MetricItem[] = [
  {
    id: 'satisfaction',
    value: 98,
    suffix: '%',
    label: 'Satisfação relatada',
    context: 'em revisões de 90 dias após o procedimento',
  },
  {
    id: 'duration',
    value: 50,
    suffix: ' min',
    label: 'Duração média',
    context: 'em protocolos bilaterais com anestesia local',
  },
  {
    id: 'return',
    value: 7,
    suffix: ' dias',
    label: 'Retorno à rotina leve',
    context: 'com uso discreto da faixa protetora noturna',
  },
  {
    id: 'planning',
    value: 100,
    suffix: '%',
    label: 'Planejamento individual',
    context: 'análise milimétrica de ângulos e simetria facial',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'otoplastia-primaria',
    number: '01.',
    category: 'correcao',
    categoryLabel: 'Correção Estrutural',
    title: 'Otoplastia Estética Primária',
    summary:
      'Modelagem delicada da cartilagem auricular para suavizar a projeção e devolver proporção natural ao perfil, com incisão oculta no sulco posterior.',
    duration: '50 a 70 minutos',
    recovery: 'Retorno social em 5 a 7 dias',
    highlights: [
      'Preservação completa das curvas naturais da orelha',
      'Sutura interna de alta estabilidade e cicatriz discreta',
      'Anestesia local com conforto assistido e alta no mesmo dia',
    ],
    image: consultationSuiteImg,
    imageAlt:
      'Sala de avaliação acolhedora da Clínica de Otoplastia com iluminação natural e arquitetura serena',
  },
  {
    id: 'otoplastia-minimamente-invasiva',
    number: '02.',
    category: 'correcao',
    categoryLabel: 'Técnica Suave',
    title: 'Otoplastia Minimamente Invasiva',
    summary:
      'Indicada para assimetrias sutis e definição da anti-hélice com mínima manipulação tecidual, menor edema e recuperação ainda mais rápida.',
    duration: '35 a 45 minutos',
    recovery: 'Retorno social em 3 a 5 dias',
    highlights: [
      'Microacessos direcionados sem cortes extensos',
      'Alinhamento progressivo respeitando a elasticidade da cartilagem',
      'Ideal para quem busca discrição máxima no pós-operatório',
    ],
  },
  {
    id: 'lobuloplastia-contorno',
    number: '03.',
    category: 'contorno',
    categoryLabel: 'Contorno & Lóbulo',
    title: 'Lóbuloplastia e Rejuvenescimento Auricular',
    summary:
      'Reconstrução precisa de lóbulos fendidos por uso contínuo de brincos pesados, alargadores ou perda natural de sustentação ao longo dos anos.',
    duration: '30 a 40 minutos',
    recovery: 'Retorno imediato às atividades leves',
    highlights: [
      'Fechamento estético com alinhamento milimétrico da borda',
      'Restabelecimento do contorno para novo uso seguro de joias',
      'Possibilidade de associação com hidratação dérmica local',
    ],
    image: recoveryCareImg,
    imageAlt:
      'Protocolo de cuidados pós-procedimento com séruns calmantes e toalha de algodão sobre pedra natural',
  },
  {
    id: 'revisao-auricular',
    number: '04.',
    category: 'revisao',
    categoryLabel: 'Refinamento Secundário',
    title: 'Revisão e Refinamento Auricular',
    summary:
      'Avaliação especializada para pacientes que passaram por procedimentos prévios em outros locais e desejam harmonizar assimetrias residuais.',
    duration: '60 a 90 minutos',
    recovery: 'Acompanhamento próximo semanal',
    highlights: [
      'Mapeamento anatômico detalhado de cicatrizes e cartilagem',
      'Correção de hipercorreções ou recidivas pontuais',
      'Plano terapêutico honesto com expectativas realistas',
    ],
  },
];

export const PLANS: PlanItem[] = [
  {
    id: 'essencial',
    name: 'Protocolo Essencial',
    subtitle: 'Correção unilateral ou lóbuloplastia de precisão',
    investment: 'R$ 4.900',
    investmentNote: 'Valor referencial inicial sujeito à avaliação clínica',
    description:
      'Desenhado para demandas pontuais, como correção de apenas um lado ou reconstrução estética do lóbulo com retorno ágil.',
    includes: [
      'Consulta de planejamento anatômico e fotográfico',
      'Procedimento com anestesia local e equipe dedicada',
      'Kit inicial de curativos e faixa compressiva suave',
      'Dois retornos presenciais de acompanhamento',
    ],
    selectValue: 'Protocolo Essencial — Correção Pontual / Unilateral',
  },
  {
    id: 'harmonia-completa',
    name: 'Protocolo Harmonia Completa',
    subtitle: 'Otoplastia bilateral com acompanhamento integral',
    investment: 'R$ 7.400',
    investmentNote: 'Valor referencial inicial sujeito à avaliação clínica',
    featured: true,
    description:
      'Nosso cuidado mais procurado: simetria bilateral completa desenhada para respeitar a distância ideal entre orelha, têmpora e mandíbula.',
    includes: [
      'Planejamento facial bilateral em múltiplos ângulos',
      'Otoplastia estética completa com sutura de estabilidade',
      'Kit pós-procedimento com faixa respirável e cuidados tópicos',
      'Acompanhamento completo até a alta definitiva em 90 dias',
    ],
    selectValue: 'Protocolo Harmonia Completa — Otoplastia Bilateral',
  },
  {
    id: 'revisao-integral',
    name: 'Protocolo Revisão & Cuidado Integral',
    subtitle: 'Casos complexos, revisão secundária ou procedimentos combinados',
    investment: 'R$ 8.900',
    investmentNote: 'Valor referencial inicial sujeito à avaliação clínica',
    description:
      'Abordagem minuciosa para refinamento de cirurgias anteriores ou associação entre otoplastia estrutural e reconstrução de lóbulo.',
    includes: [
      'Estudo anatômico aprofundado de cartilagem prévia',
      'Tempo cirúrgico estendido para escultura delicada',
      'Assistência pós-operatória prioritária com canal direto',
      'Protocolo estendido de revisões e suporte cicatricial',
    ],
    selectValue: 'Protocolo Revisão & Cuidado Integral',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'mariana',
    name: 'Mariana Albuquerque',
    procedure: 'Otoplastia Bilateral · Protocolo Harmonia Completa',
    timeline: '6 meses após o procedimento',
    quote:
      'Passei mais de dez anos evitando prender o cabelo em eventos de trabalho. O cuidado desde a primeira conversa me deixou tranquila e o resultado ficou tão natural que até quem convive comigo só percebeu que eu estava mais confiante.',
  },
  {
    id: 'rafael',
    name: 'Rafael Mendonça',
    procedure: 'Otoplastia Minimamente Invasiva · Assimetria Unilateral',
    timeline: '4 meses após o procedimento',
    quote:
      'Eu tinha receio de ficar com aparência artificial ou esticada demais. Na avaliação, definimos milimetricamente o ângulo que combinava com meu rosto. Voltei a trabalhar em cinco dias com um pós muito mais leve do que eu imaginava.',
  },
  {
    id: 'camila',
    name: 'Camila Ferreira Tavares',
    procedure: 'Lóbuloplastia + Refinamento de Contorno',
    timeline: '3 meses após o procedimento',
    quote:
      'Meus lóbulos estavam bem abertos pelo uso de brincos pesados e isso me incomodava nas fotos. A reconstrução foi rápida, sem dor e hoje voltei a usar minhas peças pequenas com total segurança.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-dor',
    question: 'O procedimento é doloroso e exige internação hospitalar?',
    answer:
      'Não. Na grande maioria dos casos, a otoplastia é realizada com anestesia local associada a conforto assistido, permitindo que você permaneça relaxado durante todo o processo e retorne para casa no mesmo dia, sem necessidade de internação prolongada.',
  },
  {
    id: 'faq-cicatriz',
    question: 'A cicatriz fica visível após a recuperação completa?',
    answer:
      'A incisão é planejada cuidadosamente na dobra natural atrás da orelha. Com a maturação tecidual e os cuidados orientados pela equipe, a linha cicatricial torna-se praticamente imperceptível mesmo com cabelos curtos ou presos.',
  },
  {
    id: 'faq-retorno',
    question: 'Em quanto tempo posso retornar ao trabalho e aos treinos?',
    answer:
      'Atividades leves de escritório costumam ser retomadas entre 5 e 7 dias. Exercícios físicos mais intensos ou esportes de contato são liberados gradualmente após 3 a 4 semanas, sempre acompanhando a evolução individual de cada paciente.',
  },
];
