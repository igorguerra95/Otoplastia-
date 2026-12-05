import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Clock, ShieldCheck } from 'lucide-react';
import { SERVICES } from '../data/clinicData';
import type { ServiceCategory } from '../types';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

const CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'todos', label: 'Todos os procedimentos' },
  { id: 'correcao', label: 'Correção Estrutural' },
  { id: 'contorno', label: 'Contorno & Lóbulo' },
  { id: 'revisao', label: 'Revisão' },
];

export function Services({ onSelectService }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('todos');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredServices =
    activeCategory === 'todos'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section
      id="servicos"
      className="relative bg-background bg-grain py-20 sm:py-28 border-t border-border"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Cabeçalho assimétrico da seção */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-border"
        >
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-deep">
              Especialidades Clínicas
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.025em] leading-[1.02] text-foreground [text-wrap:balance]">
              Precisão anatômica para resultados que parecem seus desde sempre.
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <p className="text-base text-foreground-muted leading-relaxed">
              Cada protocolo combina avaliação milimétrica das proporções faciais
              com técnicas conservadoras de modelagem da cartilagem, evitando
              aspecto rígido ou artificial.
            </p>

            {/* Controle segmentado interativo de categorias */}
            <div
              role="tablist"
              aria-label="Filtrar especialidades"
              className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-surface-ice border border-border"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category.id)}
                    className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isActive
                        ? 'bg-primary-deep text-ice shadow-card'
                        : 'text-foreground-muted hover:text-foreground hover:bg-background/70'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Grid Bento Assimétrico de 12 Colunas */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {filteredServices.map((service, index) => {
            const isWide =
              activeCategory === 'todos' ? index === 0 || index === 3 : index === 0;
            const colSpanClass = isWide ? 'lg:col-span-7' : 'lg:col-span-5';
            const hasPhoto = Boolean(service.image) && !failedImages[service.id];

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.07,
                  ease: 'easeOut',
                }}
                whileHover={{ y: -4 }}
                className={`${colSpanClass} group glass-light border border-border rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between`}
              >
                <div>
                  {service.image && (
                    <div className="relative aspect-[16/9] sm:aspect-[4/3] lg:aspect-[16/9] overflow-hidden bg-surface-ice border-b border-border">
                      {hasPhoto ? (
                        <img
                          src={service.image}
                          alt={service.imageAlt || service.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [service.id]: true,
                            }))
                          }
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div
                          aria-hidden="true"
                          className="w-full h-full flex items-center justify-center bg-gradient-to-br from-surface-ice to-primary-soft/60 p-6"
                        >
                          <span className="font-display text-2xl text-foreground-muted">
                            {service.title}
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="p-6 sm:p-8 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-foreground-muted">
                      <span className="font-bold text-primary-deep tracking-wide">
                        {service.number} {service.categoryLabel}
                      </span>
                      <span className="tabular-nums flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-primary-deep" />
                        <span>{service.duration}</span>
                      </span>
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-foreground leading-tight">
                        {service.title}
                      </h3>
                      <p className="text-sm sm:text-base text-foreground-muted leading-relaxed">
                        {service.summary}
                      </p>
                    </div>

                    <ul className="space-y-2.5 pt-2 border-t border-border/70">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-foreground"
                        >
                          <Check className="w-4 h-4 text-primary-deep shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-border/60 mt-auto">
                  <div className="flex items-center gap-2 text-xs text-foreground-muted">
                    <ShieldCheck className="w-4 h-4 text-primary-deep shrink-0" />
                    <span>{service.recovery}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary-deep text-ice text-xs font-bold tracking-wide hover:bg-primary-hover transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span>Entrar em contato</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
