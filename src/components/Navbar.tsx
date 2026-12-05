import React, { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { MobileDrawer } from './MobileDrawer';

interface NavbarProps {
  onContactClick: () => void;
}

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Planos', href: '#planos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
];

export function Navbar({ onContactClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 h-16 transition-all duration-300 ${
          scrolled
            ? 'glass-light border-b border-border shadow-card'
            : 'bg-surface-deep/25 backdrop-blur-md border-b border-ice/10'
        }`}
      >
        <div className="max-w-[1280px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zona 1: Marca em linha única */}
          <a
            href="#inicio"
            className={`font-display text-xl sm:text-2xl font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm ${
              scrolled ? 'text-foreground' : 'text-ice'
            }`}
          >
            Clínica de Otoplastia
          </a>

          {/* Zona 2: Links de navegação concisos em linha única */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-primary hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm ${
                  scrolled
                    ? 'text-foreground-muted hover:text-foreground'
                    : 'text-ice-muted hover:text-ice'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zona 3: Única ação primária + gatilho móvel */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onContactClick}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold tracking-wide rounded-lg bg-primary-deep text-ice hover:bg-primary-hover transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Entrar em contato
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu de navegação"
              className={`md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                scrolled
                  ? 'border-border text-foreground hover:bg-surface-ice'
                  : 'border-ice/25 text-ice hover:bg-ice/10'
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={NAV_LINKS}
        onContactClick={onContactClick}
      />
    </>
  );
}
