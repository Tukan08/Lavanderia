import React from 'react';
import { PageType } from '../types';

interface HomePageProps {
  onNavigate: (page: PageType, sectionId?: string) => void;
}

const MENU_BTN_CLASS =
  'bg-[#55b98b] hover:bg-[#b8ebd2] border-2 border-[#256f4e] rounded-[7px] px-3 py-4 text-center text-[#133523] font-bold text-[15px] min-h-[70px] flex items-center justify-center transition-all duration-150 hover:-translate-y-0.5 shadow-sm cursor-pointer';

const SECONDARY_BTN_CLASS =
  'bg-[#dcecf0] hover:bg-[#c5e2ea] border-2 border-[#5b8c99] rounded-[7px] px-3 py-3.5 text-center text-[#1d3b45] font-bold text-[14px] min-h-[58px] flex items-center justify-center gap-1.5 transition-all duration-150 hover:-translate-y-0.5 shadow-sm cursor-pointer';

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-[1140px] mx-auto my-7 px-4 space-y-5">
      {/* Panel Principal estilo Bloquera MC adaptado a Lavandería Las Danis */}
      <section className="bg-white rounded-[12px] p-5 sm:p-8 shadow-[0_5px_20px_rgba(0,0,0,0.08)]">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.45fr_1fr] gap-5 items-center">
          {/* Columna Izquierda: Información Institucional y CMI */}
          <nav className="grid gap-3" aria-label="Información institucional">
            <button type="button" onClick={() => onNavigate('mision')} className={MENU_BTN_CLASS}>
              MISIÓN
            </button>
            <button type="button" onClick={() => onNavigate('vision')} className={MENU_BTN_CLASS}>
              VISIÓN
            </button>
            <button type="button" onClick={() => onNavigate('valores')} className={MENU_BTN_CLASS}>
              VALORES
            </button>
            <button type="button" onClick={() => onNavigate('cmi')} className={MENU_BTN_CLASS}>
              CMI
            </button>
          </nav>

          {/* Centro: Tarjeta de Marca y Logotipo */}
          <div className="bg-[#dcecf0] border-[7px] border-[#c8dfe3] rounded-[8px] min-h-[270px] flex flex-col items-center justify-center text-center p-6">
            <img
              src="/img/Logo.jpeg"
              alt="Logotipo Lavandería Las Danis"
              className="w-40 h-40 object-contain rounded-xl shadow-md bg-white p-1.5 mb-3"
            />
            <h1 className="text-[24px] sm:text-[30px] font-extrabold text-[#2b3f4a] tracking-wide leading-tight m-0">
              LAVANDERÍA LAS DANIS
            </h1>
            <p className="text-[13px] text-[#49616d] mt-1.5 font-medium">
              Frescura, cuidado y suavidad para tus prendas favoritas
            </p>
          </div>

          {/* Columna Derecha: Herramientas de Calidad y Estrategia */}
          <nav className="grid gap-3" aria-label="Herramientas de calidad y estrategia">
            <button type="button" onClick={() => onNavigate('afinidad')} className={MENU_BTN_CLASS}>
              DIAGRAMA AFINIDAD
            </button>
            <button type="button" onClick={() => onNavigate('foda')} className={MENU_BTN_CLASS}>
              FODA / CAME
            </button>
            <button type="button" onClick={() => onNavigate('mapa')} className={MENU_BTN_CLASS}>
              MAPA ESTRATÉGICO
            </button>
            <button type="button" onClick={() => onNavigate('kpis')} className={MENU_BTN_CLASS}>
              INDICADORES (KPI)
            </button>
          </nav>
        </div>

        {/* Separador y Botones de Servicios y Operación de Lavandería */}
        <div className="mt-7 pt-6 border-t border-[#e5e2dc]">
          <h2 className="text-center text-[#256f4e] font-bold text-[15px] uppercase tracking-wider mb-3.5">
            Servicios, Atención y Operación en Línea
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            <button type="button" onClick={() => onNavigate('nosotros')} className={SECONDARY_BTN_CLASS}>
              <span>🏡 Quiénes Somos</span>
            </button>
            <button type="button" onClick={() => onNavigate('servicios')} className={SECONDARY_BTN_CLASS}>
              <span>🧼 Servicios y Precios</span>
            </button>
            <button type="button" onClick={() => onNavigate('agendar')} className={SECONDARY_BTN_CLASS}>
              <span>🛵 Agendar Recogida</span>
            </button>
            <button type="button" onClick={() => onNavigate('rastreo')} className={SECONDARY_BTN_CLASS}>
              <span>🔎 Rastrear Pedido</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className={`${SECONDARY_BTN_CLASS} col-span-2 sm:col-span-1`}
            >
              <span>⚙ Panel Admin</span>
            </button>
          </div>
        </div>
      </section>

      {/* Panel inferior de bienvenida y etiquetas de servicio */}
      <section className="bg-white rounded-[12px] p-6 shadow-[0_4px_15px_rgba(0,0,0,0.06)]">
        <h2 className="text-[#256f4e] font-bold text-[20px] m-0 mb-2">
          Bienvenido a Lavandería Las Danis
        </h2>
        <p className="text-[#3a4740] text-[15px] leading-relaxed mb-3">
          Selecciona cualquiera de las opciones del menú principal para consultar la información estratégica, herramientas de calidad, indicadores de desempeño o gestionar servicios y pedidos de la lavandería.
        </p>
        <div className="flex flex-wrap gap-2">
          {[
            'Lavado por Kilo ($18/kg)',
            'Servicio Express 24h ($22/kg)',
            'Cobijas y Edredones',
            'Tenis y Zapatos ($30/par)',
            'Peluches Hipoalergénicos',
            'Recogida a Domicilio Gratis',
          ].map((tag) => (
            <span
              key={tag}
              className="inline-block bg-[#e4f4ec] text-[#226646] border border-[#bfe3d0] rounded-full px-3 py-1 text-[12px] font-semibold"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
};
