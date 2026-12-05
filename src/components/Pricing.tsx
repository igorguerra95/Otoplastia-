import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { PLANS } from '../data/clinicData';

interface PricingProps {
  onSelectPlan: (planValue: string) => void;
}

export function Pricing({ onSelectPlan }: PricingProps) {
  return (
    <section
      id="planos"
      className="relative bg-surface-deep text-ice py-20 sm:py-28 overflow-hidden"
    >
      {/* Brilho atmosférico sutil em Azul Oceano */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 w-[520px] h-[520px] rounded-full bg-primary/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 left-0 w-[460px] h-[460px] rounded-full bg-primary-deep/15 blur-[120px]"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-border-deep"
        >
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
              Transparência &amp; Protocolos
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.025em] leading-[1.02] text-ice [text-wrap:balance]">
              Três caminhos claros para o seu cuidado auricular.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base text-ice-muted leading-relaxed">
              Todos os protocolos contemplam consulta de planejamento, equipe
              especializada, materiais cirúrgicos de padrão hospitalar e retornos
              acompanhados de perto.
            </p>
          </div>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {PLANS.map((plan, index) => (
            <motion.article
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
                ease: 'easeOut',
              }}
              whileHover={{ y: -4 }}
              className={`rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                plan.featured
                  ? 'glass-deep border border-primary/55 shadow-glass bg-gradient-to-b from-surface-deep-elevated/95 to-surface-deep/95'
                  : 'glass-deep border border-border-deep hover:border-ice/30'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-ice-muted font-medium">
                    0{index + 1}. Protocolo Clínico
                  </span>
                  {plan.featured && (
                    <span className="text-primary font-bold tracking-wide">
                      Mais procurado
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-3xl font-medium text-ice tracking-tight">
                  {plan.name}
                </h3>
                <p className="mt-1.5 text-sm text-ice-muted">{plan.subtitle}</p>

                <div className="mt-6 pt-6 border-t border-border-deep">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs uppercase tracking-[0.12em] text-ice-muted">
                      A partir de
                    </span>
                    <span className="font-display text-4xl sm:text-5xl font-semibold text-ice tabular-nums tracking-tight">
                      {plan.investment}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-ice-muted">
                    {plan.investmentNote}
                  </p>
                </div>

                <p className="mt-5 text-sm text-ice-muted leading-relaxed">
                  {plan.description}
                </p>

                <ul className="mt-6 space-y-3 pt-6 border-t border-border-deep">
                  {plan.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ice"
                    >
                      <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-border-deep">
                <button
                  type="button"
                  onClick={() => onSelectPlan(plan.selectValue)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-xs font-bold tracking-wide transition-colors whitespace-nowrap min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    plan.featured
                      ? 'bg-primary-deep text-ice hover:bg-primary-hover'
                      : 'border border-ice/25 text-ice hover:bg-ice/10'
                  }`}
                >
                  <span>Entrar em contato</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
