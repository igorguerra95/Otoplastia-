import React from 'react';
import { MessageCircle } from 'lucide-react';

interface FloatingContactButtonProps {
  onClick: () => void;
}

export function FloatingContactButton({ onClick }: FloatingContactButtonProps) {
  return (
    <div className="fixed bottom-5 right-5 z-40">
      <button
        type="button"
        onClick={onClick}
        aria-label="Entrar em contato via atendimento online"
        className="group relative inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-primary-deep text-ice shadow-glass border border-primary/40 hover:bg-primary-hover transition-all duration-200 min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-primary/50 animate-ping opacity-30 pointer-events-none"
        />
        <MessageCircle className="w-5 h-5 shrink-0 relative z-10" />
        <span className="text-xs font-bold tracking-wide whitespace-nowrap relative z-10 hidden sm:inline">
          Entrar em contato
        </span>
      </button>
    </div>
  );
}
