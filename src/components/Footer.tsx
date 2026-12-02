import React from 'react';
import { PageType } from '../types';

interface FooterProps {
  onNavigate: (page: PageType, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="no-print w-full mt-8 border-t border-[#dcd7ce] bg-[#eae6df] text-[#4c554f]">
      <div className="max-w-[1120px] mx-auto px-5 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[13px]">
        <div className="text-center md:text-left">
          <strong className="text-[#26332b]">Lavandería Las Danis</strong> · Frescura, Cuidado y Suavidad Textil
          <div className="text-[12px] text-[#6b726e] mt-0.5">
            Av. Insurgentes Sur 450, Col. Roma Sur, CDMX · Tel / WhatsApp: +52 735 379 7626 · Lun–Vie 08:00–20:30, Sáb 09:00–15:00
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 text-[12px] font-semibold">
          <button
            type="button"
            onClick={() => onNavigate('inicio')}
            className="hover:text-[#256f4e] underline-offset-2 hover:underline"
          >
            Menú Principal
          </button>
          <span>·</span>
          <button
            type="button"
            onClick={() => onNavigate('servicios')}
            className="hover:text-[#256f4e] underline-offset-2 hover:underline"
          >
            Servicios
          </button>
          <span>·</span>
          <button
            type="button"
            onClick={() => onNavigate('agendar')}
            className="hover:text-[#256f4e] underline-offset-2 hover:underline"
          >
            Agendar
          </button>
          <span>·</span>
          <button
            type="button"
            onClick={() => onNavigate('rastreo')}
            className="hover:text-[#256f4e] underline-offset-2 hover:underline"
          >
            Rastreo
          </button>
        </div>
      </div>
    </footer>
  );
};
