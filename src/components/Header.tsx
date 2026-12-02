import React from 'react';
import { PageType } from '../types';

interface HeaderProps {
  currentPage: PageType;
  onNavigate: (page: PageType, sectionId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const isCmiPerspective =
    currentPage === 'cmi-financiera' ||
    currentPage === 'cmi-clientes' ||
    currentPage === 'cmi-procesos' ||
    currentPage === 'cmi-aprendizaje';

  return (
    <header className="no-print w-full bg-[#493b7e] text-white shadow-md">
      <div className="max-w-[1200px] mx-auto px-[5%] py-3.5 flex items-center justify-between gap-4 flex-wrap">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="flex items-center gap-3 text-left text-white hover:opacity-95 transition-opacity"
        >
          <span className="w-[46px] h-[42px] border-2 border-white rounded-[6px] grid place-items-center font-bold text-base tracking-wider bg-white/10 overflow-hidden shrink-0">
            LD
          </span>
          <span>
            <b className="block text-[20px] sm:text-[22px] tracking-[1px] leading-tight">
              LAVANDERÍA LAS DANIS
            </b>
            <small className="block text-[10px] tracking-[2px] mt-0.5 text-white/85 uppercase">
              Frescura y cuidado textil
            </small>
          </span>
        </button>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {currentPage === 'inicio' ? (
            <>
              <span className="hidden md:inline-block text-[13px] text-white/85 mr-2">
                Sistema de gestión y servicios
              </span>
              <button
                type="button"
                onClick={() => onNavigate('agendar')}
                className="bg-[#55b98b] hover:bg-[#46a378] text-[#123322] font-bold text-sm px-3.5 py-2 rounded-[6px] transition-colors"
              >
                🧺 Agendar
              </button>
              <button
                type="button"
                onClick={() => onNavigate('rastreo')}
                className="bg-[#8bd3b5] hover:bg-[#74c4a2] text-[#123322] font-bold text-sm px-3.5 py-2 rounded-[6px] transition-colors"
              >
                🔎 Rastrear
              </button>
              <button
                type="button"
                onClick={() => onNavigate('admin')}
                className="bg-white/15 hover:bg-white/25 text-white font-bold text-sm px-3 py-2 rounded-[6px] border border-white/25 transition-colors"
                title="Panel de Administrador"
              >
                ⚙ Admin
              </button>
            </>
          ) : (
            <>
              {isCmiPerspective && (
                <button
                  type="button"
                  onClick={() => onNavigate('cmi')}
                  className="bg-[#55b98b] hover:bg-[#46a378] text-[#123322] font-bold text-sm px-4 py-2.5 rounded-[6px] transition-colors"
                >
                  🫧 Regresar a CMI
                </button>
              )}
              <button
                type="button"
                onClick={() => onNavigate('inicio')}
                className="bg-[#8bd3b5] hover:bg-[#74c4a2] text-[#123322] font-bold text-sm px-4 py-2.5 rounded-[6px] transition-colors"
              >
                🫧 {isCmiPerspective ? 'Inicio' : 'Regresar'}
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
