import React from 'react';
import { PageType } from '../types';

interface HomePageProps {
  onNavigate: (page: PageType, sectionId?: string) => void;
}

const LEFT_BTN_CLASS =
  'bg-primary-fixed/85 hover:bg-primary-fixed-dim border border-primary-fixed-dim rounded-2xl px-4 py-4 text-center text-on-primary-fixed font-bold text-[15px] min-h-[68px] flex items-center justify-center gap-2 transition-all duration-150 hover:-translate-y-0.5 shadow-sm cursor-pointer';

const RIGHT_BTN_CLASS =
  'bg-secondary-fixed/85 hover:bg-secondary-fixed-dim border border-secondary-fixed-dim rounded-2xl px-4 py-4 text-center text-on-secondary-fixed font-bold text-[15px] min-h-[68px] flex items-center justify-center gap-2 transition-all duration-150 hover:-translate-y-0.5 shadow-sm cursor-pointer';

const SERVICE_BTN_CLASS =
  'bg-pink-100/80 hover:bg-pink-200/85 border border-pink-200 rounded-2xl px-3 py-3.5 text-center text-pink-950 font-bold text-[13.5px] min-h-[58px] flex items-center justify-center gap-1.5 transition-all duration-150 hover:-translate-y-0.5 shadow-sm cursor-pointer';

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-[1160px] mx-auto my-7 px-4 space-y-6">
      {/* Panel Principal Pastel: Lila, Azul Celeste y Rosa Pastel */}
      <section className="bg-surface-container-lowest rounded-[2rem] p-5 sm:p-8 shadow-[0_8px_30px_rgba(90,69,203,0.08)] border border-primary-fixed/70">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.45fr_1fr] gap-5 items-center">
          {/* Columna Izquierda (Lila Pastel) */}
          <nav className="grid gap-3" aria-label="Información institucional">
            <button type="button" onClick={() => onNavigate('mision')} className={LEFT_BTN_CLASS}>
              <span className="material-symbols-outlined text-xl text-primary">bubble_chart</span>
              <span>MISIÓN</span>
            </button>
            <button type="button" onClick={() => onNavigate('vision')} className={LEFT_BTN_CLASS}>
              <span className="material-symbols-outlined text-xl text-primary">visibility</span>
              <span>VISIÓN</span>
            </button>
            <button type="button" onClick={() => onNavigate('valores')} className={LEFT_BTN_CLASS}>
              <span className="material-symbols-outlined text-xl text-primary">favorite</span>
              <span>VALORES</span>
            </button>
            <button type="button" onClick={() => onNavigate('cmi')} className={LEFT_BTN_CLASS}>
              <span className="material-symbols-outlined text-xl text-primary">dashboard</span>
              <span>CMI</span>
            </button>
          </nav>

          {/* Centro: Tarjeta de Marca */}
          <div className="bg-gradient-to-br from-primary-fixed/60 via-pink-50/80 to-secondary-fixed/70 border-4 border-white rounded-[1.75rem] min-h-[290px] flex flex-col items-center justify-center text-center p-6 shadow-inner">
            <img
              src="/img/Logo.jpeg"
              alt="Logotipo Lavandería Las Danis"
              className="w-40 h-40 object-contain rounded-2xl shadow-md bg-white p-1.5 mb-3.5"
            />
            <h1 className="text-[24px] sm:text-[28px] font-extrabold text-primary tracking-tight leading-tight m-0">
              Lavandería Las Danis
            </h1>
            <p className="text-[13.5px] text-on-surface-variant mt-1.5 font-medium max-w-xs">
              Frescura, cuidado y suavidad para tus prendas favoritas
            </p>
          </div>

          {/* Columna Derecha (Azul Celeste Pastel) */}
          <nav className="grid gap-3" aria-label="Herramientas de calidad y estrategia">
            <button type="button" onClick={() => onNavigate('afinidad')} className={RIGHT_BTN_CLASS}>
              <span className="material-symbols-outlined text-xl text-secondary">workspaces</span>
              <span>DIAGRAMA AFINIDAD</span>
            </button>
            <button type="button" onClick={() => onNavigate('foda')} className={RIGHT_BTN_CLASS}>
              <span className="material-symbols-outlined text-xl text-secondary">grid_view</span>
              <span>FODA / CAME</span>
            </button>
            <button type="button" onClick={() => onNavigate('mapa')} className={RIGHT_BTN_CLASS}>
              <span className="material-symbols-outlined text-xl text-secondary">account_tree</span>
              <span>MAPA ESTRATÉGICO</span>
            </button>
            <button type="button" onClick={() => onNavigate('kpis')} className={RIGHT_BTN_CLASS}>
              <span className="material-symbols-outlined text-xl text-secondary">monitoring</span>
              <span>INDICADORES (KPI)</span>
            </button>
          </nav>
        </div>

        {/* Fila inferior: Servicios y Operación (Rosa Pastel) */}
        <div className="mt-7 pt-6 border-t border-primary-fixed/60">
          <h2 className="text-center text-primary font-bold text-[13px] uppercase tracking-[1.5px] mb-3.5">
            Servicios, Atención y Operación en Línea
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            <button type="button" onClick={() => onNavigate('nosotros')} className={SERVICE_BTN_CLASS}>
              <span className="material-symbols-outlined text-lg text-pink-700">storefront</span>
              <span>Quiénes Somos</span>
            </button>
            <button type="button" onClick={() => onNavigate('servicios')} className={SERVICE_BTN_CLASS}>
              <span className="material-symbols-outlined text-lg text-pink-700">checkroom</span>
              <span>Servicios y Precios</span>
            </button>
            <button type="button" onClick={() => onNavigate('agendar')} className={SERVICE_BTN_CLASS}>
              <span className="material-symbols-outlined text-lg text-pink-700">local_shipping</span>
              <span>Agendar Recogida</span>
            </button>
            <button type="button" onClick={() => onNavigate('rastreo')} className={SERVICE_BTN_CLASS}>
              <span className="material-symbols-outlined text-lg text-pink-700">travel_explore</span>
              <span>Rastrear Pedido</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className={`${SERVICE_BTN_CLASS} col-span-2 sm:col-span-1`}
            >
              <span className="material-symbols-outlined text-lg text-pink-700">admin_panel_settings</span>
              <span>Panel Admin</span>
            </button>
          </div>
        </div>
      </section>

      {/* Tarjeta inferior de bienvenida */}
      <section className="bg-surface-container-low rounded-[1.5rem] p-6 border border-primary-fixed/60 shadow-sm">
        <h2 className="text-primary font-bold text-[20px] m-0 mb-2">
          Bienvenido a Lavandería Las Danis
        </h2>
        <p className="text-on-surface-variant text-[15px] leading-relaxed mb-3.5">
          Selecciona cualquiera de las ventanas del menú principal para consultar la información institucional, herramientas estratégicas y de calidad, o gestionar servicios y recolecciones a domicilio.
        </p>
        <div className="flex flex-wrap gap-2">
          {[
            { label: 'Lavado por Kilo ($18/kg)', cls: 'bg-primary-fixed text-on-primary-fixed' },
            { label: 'Servicio Express 24h ($22/kg)', cls: 'bg-secondary-fixed text-on-secondary-fixed' },
            { label: 'Cobijas y Edredones', cls: 'bg-pink-100 text-pink-900' },
            { label: 'Tenis y Zapatos ($30/par)', cls: 'bg-primary-fixed text-on-primary-fixed' },
            { label: 'Peluches Hipoalergénicos', cls: 'bg-secondary-fixed text-on-secondary-fixed' },
            { label: 'Recogida a Domicilio Gratis', cls: 'bg-pink-100 text-pink-900' },
          ].map((tag) => (
            <span
              key={tag.label}
              className={`inline-block rounded-full px-3.5 py-1 text-[12px] font-semibold ${tag.cls}`}
            >
              {tag.label}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
};
