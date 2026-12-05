import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Send,
} from 'lucide-react';
import { FAQS, PLANS, SERVICES } from '../data/clinicData';

interface ContactSchedulerProps {
  selectedOption: string;
  onOptionChange: (value: string) => void;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  preferredDate?: string;
}

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  ...PLANS.map((p) => p.selectValue),
];

const PERIOD_OPTIONS = ['Manhã', 'Tarde', 'Fim de tarde'] as const;

function formatBrazilianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function ContactScheduler({
  selectedOption,
  onOptionChange,
  nameInputRef,
}: ContactSchedulerProps) {
  const todayIso = new Date().toISOString().split('T')[0];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredPeriod, setPreferredPeriod] =
    useState<(typeof PERIOD_OPTIONS)[number]>('Manhã');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedProtocol, setSubmittedProtocol] = useState<string | null>(
    null
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  useEffect(() => {
    if (selectedOption && submittedProtocol) {
      setSubmittedProtocol(null);
    }
  }, [selectedOption, submittedProtocol]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (name.trim().length < 3) {
      nextErrors.name = 'Informe seu nome completo para registrarmos a solicitação.';
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 11) {
      nextErrors.phone = 'Informe um número de WhatsApp ou telefone com DDD.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'Digite um endereço de e-mail válido.';
    }

    if (!preferredDate) {
      nextErrors.preferredDate = 'Selecione uma data de preferência para a avaliação.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    const code = `OTO-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedProtocol(code);
  };

  const handleReset = () => {
    setSubmittedProtocol(null);
    setName('');
    setPhone('');
    setEmail('');
    setPreferredDate('');
    setNotes('');
    setErrors({});
  };

  return (
    <section
      id="contato"
      className="relative bg-background bg-grain py-20 sm:py-28 border-t border-border"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Coluna esquerda: Orientação acolhedora + FAQ rápido */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-deep">
                Contato &amp; Agendamento Online
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.025em] leading-[1.03] text-foreground [text-wrap:balance]">
                Reserve sua avaliação com tranquilidade.
              </h2>
              <p className="text-base text-foreground-muted leading-relaxed">
                Preencha seus dados e escolha a janela de atendimento mais
                confortável para você. Nossa equipe entra em contato diretamente
                pelo seu canal preferido para confirmar todos os detalhes.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-surface-ice border border-border space-y-4">
              <h3 className="font-display text-2xl font-medium text-foreground">
                Como funciona o agendamento online
              </h3>
              <ol className="space-y-3 text-sm text-foreground-muted">
                <li className="flex gap-3">
                  <span className="font-bold text-primary-deep tabular-nums">
                    01.
                  </span>
                  <span>
                    Selecione o procedimento ou protocolo que melhor representa o
                    seu objetivo.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary-deep tabular-nums">
                    02.
                  </span>
                  <span>
                    Indique a data e o turno ideais para sua conversa de
                    avaliação.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary-deep tabular-nums">
                    03.
                  </span>
                  <span>
                    Receba a confirmação personalizada com orientações iniciais
                    sem compromisso.
                  </span>
                </li>
              </ol>
            </div>

            {/* Perguntas frequentes interativas */}
            <div className="space-y-3">
              <h3 className="font-display text-2xl font-medium text-foreground">
                Dúvidas comuns antes da consulta
              </h3>
              <div className="divide-y divide-border border border-border rounded-2xl bg-surface-ice overflow-hidden">
                {FAQS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 text-sm font-bold text-foreground hover:bg-background/60 transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-primary-deep shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22, ease: 'easeOut' }}
                            className="overflow-hidden"
                          >
                            <p className="px-5 pb-4 text-sm text-foreground-muted leading-relaxed">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Coluna direita: Formulário interativo de agendamento */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-7 glass-light border border-border rounded-2xl p-6 sm:p-9 shadow-card"
          >
            {submittedProtocol ? (
              <div
                role="status"
                aria-live="polite"
                className="py-8 space-y-6"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-soft text-primary-deep flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary-deep tabular-nums">
                    Solicitação registrada · Protocolo {submittedProtocol}
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl font-medium text-foreground">
                    Obrigado, {name.split(' ')[0]}. Recebemos seu agendamento.
                  </h3>
                  <p className="text-sm sm:text-base text-foreground-muted leading-relaxed">
                    Nossa equipe de acolhimento entrará em contato pelo número{' '}
                    <strong className="text-foreground">{phone}</strong> e pelo
                    e-mail <strong className="text-foreground">{email}</strong>{' '}
                    para confirmar sua avaliação.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-surface-ice border border-border grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-xs text-foreground-muted block">
                      Procedimento / Protocolo
                    </span>
                    <span className="font-bold text-foreground">
                      {selectedOption}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-foreground-muted block">
                      Janela desejada
                    </span>
                    <span className="font-bold text-foreground tabular-nums">
                      {preferredDate.split('-').reverse().join('/')} ·{' '}
                      {preferredPeriod}
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-border-strong text-xs font-bold text-foreground hover:bg-surface-ice transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    Realizar nova solicitação
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="pb-5 border-b border-border flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-3xl font-medium text-foreground">
                      Solicitar Avaliação Personalizada
                    </h3>
                    <p className="text-sm text-foreground-muted">
                      Atendimento reservado e sigiloso conforme LGPD.
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="booking-service"
                    className="block text-xs font-bold uppercase tracking-[0.1em] text-foreground"
                  >
                    Procedimento ou protocolo de interesse
                  </label>
                  <select
                    id="booking-service"
                    value={selectedOption}
                    onChange={(e) => onOptionChange(e.target.value)}
                    className="w-full rounded-lg border border-border-strong bg-surface-ice px-4 py-3 text-sm text-foreground min-h-[48px] focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-bold uppercase tracking-[0.1em] text-foreground"
                    >
                      Nome completo
                    </label>
                    <input
                      ref={nameInputRef}
                      id="booking-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Ex.: Mariana Albuquerque"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      className="w-full rounded-lg border border-border-strong bg-surface-ice px-4 py-3 text-sm text-foreground placeholder:text-foreground-muted/70 min-h-[48px] focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    {errors.name && (
                      <p role="alert" className="text-xs font-medium text-danger">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-bold uppercase tracking-[0.1em] text-foreground"
                    >
                      WhatsApp ou Telefone
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="(11) 99999-9999"
                      value={phone}
                      onChange={(e) => {
                        setPhone(formatBrazilianPhone(e.target.value));
                        if (errors.phone) {
                          setErrors({ ...errors, phone: undefined });
                        }
                      }}
                      className="w-full rounded-lg border border-border-strong bg-surface-ice px-4 py-3 text-sm text-foreground placeholder:text-foreground-muted/70 min-h-[48px] tabular-nums focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    {errors.phone && (
                      <p role="alert" className="text-xs font-medium text-danger">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label
                      htmlFor="booking-email"
                      className="block text-xs font-bold uppercase tracking-[0.1em] text-foreground"
                    >
                      E-mail
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      autoComplete="email"
                      placeholder="voce@exemplo.com.br"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) {
                          setErrors({ ...errors, email: undefined });
                        }
                      }}
                      className="w-full rounded-lg border border-border-strong bg-surface-ice px-4 py-3 text-sm text-foreground placeholder:text-foreground-muted/70 min-h-[48px] focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    {errors.email && (
                      <p role="alert" className="text-xs font-medium text-danger">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="booking-date"
                      className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-foreground"
                    >
                      <Calendar className="w-3.5 h-3.5 text-primary-deep" />
                      <span>Data preferida</span>
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      min={todayIso}
                      value={preferredDate}
                      onChange={(e) => {
                        setPreferredDate(e.target.value);
                        if (errors.preferredDate) {
                          setErrors({ ...errors, preferredDate: undefined });
                        }
                      }}
                      className="w-full rounded-lg border border-border-strong bg-surface-ice px-4 py-3 text-sm text-foreground min-h-[48px] tabular-nums focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    {errors.preferredDate && (
                      <p role="alert" className="text-xs font-medium text-danger">
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-foreground">
                    <Clock className="w-3.5 h-3.5 text-primary-deep" />
                    <span>Turno de preferência</span>
                  </span>
                  <div className="grid grid-cols-3 gap-2.5">
                    {PERIOD_OPTIONS.map((period) => {
                      const active = preferredPeriod === period;
                      return (
                        <button
                          key={period}
                          type="button"
                          onClick={() => setPreferredPeriod(period)}
                          className={`py-2.5 px-3 rounded-lg text-xs font-bold border transition-colors min-h-[44px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                            active
                              ? 'bg-primary-deep text-ice border-primary-deep'
                              : 'bg-surface-ice text-foreground-muted border-border-strong hover:text-foreground'
                          }`}
                        >
                          {period}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-bold uppercase tracking-[0.1em] text-foreground"
                  >
                    Conte brevemente o que gostaria de cuidar (opcional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    placeholder="Ex.: Gostaria de tirar dúvidas sobre o tempo de recuperação..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full rounded-lg border border-border-strong bg-surface-ice px-4 py-3 text-sm text-foreground placeholder:text-foreground-muted/70 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-primary-deep text-ice text-sm font-bold tracking-wide hover:bg-primary-hover transition-colors whitespace-nowrap min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span>Entrar em contato</span>
                    <Send className="w-4 h-4" />
                  </button>
                  <p className="text-xs text-foreground-muted">
                    Sem compromisso. Seus dados são usados apenas para retorno
                    da clínica.
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
