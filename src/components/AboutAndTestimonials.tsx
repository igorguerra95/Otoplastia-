import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Compass, HeartHandshake, Sparkles } from 'lucide-react';
import aboutPortraitImg from '../assets/images/about_profile_harmony_1796492095140.jpg';
import { TESTIMONIALS } from '../data/clinicData';

interface AboutAndTestimonialsProps {
  onContactClick: () => void;
}

const PILLARS = [
  {
    icon: Compass,
    title: 'Proporção desenhada para o seu rosto',
    description:
      'Não trabalhamos com ângulos padronizados. Avaliamos largura craniana, linha da mandíbula e curvatura natural da cartilagem antes de qualquer definição.',
  },
  {
    icon: HeartHandshake,
    title: 'Acolhimento humano em cada etapa',
    description:
      'Da primeira conversa ao retorno final, você sabe exatamente o que esperar de cada dia de recuperação, com canal direto e orientações claras.',
  },
  {
    icon: Sparkles,
    title: 'Conforto cirúrgico e recuperação leve',
    description:
      'Protocolo ambulatorial com anestesia local assistida, ambiente sereno e cuidado cicatricial pensado para preservar a naturalidade do toque e do perfil.',
  },
];

export function AboutAndTestimonials({
  onContactClick,
}: AboutAndTestimonialsProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section
      id="sobre"
      className="relative bg-surface-ice py-20 sm:py-28 border-t border-border"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-20 sm:space-y-24">
        {/* Bloco editorial Sobre */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative flex-1 min-h-[380px] sm:min-h-[460px] rounded-2xl overflow-hidden border border-border shadow-card bg-background">
              {!portraitFailed ? (
                <img
                  src={aboutPortraitImg}
                  alt="Retrato de paciente sorrindo com cabelo preso evidenciando harmonia auricular natural"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className="w-full h-full lg:h-full object-cover object-center"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="w-full h-full flex items-center justify-center p-8 bg-gradient-to-br from-background to-primary-soft/50"
                >
                  <span className="font-display text-3xl text-foreground-muted text-center">
                    Harmonia &amp; Naturalidade
                  </span>
                </div>
              )}
            </div>
            <p className="mt-3 text-xs text-foreground-muted flex items-center gap-2">
              <span>Clínica de Otoplastia</span>
              <span aria-hidden="true">·</span>
              <span>Resultados que preservam a identidade facial</span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-deep">
                Sobre a Clínica
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.025em] leading-[1.03] text-foreground [text-wrap:balance]">
                Quando o detalhe certo devolve leveza ao cotidiano.
              </h2>
              <p className="text-base sm:text-lg text-foreground-muted leading-relaxed">
                A Clínica de Otoplastia nasceu com um propósito específico: unir
                rigor técnico em cirurgia e estética auricular a um atendimento
                gentil, transparente e livre de pressa. Acreditamos que um bom
                resultado não chama atenção pelo procedimento — ele devolve a
                vontade simples de prender o cabelo, tirar fotos de perfil e
                escolher qualquer corte sem insegurança.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 pt-2">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="p-5 sm:p-6 rounded-xl bg-background border border-border flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary-soft text-primary-deep flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display text-2xl font-medium text-foreground">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-foreground-muted leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-primary-deep text-ice text-sm font-bold tracking-wide hover:bg-primary-hover transition-colors whitespace-nowrap min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>Entrar em contato</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Bloco Adjacente de Depoimentos (Prova Social) */}
        <div className="pt-16 border-t border-border">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10"
          >
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-deep">
                Histórias Reais de Pacientes
              </p>
              <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.02em] text-foreground [text-wrap:balance]">
                A tranquilidade vivida por quem escolheu cuidar de si.
              </h3>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-foreground-muted">
                Relatos com contexto completo de procedimento e evolução após o
                acompanhamento clínico.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {TESTIMONIALS.map((item, index) => (
              <motion.blockquote
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: 'easeOut',
                }}
                whileHover={{ y: -4 }}
                className="bg-background border border-border rounded-2xl p-6 sm:p-7 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between"
              >
                <p className="text-sm sm:text-base text-foreground leading-relaxed">
                  “{item.quote}”
                </p>

                <footer className="mt-6 pt-5 border-t border-border/80 space-y-1">
                  <cite className="not-italic font-display text-2xl font-medium text-foreground block">
                    {item.name}
                  </cite>
                  <p className="text-xs text-primary-deep font-bold">
                    {item.procedure}
                  </p>
                  <p className="text-xs text-foreground-muted">{item.timeline}</p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
