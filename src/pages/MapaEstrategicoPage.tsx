import React from 'react';
import { PageType } from '../types';

interface PageProps {
  onNavigate: (page: PageType) => void;
}

const LAYERS = [
  {
    id: 'financiera',
    titulo: 'Perspectiva Financiera',
    subtitulo: 'Resultados y rentabilidad sostenible',
    icon: 'payments',
    bandCls: 'bg-secondary-fixed/35 border-secondary-fixed',
    badgeCls: 'bg-secondary-fixed text-secondary',
    nodeCls: 'bg-white border-secondary-fixed-dim',
    nodes: [
      { titulo: 'Optimizar costos de insumos y energía', kpi: 'Consumo y dosificación (KPI 9)' },
      { titulo: 'Mejorar rentabilidad y margen bruto', kpi: 'Costo traslado y margen' },
      { titulo: 'Incrementar ventas por kilo y especiales', kpi: 'Volumen y alianzas (KPI 20)' },
    ],
  },
  {
    id: 'clientes',
    titulo: 'Perspectiva de Clientes',
    subtitulo: 'Valor, puntualidad y experiencia boutique',
    icon: 'favorite',
    bandCls: 'bg-pink-50/80 border-pink-200',
    badgeCls: 'bg-pink-100 text-pink-800',
    nodeCls: 'bg-white border-pink-200',
    nodes: [
      { titulo: 'Entregar prendas impecables y suaves', kpi: 'Cero daños y reprocesos (KPI 6-7)' },
      { titulo: 'Cumplir entregas en 24h y Express', kpi: 'Puntualidad y folio (KPI 17-18)' },
      { titulo: 'Fidelizar clientes y captar hogares', kpi: 'Satisfacción y retención (KPI 23)' },
    ],
  },
  {
    id: 'procesos',
    titulo: 'Procesos Internos',
    subtitulo: 'Eficiencia operativa y cuidado textil',
    icon: 'local_laundry_service',
    bandCls: 'bg-primary-fixed/35 border-primary-fixed',
    badgeCls: 'bg-primary-fixed text-primary',
    nodeCls: 'bg-white border-primary-fixed-dim',
    nodes: [
      { titulo: 'Estandarizar lavado en tanda única', kpi: 'Plan diario y clasificación (KPI 2)' },
      { titulo: 'Asegurar desmanchado y planchado a vapor', kpi: 'Control de calidad textil (KPI 6)' },
      { titulo: 'Mantener equipos e insumos disponibles', kpi: 'Disponibilidad (10) e inventario (14)' },
    ],
  },
  {
    id: 'aprendizaje',
    titulo: 'Aprendizaje y Crecimiento',
    subtitulo: 'Personas, capacitación y cultura 5S',
    icon: 'school',
    bandCls: 'bg-surface-container-low border-primary-fixed-dim/60',
    badgeCls: 'bg-tertiary-fixed text-tertiary',
    nodeCls: 'bg-white border-tertiary-fixed-dim',
    nodes: [
      { titulo: 'Capacitar en fibras y controlar asistencia', kpi: 'Ausentismo y talleres (KPI 26-27)' },
      { titulo: 'Fortalecer cultura de calidad y 5S', kpi: 'Trabajo estandarizado' },
      { titulo: 'Promover seguridad y manejo eco-químico', kpi: 'Seguridad e higiene (KPI 29)' },
    ],
  },
];

export const MapaEstrategicoPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <main className="max-w-[1160px] mx-auto my-7 px-4">
      <article className="bg-surface-container-lowest rounded-[2rem] p-5 sm:p-9 shadow-[0_8px_30px_rgba(90,69,203,0.08)] border border-primary-fixed/70 space-y-6">
        <div>
          <span className="inline-block px-3.5 py-1 rounded-full bg-primary-fixed text-primary font-bold text-xs uppercase tracking-wider mb-2">
            Arquitectura Causa – Efecto
          </span>
          <h1 className="text-primary font-extrabold text-[26px] sm:text-[34px] mt-0 mb-1.5">
            Mapa Estratégico
          </h1>
          <p className="text-[14.5px] text-on-surface-variant leading-relaxed m-0 max-w-3xl">
            Flujo estratégico ascendente de <strong>Lavandería Las Danis</strong>: cómo el talento y la capacitación impulsan los procesos internos, la satisfacción del cliente y la rentabilidad.
          </p>
        </div>

        {/* 4 Niveles Pastel Conectados */}
        <div className="space-y-3">
          {LAYERS.map((layer, index) => (
            <React.Fragment key={layer.id}>
              <div className={`rounded-3xl border p-4 sm:p-5 ${layer.bandCls}`}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                  {/* Etiqueta izquierda de perspectiva */}
                  <div className="lg:col-span-3 flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${layer.badgeCls}`}>
                      <span className="material-symbols-outlined text-2xl">{layer.icon}</span>
                    </div>
                    <div>
                      <h2 className="font-extrabold text-[15px] text-on-surface m-0">
                        {layer.titulo}
                      </h2>
                      <p className="text-[12px] text-on-surface-variant m-0">
                        {layer.subtitulo}
                      </p>
                    </div>
                  </div>

                  {/* 3 Objetivos de la perspectiva */}
                  <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {layer.nodes.map((node) => (
                      <div
                        key={node.titulo}
                        className={`rounded-2xl border p-3.5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between gap-1.5 ${layer.nodeCls}`}
                      >
                        <span className="font-bold text-[13.5px] text-on-surface leading-snug">
                          {node.titulo}
                        </span>
                        <span className="text-[11.5px] font-semibold text-primary">
                          {node.kpi}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Conectores de flujo ascendente entre niveles */}
              {index < LAYERS.length - 1 && (
                <div className="flex justify-around items-center py-0.5 text-primary/70">
                  <span className="material-symbols-outlined text-xl">arrow_upward</span>
                  <span className="material-symbols-outlined text-xl">arrow_upward</span>
                  <span className="material-symbols-outlined text-xl">arrow_upward</span>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Explicación causa-efecto */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-primary-fixed/40 via-pink-50/70 to-secondary-fixed/40 border border-primary-fixed rounded-2xl text-[14px] leading-relaxed text-on-surface">
          <strong className="text-primary">Relación causa-efecto:</strong> La capacitación en cuidado textil, el orden 5S y la seguridad laboral fortalecen al equipo de Lavandería Las Danis. Esto permite estandarizar el lavado en tanda única, mantener disponibles lavadoras y secadoras, y controlar insumos hipoalergénicos. Como resultado, se entregan prendas suaves y puntuales en 24h o Express, aumenta la fidelidad de los clientes y mejora la rentabilidad del negocio.
        </div>

        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="no-print inline-flex items-center gap-1.5 bg-primary-fixed hover:bg-primary-fixed-dim text-primary font-bold px-5 py-2.5 rounded-full transition-colors"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          <span>Regresar al menú principal</span>
        </button>
      </article>
    </main>
  );
};
