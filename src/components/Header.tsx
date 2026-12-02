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
    <header className="no-print w-full bg-surface/90 backdrop-blur-xl border-b border-primary-fixed/80 shadow-[0_4px_20px_-2px_rgba(123,104,238,0.12)] sticky top-0 z-50">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4 flex-wrap">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="flex items-center gap-3 text-left hover:opacity-90 transition-opacity"
        >
          <img
            src="/img/Logo.jpeg"
            alt="Logotipo Lavandería Las Danis"
            className="h-11 w-11 object-contain rounded-xl shadow-sm bg-white p-0.5 border border-primary-fixed"
          />
          <div>
            <b className="block text-[18px] sm:text-[20px] font-extrabold text-primary tracking-tight leading-tight">
              Lavandería Las Danis
            </b>
            <small className="block text-[10px] tracking-[1.5px] text-secondary font-bold uppercase">
              Frescura y cuidado textil
            </small>
          </div>
        </button>

        {/* Right Actions */}
        <div className="flex items-center gap-2 flex-wrap">
          {currentPage === 'inicio' ? (
            <>
              <button
                type="button"
                onClick={() => onNavigate('agendar')}
                className="inline-flex items-center gap-1.5 bg-primary hover:bg-primary-container text-on-primary font-semibold text-sm px-4 py-2 rounded-full shadow-sm transition-all"
              >
                <span className="material-symbols-outlined text-base">local_laundry_service</span>
                <span>Agendar</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('rastreo')}
                className="inline-flex items-center gap-1.5 bg-secondary-fixed hover:bg-secondary-fixed-dim text-on-secondary-fixed font-semibold text-sm px-4 py-2 rounded-full transition-all"
              >
                <span className="material-symbols-outlined text-base">travel_explore</span>
                <span>Rastrear</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('admin')}
                className="inline-flex items-center gap-1 bg-pink-100 hover:bg-pink-200 text-pink-900 font-semibold text-sm px-3.5 py-2 rounded-full transition-all"
                title="Panel de Administrador"
              >
                <span className="material-symbols-outlined text-base">admin_panel_settings</span>
                <span>Admin</span>
              </button>
            </>
          ) : (
            <>
              {isCmiPerspective && (
                <button
                  type="button"
                  onClick={() => onNavigate('cmi')}
                  className="inline-flex items-center gap-1.5 bg-secondary-fixed hover:bg-secondary-fixed-dim text-on-secondary-fixed font-bold text-sm px-4 py-2 rounded-full transition-all"
                >
                  <span className="material-symbols-outlined text-base">arrow_back</span>
                  <span>Regresar a CMI</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onNavigate('inicio')}
                className="inline-flex items-center gap-1.5 bg-primary-fixed hover:bg-primary-fixed-dim text-primary font-bold text-sm px-4 py-2 rounded-full transition-all"
              >
                <span className="material-symbols-outlined text-base">home</span>
                <span>{isCmiPerspective ? 'Inicio' : 'Regresar al Menú'}</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
