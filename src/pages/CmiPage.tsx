import React from 'react';
import { PageType } from '../types';
import { CMI_PERSPECTIVES, evaluatePerspective, SemaforoEstado } from '../utils/cmiData';

interface CmiPageProps {
  onNavigate: (page: PageType) => void;
}

const STATUS_STYLES: Record<SemaforoEstado, { pill: string; dot: string }> = {
  verde: {
    pill: 'text-emerald-800 bg-emerald-50 border-emerald-200',
    dot: 'bg-emerald-500',
  },
  amarillo: {
    pill: 'text-amber-800 bg-amber-50 border-amber-200',
    dot: 'bg-amber-400',
  },
  rojo: {
    pill: 'text-rose-800 bg-rose-50 border-rose-200',
    dot: 'bg-rose-500',
  },
  sinDatos: {
    pill: 'text-slate-600 bg-slate-100 border-slate-300',
    dot: 'bg-slate-400',
  },
};

export const CmiPage: React.FC<CmiPageProps> = ({ onNavigate }) => {
  const fin = evaluatePerspective(CMI_PERSPECTIVES.financiera);
  const cli = evaluatePerspective(CMI_PERSPECTIVES.clientes);
  const pro = evaluatePerspective(CMI_PERSPECTIVES.procesos);
  const apr = evaluatePerspective(CMI_PERSPECTIVES.aprendizaje);

  const promedioTotal = (fin.promedio + cli.promedio + pro.promedio + apr.promedio) / 4;

  const cards = [
    {
      key: 'financiera',
      title: '1. Perspectiva Financiera',
      subtitle: 'Costos operativos, traslados y margen',
      icon: 'payments',
      eval: fin,
      targetPage: 'cmi-financiera' as PageType,
      cardTheme: 'bg-secondary-fixed/30 border-secondary-fixed',
      iconTheme: 'bg-secondary-fixed text-secondary',
      accentText: 'text-secondary',
      items: [
        { kpi: 'Variación mensual en costos de insumos y servicios', meta: '≤ 5.0%', accion: 'Revisión y ajuste de costos' },
        { kpi: 'Costo promedio de traslado por pedido', meta: '≤ $35.00', accion: 'Consolidar rutas' },
        { kpi: 'Margen de utilidad bruta', meta: '≥ 35.0%', accion: 'Control de precios' },
      ],
    },
    {
      key: 'clientes',
      title: '2. Perspectiva de Clientes',
      subtitle: 'Puntualidad 24h, captación y satisfacción',
      icon: 'groups',
      eval: cli,
      targetPage: 'cmi-clientes' as PageType,
      cardTheme: 'bg-pink-50/75 border-pink-200',
      iconTheme: 'bg-pink-100 text-pink-700',
      accentText: 'text-pink-800',
      items: [
        { kpi: 'Puntualidad de entrega a domicilio (24h / Express)', meta: '≥ 95.0%', accion: 'Seguimiento por folio' },
        { kpi: 'Nuevas consultas y pedidos por WhatsApp y web', meta: '≥ 40 /mes', accion: 'Campaña digital local' },
        { kpi: 'Quejas por prendas dañadas o retrasos', meta: '≤ 1 /mes', accion: 'Inventario inicial' },
      ],
    },
    {
      key: 'procesos',
      title: '3. Procesos Internos',
      subtitle: 'Clasificación, desmanchado y disponibilidad',
      icon: 'local_laundry_service',
      eval: pro,
      targetPage: 'cmi-procesos' as PageType,
      cardTheme: 'bg-primary-fixed/30 border-primary-fixed',
      iconTheme: 'bg-primary-fixed text-primary',
      accentText: 'text-primary',
      items: [
        { kpi: 'Porcentaje de prendas con reproceso', meta: '≤ 2.0%', accion: 'Control de desmanchado' },
        { kpi: 'Cumplimiento de protocolo de clasificación', meta: '≥ 99.0%', accion: 'Checklist tanda única' },
        { kpi: 'Disponibilidad de equipos de planta', meta: '≥ 95.0%', accion: 'Mantenimiento semanal' },
      ],
    },
    {
      key: 'aprendizaje',
      title: '4. Aprendizaje y Crecimiento',
      subtitle: 'Capacitación textil, retención y 5S',
      icon: 'school',
      eval: apr,
      targetPage: 'cmi-aprendizaje' as PageType,
      cardTheme: 'bg-surface-container-low border-primary-fixed-dim/70',
      iconTheme: 'bg-tertiary-fixed text-tertiary',
      accentText: 'text-tertiary',
      items: [
        { kpi: 'Rotación mensual de personal', meta: '≤ 1 /mes', accion: 'Inducción y bienestar' },
        { kpi: 'Cumplimiento del plan de capacitación', meta: '≥ 100%', accion: 'Talleres cuidado textil' },
        { kpi: 'Revisiones de seguridad e higiene (5S)', meta: '≥ 4 /mes', accion: 'Bitácora semanal 5S' },
      ],
    },
  ];

  return (
    <main className="max-w-[1160px] mx-auto my-7 px-4">
      <section className="bg-surface-container-lowest rounded-[2rem] p-5 sm:p-9 shadow-[0_8px_30px_rgba(90,69,203,0.08)] border border-primary-fixed/70 space-y-6">
        {/* Header + Global Score */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-primary-fixed/60 pb-5">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-primary-fixed text-primary font-bold text-xs uppercase tracking-wider mb-2">
              Tablero Estratégico
            </span>
            <h1 className="text-primary font-extrabold text-[26px] sm:text-[34px] m-0">
              Cuadro de Mando Integral (CMI)
            </h1>
            <p className="text-[14.5px] text-on-surface-variant mt-1 max-w-2xl">
              Monitoreo integral de <strong>Lavandería Las Danis</strong>. Selecciona cualquier perspectiva para editar sus valores reales y actualizar el semáforo y las recomendaciones automáticamente.
            </p>
          </div>

          <div className="bg-gradient-to-br from-primary-fixed/60 via-pink-50 to-secondary-fixed/60 rounded-2xl p-4 border border-primary-fixed min-w-[210px] text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant block">
              Desempeño Global CMI
            </span>
            <span className="text-[30px] font-extrabold text-primary leading-tight block mt-0.5">
              {promedioTotal.toFixed(1)}%
            </span>
            <div className="w-full h-2 bg-white/80 rounded-full overflow-hidden mt-2">
              <div
                className="h-full bg-gradient-to-r from-primary via-pink-400 to-secondary rounded-full transition-all"
                style={{ width: `${Math.min(promedioTotal, 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* 2x2 Perspective Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {cards.map((card) => {
            const st = STATUS_STYLES[card.eval.estado];
            return (
              <div
                key={card.key}
                className={`rounded-3xl border p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-sm hover:shadow-md transition-all ${card.cardTheme}`}
              >
                <div className="space-y-4">
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${card.iconTheme}`}>
                        <span className="material-symbols-outlined text-2xl">{card.icon}</span>
                      </div>
                      <div>
                        <h2 className={`font-extrabold text-[18px] m-0 ${card.accentText}`}>
                          {card.title}
                        </h2>
                        <p className="text-[12.5px] text-on-surface-variant m-0">
                          {card.subtitle}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onNavigate(card.targetPage)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-bold border shrink-0 transition-transform hover:scale-105 ${st.pill}`}
                    >
                      <span className={`w-2 h-2 rounded-full ${st.dot}`} />
                      <span>{card.eval.etiqueta} ({card.eval.promedio.toFixed(0)}%)</span>
                    </button>
                  </div>

                  {/* KPI Rows */}
                  <div className="space-y-2">
                    {card.items.map((item) => (
                      <div
                        key={item.kpi}
                        className="bg-white/85 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3 border border-white"
                      >
                        <div className="min-w-0">
                          <div className="text-[13px] font-semibold text-on-surface truncate">
                            {item.kpi}
                          </div>
                          <div className="text-[11.5px] text-on-surface-variant">
                            Acción: {item.accion}
                          </div>
                        </div>
                        <span className="shrink-0 px-2.5 py-1 rounded-full bg-surface-container-low text-primary font-bold text-[12px]">
                          {item.meta}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Alert + Action */}
                <div className="pt-3 border-t border-white/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-[12.5px] text-on-surface-variant m-0 leading-snug">
                    <strong className="text-on-surface">Punto de vista:</strong> {card.eval.alerta}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate(card.targetPage)}
                    className="shrink-0 bg-white hover:bg-primary hover:text-white text-primary font-bold text-[12.5px] px-4 py-2 rounded-full border border-primary-fixed-dim transition-colors"
                  >
                    Editar KPIs →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Leyenda y Regresar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[12.5px] text-on-surface-variant">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Verde: cumple meta (≥ 100%)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Amarillo: atención (85% – 99%)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Rojo: mejora (&lt; 85%)
            </span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('inicio')}
            className="inline-flex items-center gap-1.5 bg-primary-fixed hover:bg-primary-fixed-dim text-primary font-bold px-5 py-2.5 rounded-full transition-colors self-start sm:self-auto"
          >
            <span className="material-symbols-outlined text-base">arrow_back</span>
            <span>Regresar al menú principal</span>
          </button>
        </div>
      </section>
    </main>
  );
};
