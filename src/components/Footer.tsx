import React from 'react';

const FOOTER_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Planos', href: '#planos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface-deep text-ice border-t border-border-deep">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-border-deep">
          <div className="md:col-span-6 space-y-3">
            <a
              href="#inicio"
              className="font-display text-3xl font-medium tracking-tight text-ice inline-block"
            >
              Clínica de Otoplastia
            </a>
            <p className="text-sm text-ice-muted max-w-md leading-relaxed">
              Cuidado especializado em otoplastia e harmonia auricular com
              planejamento individualizado, técnica refinada e acompanhamento
              humano.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
              Navegação
            </p>
            <ul className="space-y-2.5 text-sm text-ice-muted">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-ice transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
              Atendimento
            </p>
            <p className="text-sm text-ice-muted leading-relaxed">
              Agendamento online disponível para avaliação inicial e orientação
              personalizada sobre protocolos auriculares.
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ice-muted">
          <p>© {year} Clínica de Otoplastia. Todos os direitos reservados.</p>
          <p>
            Conteúdo informativo. Procedimentos sujeitos à avaliação médica
            presencial individualizada.
          </p>
        </div>
      </div>
    </footer>
  );
}
