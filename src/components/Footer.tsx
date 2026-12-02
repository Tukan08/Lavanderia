import React from 'react';
import { PageType } from '../types';

interface FooterProps {
  onNavigate: (page: PageType, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="no-print w-full mt-10 border-t border-primary-fixed/70 bg-surface-container-low text-on-surface-variant">
      <div className="max-w-[1160px] mx-auto px-5 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[13px]">
        <div className="text-center md:text-left">
          <strong className="text-primary font-bold">Lavandería Las Danis</strong> · Frescura, Cuidado y Suavidad Textil
          <div className="text-[12px] text-on-surface-variant/80 mt-0.5">
            Av. Insurgentes Sur 450, Col. Roma Sur, CDMX · Tel / WhatsApp: +52 735 379 7626 · Lun–Vie 08:00–20:30, Sáb 09:00–15:00
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 text-[12px] font-semibold">
          <button
            type="button"
            onClick={() => onNavigate('inicio')}
            className="hover:text-primary transition-colors"
          >
            Menú Principal
          </button>
          <span className="text-primary-fixed-dim">•</span>
          <button
            type="button"
            onClick={() => onNavigate('servicios')}
            className="hover:text-primary transition-colors"
          >
            Servicios
          </button>
          <span className="text-primary-fixed-dim">•</span>
          <button
            type="button"
            onClick={() => onNavigate('agendar')}
            className="hover:text-primary transition-colors"
          >
            Agendar
          </button>
          <span className="text-primary-fixed-dim">•</span>
          <button
            type="button"
            onClick={() => onNavigate('rastreo')}
            className="hover:text-primary transition-colors"
          >
            Rastreo
          </button>
        </div>
      </div>
    </footer>
  );
};
