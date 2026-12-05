import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowUpRight } from 'lucide-react';

interface NavLinkItem {
  label: string;
  href: string;
}

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  links: NavLinkItem[];
  onContactClick: () => void;
}

export function MobileDrawer({
  open,
  onClose,
  links,
  onContactClick,
}: MobileDrawerProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const handleNavigate = (href: string) => {
    onClose();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-surface-deep/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-xs bg-background border-l border-border p-6 flex flex-col justify-between shadow-glass"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-border">
                <span className="font-display text-2xl font-semibold tracking-tight text-foreground">
                  Clínica de Otoplastia
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar menu"
                  className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border border-border text-foreground hover:bg-surface-ice transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav aria-label="Navegação principal móvel" className="mt-8 flex flex-col gap-2">
                {links.map((link, index) => (
                  <button
                    key={link.href}
                    type="button"
                    onClick={() => handleNavigate(link.href)}
                    className="w-full text-left flex items-center justify-between py-3.5 px-3 rounded-lg text-base font-medium text-foreground hover:bg-surface-ice hover:text-primary-deep transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-xs text-foreground-muted tabular-nums">
                        0{index + 1}.
                      </span>
                      <span>{link.label}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-foreground-muted" />
                  </button>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-border">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onContactClick();
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg bg-primary-deep text-ice font-medium text-sm hover:bg-primary-hover transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
              >
                Entrar em contato
              </button>
              <p className="mt-3 text-xs text-foreground-muted text-center">
                Atendimento humanizado com agendamento online.
              </p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
