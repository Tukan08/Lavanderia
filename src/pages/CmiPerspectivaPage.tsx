import React, { useState } from 'react';
import { PageType } from '../types';
import {
  CMI_PERSPECTIVES,
  PerspectiveId,
  readKpiValues,
  saveKpiValue,
  evaluateSingleKpi,
  SemaforoEstado,
} from '../utils/cmiData';

interface CmiPerspectivaPageProps {
  perspectiveId: PerspectiveId;
  onNavigate: (page: PageType) => void;
}

const BADGE_CLASSES: Record<SemaforoEstado, string> = {
  verde: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  amarillo: 'bg-amber-50 text-amber-800 border-amber-200',
  rojo: 'bg-rose-50 text-rose-800 border-rose-200',
  sinDatos: 'bg-slate-100 text-slate-600 border-slate-300',
};

const PERSPECTIVE_PASTEL: Record<PerspectiveId, { header: string; card: string }> = {
  financiera: {
    header: 'bg-secondary-fixed text-on-secondary-fixed border-secondary-fixed-dim',
    card: 'bg-secondary-fixed/20 border-secondary-fixed',
  },
  clientes: {
    header: 'bg-pink-100 text-pink-950 border-pink-200',
    card: 'bg-pink-50/70 border-pink-200',
  },
  procesos: {
    header: 'bg-primary-fixed text-on-primary-fixed border-primary-fixed-dim',
    card: 'bg-primary-fixed/25 border-primary-fixed',
  },
  aprendizaje: {
    header: 'bg-tertiary-fixed text-on-tertiary-fixed border-tertiary-fixed-dim',
    card: 'bg-surface-container-low border-primary-fixed-dim/60',
  },
};

export const CmiPerspectivaPage: React.FC<CmiPerspectivaPageProps> = ({
  perspectiveId,
  onNavigate,
}) => {
  const config = CMI_PERSPECTIVES[perspectiveId];
  const theme = PERSPECTIVE_PASTEL[perspectiveId];
  const [values, setValues] = useState<Record<'val1' | 'val2' | 'val3', number>>(() =>
    readKpiValues(config)
  );
  const [savedNotice, setSavedNotice] = useState<string>('');

  const handleChange = (key: 'val1' | 'val2' | 'val3', raw: string) => {
    const parsed = parseFloat(raw);
    const nextVal = Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
    setValues((prev) => ({ ...prev, [key]: nextVal }));
    saveKpiValue(config, key, nextVal);
    setSavedNotice('Guardado automáticamente');
  };

  const handleReset = () => {
    const defaults = {
      val1: config.kpis[0].defaultValue,
      val2: config.kpis[1].defaultValue,
      val3: config.kpis[2].defaultValue,
    };
    setValues(defaults);
    saveKpiValue(config, 'val1', defaults.val1);
    saveKpiValue(config, 'val2', defaults.val2);
    saveKpiValue(config, 'val3', defaults.val3);
    setSavedNotice('Valores restablecidos');
  };

  const evals = config.kpis.map((kpi) => evaluateSingleKpi(kpi, values[kpi.id]));
  const promedio = evals.reduce((sum, e) => sum + e.cumplimiento, 0) / evals.length;

  let globalEstado: SemaforoEstado = 'rojo';
  let globalEtiqueta = 'Rojo';
  let globalTexto = 'Requiere Mejora';
  if (promedio >= 100) {
    globalEstado = 'verde';
    globalEtiqueta = 'Verde';
    globalTexto = 'Desempeño Óptimo';
  } else if (promedio >= 85) {
    globalEstado = 'amarillo';
    globalEtiqueta = 'Amarillo';
    globalTexto = 'Desempeño Satisfactorio';
  }

  return (
    <main className="max-w-[1060px] mx-auto my-7 px-4">
      <section className="bg-surface-container-lowest rounded-[2rem] p-5 sm:p-9 shadow-[0_8px_30px_rgba(90,69,203,0.08)] border border-primary-fixed/70 space-y-6">
        {/* Pastel Header Banner */}
        <div className={`rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${theme.header}`}>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider opacity-80 block mb-1">
              {config.subtitulo}
            </span>
            <h1 className="font-extrabold text-[22px] sm:text-[28px] m-0">
              {config.numero}. Perspectiva {config.nombre}
            </h1>
          </div>
          <div className="bg-white/85 rounded-2xl px-4 py-2.5 flex items-center gap-3 self-start sm:self-auto">
            <div>
              <span className="text-[11px] text-on-surface-variant font-semibold block">
                Cumplimiento Global
              </span>
              <span className="text-[22px] font-extrabold text-primary leading-none">
                {promedio.toFixed(1)}%
              </span>
            </div>
            <span
              className={`px-3 py-1 rounded-full font-bold text-[12px] border ${BADGE_CLASSES[globalEstado]}`}
            >
              {globalEtiqueta} · {globalTexto}
            </span>
          </div>
        </div>

        {/* Interactive KPI Cards */}
        <div className="space-y-4">
          {config.kpis.map((kpi, idx) => {
            const res = evals[idx];
            return (
              <div
                key={kpi.id}
                className={`rounded-2xl border p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 ${theme.card}`}
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-white text-primary font-bold text-[11px] border border-primary-fixed">
                      Meta: {kpi.metaTexto}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/80 text-on-surface-variant font-semibold text-[11px]">
                      Acción: {kpi.accion}
                    </span>
                  </div>
                  <h2 className="font-bold text-[16px] text-on-surface m-0">
                    {kpi.indicador}
                  </h2>
                  <p className="text-[13px] text-on-surface-variant m-0">
                    {kpi.objetivo}
                  </p>
                  <div className="w-full max-w-md h-2 bg-white rounded-full overflow-hidden mt-2">
                    <div
                      className="h-full bg-gradient-to-r from-primary via-pink-400 to-secondary rounded-full transition-all"
                      style={{ width: `${res.cumplimiento}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0 bg-white/85 p-3 rounded-2xl border border-white">
                  <label className="text-[12px] font-bold text-on-surface-variant">
                    Valor actual:
                    <input
                      type="number"
                      step={kpi.step}
                      min={0}
                      value={values[kpi.id]}
                      onChange={(e) => handleChange(kpi.id, e.target.value)}
                      className="ml-2 w-24 px-2.5 py-1.5 text-center border border-primary-fixed-dim rounded-xl font-bold text-on-surface bg-surface focus:outline-none focus:border-primary"
                    />
                  </label>
                  <span
                    className={`px-3 py-1 rounded-full font-bold text-[12px] border ${BADGE_CLASSES[res.estado]}`}
                  >
                    {res.etiqueta}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('cmi')}
              className="inline-flex items-center gap-1.5 bg-primary-fixed hover:bg-primary-fixed-dim text-primary font-bold px-5 py-2.5 rounded-full transition-colors"
            >
              <span className="material-symbols-outlined text-base">arrow_back</span>
              <span>Regresar al CMI</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant font-bold px-4 py-2.5 rounded-full transition-colors text-[13.5px]"
            >
              Restablecer valores
            </button>
          </div>
          {savedNotice && (
            <span className="text-[12.5px] text-primary font-semibold">✓ {savedNotice}</span>
          )}
        </div>
      </section>
    </main>
  );
};
