import React, { useState } from 'react';

export interface KpiItem {
  id: string;
  category: string;
  title: string;
  formula: string;
  seguimiento: string;
  meta: number;
  loQueLlevamos: number;
  frecuencia: 'Mensual' | 'Semanal' | 'Diaria';
  unit?: string;
  isAutoCalculated?: boolean;
}

interface TrafficLightProgressProps {
  initialKpis?: KpiItem[];
  liveDeliveredCount?: number;
  liveTotalRevenue?: number;
}

export const TrafficLightProgress: React.FC<TrafficLightProgressProps> = ({
  initialKpis,
  liveDeliveredCount = 0,
  liveTotalRevenue = 0,
}) => {
  const [activeTab, setActiveTab] = useState<'KPIs' | 'AMFE' | 'Mapa'>('KPIs');

  const defaultKpis: KpiItem[] = [
    {
      id: 'kpi-zonas',
      category: 'KPI 12 · OBJETIVO ESTRATÉGICO',
      title: 'Cobertura y Zonas Atendidas',
      formula: '(Zonas atendidas ÷ zonas planeadas) × 100',
      seguimiento: 'Mensual: revisar zonas atendidas y puntos de venta activos.',
      meta: 80,
      loQueLlevamos: 70,
      frecuencia: 'Mensual',
      unit: 'zonas',
    },
    {
      id: 'kpi-pedidos',
      category: 'KPI 01 · OPERACIONES Y SERVICIO',
      title: 'Cumplimiento de Pedidos Entregados',
      formula: '(Pedidos entregados ÷ Meta mensual) × 100',
      seguimiento: 'Semanal / Mensual: garantizar entregas a tiempo y clientes satisfechos.',
      meta: 50,
      loQueLlevamos: liveDeliveredCount,
      frecuencia: 'Mensual',
      unit: 'pedidos',
      isAutoCalculated: true,
    },
    {
      id: 'kpi-ingresos',
      category: 'KPI 05 · FINANZAS Y FACTURACIÓN',
      title: 'Meta de Ingresos Mensuales ($ MXN)',
      formula: '(Ingresos reales ÷ Meta de facturación) × 100',
      seguimiento: 'Mensual: supervisar flujo de caja y cumplimiento de presupuestos.',
      meta: 15000,
      loQueLlevamos: Math.round(liveTotalRevenue),
      frecuencia: 'Mensual',
      unit: '$ MXN',
      isAutoCalculated: true,
    },
  ];

  const [kpis, setKpis] = useState<KpiItem[]>(() => {
    try {
      const saved = localStorage.getItem('lavanderia_kpis_semaforo');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }
    return initialKpis || defaultKpis;
  });

  const [selectedKpiId, setSelectedKpiId] = useState<string>(kpis[0]?.id || 'kpi-zonas');

  const handleUpdateKpi = (id: string, updates: Partial<KpiItem>) => {
    setKpis((prev) => {
      const updated = prev.map((k) => (k.id === id ? { ...k, ...updates } : k));
      try {
        localStorage.setItem('lavanderia_kpis_semaforo', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  const currentKpi = kpis.find((k) => k.id === selectedKpiId) || kpis[0];

  // Calculations
  const metaVal = Math.max(currentKpi.meta, 0);
  const realVal = Math.max(currentKpi.loQueLlevamos, 0);
  const percentage = metaVal > 0 ? Math.round((realVal / metaVal) * 100) : 0;

  // Status determination based on ranges
  // Verde: 81-100% (o superior)
  // Amarillo: 36-80%
  // Rojo: 0-35%
  let statusColor: 'green' | 'yellow' | 'red' = 'green';
  let statusText = 'Meta alcanzada';
  let statusBadgeClass = 'text-emerald-700 bg-emerald-50';
  let progressBarClass = 'bg-emerald-500';

  if (percentage <= 35) {
    statusColor = 'red';
    statusText = 'Requiere atención';
    statusBadgeClass = 'text-red-700 bg-red-50';
    progressBarClass = 'bg-red-500';
  } else if (percentage <= 80) {
    statusColor = 'yellow';
    statusText = 'En seguimiento';
    statusBadgeClass = 'text-amber-800 bg-amber-50';
    progressBarClass = 'bg-amber-400';
  } else {
    statusColor = 'green';
    statusText = 'Meta alcanzada';
    statusBadgeClass = 'text-emerald-700 bg-emerald-50';
    progressBarClass = 'bg-emerald-500';
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-space-md animate-fade-in">
      {/* Top Navigation Pill Tabs (Popsicle style as in screenshots) */}
      <div className="flex items-center justify-center gap-3 py-2">
        {(['Mapa', 'AMFE', 'KPIs'] as const).map((tab) => {
          const isActive = activeTab === tab;
          let pillColor = 'bg-sky-200 text-sky-900 border-sky-300';
          if (tab === 'AMFE') pillColor = 'bg-lime-200 text-lime-900 border-lime-300';
          if (tab === 'KPIs') pillColor = 'bg-pink-200 text-pink-900 border-pink-300';

          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-6 py-2 rounded-full font-bold text-sm tracking-wide transition-all shadow-sm border-2 ${
                isActive
                  ? `${pillColor} scale-105 shadow-md ring-4 ring-pink-300/40 font-extrabold`
                  : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container border-transparent opacity-80'
              }`}
            >
              {/* popsicle stick simulation */}
              <span className="inline-block">{tab}</span>
            </button>
          );
        })}
      </div>

      {activeTab !== 'KPIs' ? (
        <div className="bg-surface-container-lowest rounded-3xl p-space-xl border border-surface-container-high text-center shadow-sm">
          <span className="material-symbols-outlined text-4xl text-primary mb-2">info</span>
          <h3 className="font-title-md font-bold text-on-surface">Módulo {activeTab}</h3>
          <p className="font-body-sm text-on-surface-variant mt-1">
            Esta sección complementaria está disponible para configuración. Puedes volver a la pestaña{' '}
            <strong className="text-primary cursor-pointer underline" onClick={() => setActiveTab('KPIs')}>
              KPIs
            </strong>{' '}
            para visualizar el semáforo interactivo.
          </p>
        </div>
      ) : (
        /* Main Traffic Light KPI Card */
        <div className="bg-surface-container-lowest rounded-3xl border-2 border-stone-800 shadow-xl overflow-hidden transition-all">
          {/* Card Header & Selector */}
          <div className="p-space-md sm:p-space-lg space-y-space-md">
            {/* KPI Selector buttons */}
            <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-surface-container">
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                Seleccionar KPI:
              </span>
              {kpis.map((k) => (
                <button
                  key={k.id}
                  onClick={() => setSelectedKpiId(k.id)}
                  className={`text-xs px-3 py-1.5 rounded-full font-semibold transition-all ${
                    k.id === selectedKpiId
                      ? 'bg-primary text-on-primary shadow-sm font-bold'
                      : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                  }`}
                >
                  {k.title.split(' ')[0]} {k.title.split(' ')[1] || ''}
                </button>
              ))}
            </div>

            {/* Formula Block */}
            <div className="bg-[#f0f9fa] border border-[#d0eff2] rounded-2xl p-space-md space-y-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0e7490]">
                FÓRMULA
              </span>
              <p className="font-body-sm font-semibold text-stone-800">
                {currentKpi.formula}
              </p>
            </div>

            {/* Seguimiento Block */}
            <div className="bg-[#f0f9fa] border border-[#d0eff2] rounded-2xl p-space-md space-y-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0e7490]">
                SEGUIMIENTO
              </span>
              <p className="font-body-sm text-stone-700">
                {currentKpi.seguimiento}
              </p>
            </div>

            {/* Dual Inputs: META & LO QUE LLEVAMOS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md pt-1">
              {/* Box 1: META */}
              <div className="bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-2xl p-space-md flex flex-col justify-between space-y-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    META
                  </span>
                  <div className="mt-1">
                    <input
                      type="number"
                      min={1}
                      value={currentKpi.meta}
                      onChange={(e) =>
                        handleUpdateKpi(currentKpi.id, {
                          meta: parseFloat(e.target.value) || 0,
                        })
                      }
                      className="w-full text-3xl font-extrabold text-stone-900 bg-white border-2 border-[#cbd5e1] rounded-xl px-3 py-1.5 focus:outline-none focus:border-primary shadow-inner"
                    />
                  </div>
                </div>
                <div className="pt-2 border-t border-slate-200">
                  <p className="font-bold text-sm text-stone-800">
                    Frecuencia: {currentKpi.frecuencia}
                  </p>
                  <p className="text-xs text-stone-500 leading-tight mt-0.5">
                    Valor objetivo que se busca alcanzar
                  </p>
                </div>
              </div>

              {/* Box 2: LO QUE LLEVAMOS */}
              <div className="bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-2xl p-space-md flex flex-col justify-between space-y-2">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
                      LO QUE LLEVAMOS
                    </span>
                    {currentKpi.isAutoCalculated && (
                      <span className="text-[10px] bg-secondary-fixed text-on-secondary-fixed px-2 py-0.5 rounded-full font-bold">
                        Auto (Pedidos)
                      </span>
                    )}
                  </div>
                  <div className="mt-1">
                    <input
                      type="number"
                      min={0}
                      value={currentKpi.loQueLlevamos}
                      onChange={(e) =>
                        handleUpdateKpi(currentKpi.id, {
                          loQueLlevamos: parseFloat(e.target.value) || 0,
                        })
                      }
                      className="w-full text-3xl font-extrabold text-stone-900 bg-white border-2 border-[#cbd5e1] rounded-xl px-3 py-1.5 focus:outline-none focus:border-primary shadow-inner"
                    />
                  </div>
                </div>
                <div className="pt-2 border-t border-slate-200">
                  <p className="text-xs text-stone-500 leading-tight">
                    Resultado real conseguido hasta ahora
                  </p>
                  {/* Quick toggle preset buttons like the 3 screenshots: 70, 40, 20 */}
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className="text-[10px] text-stone-400">Pruebas:</span>
                    <button
                      onClick={() => handleUpdateKpi(currentKpi.id, { loQueLlevamos: Math.round(currentKpi.meta * 0.88) })}
                      className="px-1.5 py-0.5 rounded bg-emerald-100 hover:bg-emerald-200 text-emerald-800 text-[10px] font-bold"
                      title="Simular 88% (Verde)"
                    >
                      88%
                    </button>
                    <button
                      onClick={() => handleUpdateKpi(currentKpi.id, { loQueLlevamos: Math.round(currentKpi.meta * 0.5) })}
                      className="px-1.5 py-0.5 rounded bg-amber-100 hover:bg-amber-200 text-amber-800 text-[10px] font-bold"
                      title="Simular 50% (Amarillo)"
                    >
                      50%
                    </button>
                    <button
                      onClick={() => handleUpdateKpi(currentKpi.id, { loQueLlevamos: Math.round(currentKpi.meta * 0.25) })}
                      className="px-1.5 py-0.5 rounded bg-red-100 hover:bg-red-200 text-red-800 text-[10px] font-bold"
                      title="Simular 25% (Rojo)"
                    >
                      25%
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Dynamic Progress Bar */}
            <div className="w-full pt-2">
              <div className="w-full h-3.5 bg-slate-200 rounded-full overflow-hidden p-0.5 shadow-inner">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${progressBarClass}`}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                />
              </div>
            </div>

            {/* Hardware Traffic Light Pill & Status Text */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm pt-2">
              <div className="flex items-center gap-3">
                {/* Physical Traffic Light Capsule */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#121820] rounded-full border-2 border-slate-700 shadow-md">
                  {/* Red Bulb */}
                  <div
                    className={`w-4 h-4 rounded-full transition-all duration-300 ${
                      statusColor === 'red'
                        ? 'bg-red-500 ring-2 ring-red-300 shadow-[0_0_12px_3px_rgba(239,68,68,0.9)] animate-pulse'
                        : 'bg-[#3e1418] opacity-40'
                    }`}
                    title="Rojo: 0–35%"
                  />
                  {/* Yellow Bulb */}
                  <div
                    className={`w-4 h-4 rounded-full transition-all duration-300 ${
                      statusColor === 'yellow'
                        ? 'bg-amber-400 ring-2 ring-yellow-200 shadow-[0_0_12px_3px_rgba(251,191,36,0.9)] animate-pulse'
                        : 'bg-[#3b2b0a] opacity-40'
                    }`}
                    title="Amarillo: 36–80%"
                  />
                  {/* Green Bulb */}
                  <div
                    className={`w-4 h-4 rounded-full transition-all duration-300 ${
                      statusColor === 'green'
                        ? 'bg-emerald-400 ring-2 ring-emerald-200 shadow-[0_0_12px_3px_rgba(52,211,153,0.9)] animate-pulse'
                        : 'bg-[#0f331d] opacity-40'
                    }`}
                    title="Verde: 81–100%"
                  />
                </div>

                {/* Status Label */}
                <span className={`text-base font-extrabold tracking-tight ${statusBadgeClass.split(' ')[0]}`}>
                  {statusText}
                </span>
              </div>

              {/* Percentage */}
              <div className="text-right">
                <span className="font-extrabold text-xl text-stone-800">
                  {percentage}%
                </span>
                <span className="text-sm font-semibold text-stone-500 ml-1">
                  de cumplimiento
                </span>
              </div>
            </div>

            {/* Threshold Legend Bar */}
            <div className="p-space-sm rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between text-xs text-stone-600 gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
                <span className="font-semibold text-stone-800">Verde:</span>
                <span>81–100 %</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
                <span className="font-semibold text-stone-800">Amarillo:</span>
                <span>36–80 %</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" />
                <span className="font-semibold text-stone-800">Rojo:</span>
                <span>0–35 %</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
