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
  verde: 'bg-[#e6f4ea] text-[#137333] border-[#a8dab5]',
  amarillo: 'bg-[#fef7e0] text-[#b06000] border-[#fde293]',
  rojo: 'bg-[#fce8e6] text-[#c5221f] border-[#f5c2c7]',
  sinDatos: 'bg-[#f0f3f6] text-[#64748b] border-[#cbd5e1]',
};

export const CmiPerspectivaPage: React.FC<CmiPerspectivaPageProps> = ({
  perspectiveId,
  onNavigate,
}) => {
  const config = CMI_PERSPECTIVES[perspectiveId];
  const [values, setValues] = useState<Record<'val1' | 'val2' | 'val3', number>>(() =>
    readKpiValues(config)
  );
  const [savedNotice, setSavedNotice] = useState<string>('');

  const handleChange = (key: 'val1' | 'val2' | 'val3', raw: string) => {
    const parsed = parseFloat(raw);
    const nextVal = Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
    setValues((prev) => ({ ...prev, [key]: nextVal }));
    saveKpiValue(config, key, nextVal);
    setSavedNotice('Guardado automáticamente en el navegador');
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
    <main className="max-w-[1120px] mx-auto my-7 px-4">
      <section className="bg-white rounded-[12px] p-5 sm:p-9 shadow-[0_5px_20px_rgba(0,0,0,0.08)]">
        {/* Encabezado de Perspectiva */}
        <div
          className="text-white px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-bold text-[16px] rounded-t-[8px]"
          style={{ backgroundColor: config.colorHex }}
        >
          <span>
            {config.numero}. PERSPECTIVA {config.nombre.toUpperCase()}
          </span>
          <span className="text-[12px] font-normal tracking-wide opacity-95">
            {config.subtitulo}
          </span>
        </div>

        <div className="w-full overflow-x-auto border border-[#e2e8f0] rounded-b-[8px]">
          <table className="w-full border-collapse text-left text-[14px]">
            <thead>
              <tr className="bg-[#f8fafc] text-[#334155] text-[12px] uppercase">
                <th className="p-3 border border-[#e2e8f0] text-center w-[28%]">
                  Objetivo Estratégico
                </th>
                <th className="p-3 border border-[#e2e8f0] text-center w-[26%]">
                  Indicador Clave (KPI)
                </th>
                <th className="p-3 border border-[#e2e8f0] text-center w-[10%]">Meta</th>
                <th className="p-3 border border-[#e2e8f0] text-center w-[15%]">
                  Valor Actual
                </th>
                <th className="p-3 border border-[#e2e8f0] text-center w-[13%]">
                  Acción Propuesta
                </th>
                <th className="p-3 border border-[#e2e8f0] text-center w-[8%]">Estado</th>
              </tr>
            </thead>
            <tbody>
              {config.kpis.map((kpi, idx) => {
                const res = evals[idx];
                return (
                  <tr key={kpi.id} className="hover:bg-[#fafcfb]">
                    <td className="p-3 border border-[#e2e8f0]">{kpi.objetivo}</td>
                    <td className="p-3 border border-[#e2e8f0]">{kpi.indicador}</td>
                    <td className="p-3 border border-[#e2e8f0] text-center font-semibold">
                      {kpi.metaTexto}
                    </td>
                    <td className="p-3 border border-[#e2e8f0] text-center">
                      <input
                        type="number"
                        step={kpi.step}
                        min={0}
                        value={values[kpi.id]}
                        onChange={(e) => handleChange(kpi.id, e.target.value)}
                        className="w-24 px-2 py-1.5 text-center border border-[#cbd5e1] rounded-[5px] font-bold text-[#1e293b] focus:outline-none focus:border-[#493b7e]"
                      />
                    </td>
                    <td className="p-3 border border-[#e2e8f0] text-[13px]">{kpi.accion}</td>
                    <td className="p-3 border border-[#e2e8f0] text-center">
                      <span
                        className={`inline-block px-3.5 py-1 rounded-full font-bold text-[12.5px] border-[1.5px] ${
                          BADGE_CLASSES[res.estado]
                        }`}
                      >
                        {res.etiqueta}
                      </span>
                    </td>
                  </tr>
                );
              })}

              <tr className="bg-[#f8fafc] font-bold">
                <td colSpan={2} className="p-3.5 border border-[#e2e8f0] text-center">
                  PROMEDIO / DESEMPEÑO GLOBAL {config.nombre.toUpperCase()}:
                </td>
                <td className="p-3.5 border border-[#e2e8f0] text-center">Cumplimiento</td>
                <td className="p-3.5 border border-[#e2e8f0] text-center text-[16px]">
                  {promedio.toFixed(1)}%
                </td>
                <td className="p-3.5 border border-[#e2e8f0] text-[#1e293b]">{globalTexto}</td>
                <td className="p-3.5 border border-[#e2e8f0] text-center">
                  <span
                    className={`inline-block px-3.5 py-1 rounded-full font-bold text-[12.5px] border-[1.5px] ${BADGE_CLASSES[globalEstado]}`}
                  >
                    {globalEtiqueta}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('cmi')}
              className="bg-[#55b98b] hover:bg-[#b8ebd2] text-[#133523] font-bold px-4 py-2.5 rounded-[6px] border border-[#256f4e] transition-colors"
            >
              ← Regresar al CMI
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="bg-[#e5e7eb] hover:bg-[#d1d5db] text-[#27313a] font-bold px-4 py-2.5 rounded-[6px] transition-colors text-[14px]"
            >
              Restablecer valores
            </button>
          </div>
          {savedNotice && (
            <span className="text-[12.5px] text-[#256f4e] font-semibold">✓ {savedNotice}</span>
          )}
        </div>
      </section>
    </main>
  );
};
