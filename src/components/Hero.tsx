import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import heroClinicImg from '../assets/images/hero_otoplastia_clinic_1796492094873.jpg';
import { HERO_METRICS } from '../data/clinicData';
import { AnimatedCounter } from './AnimatedCounter';

interface HeroProps {
  onContactClick: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
};

export function Hero({ onContactClick }: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-surface-deep pt-24 pb-10 sm:pb-12"
    >
      {/* Imagem de fundo arquitetônica com fallback elegante e scrim medido */}
      <div className="absolute inset-0 z-0">
        {!imgFailed ? (
          <img
            src={heroClinicImg}
            alt="Ambiente acolhedor e sereno da Clínica de Otoplastia com pedra natural e vidro translúcido azul oceano"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-[35%_center] scale-[1.02]"
          />
        ) : (
          <div
            aria-hidden="true"
            className="w-full h-full bg-gradient-to-br from-surface-deep via-surface-deep-elevated to-primary-deep/40"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-surface-deep/92 via-surface-deep/78 to-surface-deep/52"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-surface-deep via-transparent to-surface-deep/45"
        />
      </div>

      {/* Conteúdo principal do Hero */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-8 my-auto py-12 sm:py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end"
        >
          <div className="lg:col-span-9 space-y-6 sm:space-y-8">
            <motion.p
              variants={itemVariants}
              className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-ice-muted flex flex-wrap items-center gap-2.5"
            >
              <span>Otoplastia &amp; Harmonia Auricular</span>
              <span aria-hidden="true" className="text-primary">
                ·
              </span>
              <span>Planejamento Anatômico Individual</span>
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="font-display font-medium text-ice tracking-[-0.03em] leading-[0.96] [font-size:clamp(3rem,6.4vw,5.75rem)] max-w-4xl [text-wrap:balance]"
            >
              Simetria que devolve a liberdade de se olhar.
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-ice-muted max-w-xl leading-relaxed font-light"
            >
              Procedimentos auriculares pensados para respeitar a proporção única
              do seu rosto. Técnica refinada, acolhimento próximo e recuperação
              tranquila para você viver sem esconder o próprio perfil.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="pt-2 flex flex-wrap items-center gap-4 sm:gap-6"
            >
              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-primary-deep text-ice text-sm font-bold tracking-wide hover:bg-primary-hover transition-all duration-200 shadow-glass whitespace-nowrap shrink-0 min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>Entrar em contato</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#servicos"
                className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-ice hover:text-primary transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
              >
                <span>Conhecer os procedimentos</span>
                <ArrowDownRight className="w-4 h-4 text-primary" />
              </a>
            </motion.div>
          </div>

          <motion.div
            variants={itemVariants}
            className="lg:col-span-3 lg:pb-2 hidden lg:block"
          >
            <div className="glass-deep border border-ice/15 rounded-xl p-5 text-ice">
              <p className="text-xs uppercase tracking-[0.14em] text-primary font-bold">
                Avaliação Online
              </p>
              <p className="mt-2 font-display text-2xl leading-snug text-ice">
                Conversa inicial clara e sem pressa.
              </p>
              <p className="mt-2 text-xs text-ice-muted leading-relaxed">
                Escolha o horário de preferência e receba orientação direta da
                nossa equipe de acolhimento.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Faixa inferior de métricas animadas — linha dedicada de 4 colunas */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-8 mt-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.36, ease: 'easeOut' }}
          className="glass-deep border border-ice/15 rounded-2xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-ice/15"
        >
          {HERO_METRICS.map((metric, idx) => (
            <div
              key={metric.id}
              className={`p-5 sm:p-6 ${
                idx % 2 === 1 ? 'border-l border-ice/15 lg:border-l-0' : ''
              }`}
            >
              <div className="font-display text-3xl sm:text-4xl font-semibold text-ice tracking-tight">
                <AnimatedCounter
                  target={metric.value}
                  suffix={metric.suffix}
                />
              </div>
              <p className="mt-1.5 text-sm font-bold text-primary">
                {metric.label}
              </p>
              <p className="mt-0.5 text-xs text-ice-muted leading-snug">
                {metric.context}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
