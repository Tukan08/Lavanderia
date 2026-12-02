import React, { useState } from 'react';
import { PageType } from '../types';

interface PageProps {
  onNavigate: (page: PageType) => void;
}

const DEFAULT_FODA: Record<'fortalezas' | 'oportunidades' | 'debilidades' | 'amenazas', string[]> = {
  fortalezas: [
    'Cuidado textil especializado: ropa por kilo, cobijas King, tenis y peluches.',
    'Uso de detergentes hipoalergénicos, neutros y suavizantes 100% biodegradables.',
    'Servicio a domicilio puntual con opción Express (mismo día) y confirmación por WhatsApp.',
    'Plataforma digital interactiva con asignación de folio y semáforo de rastreo en vivo.',
    'Trato cercano y calidez familiar con lavado por tanda única individual.',
  ],
  oportunidades: [
    'Alianzas con Airbnb, hoteles boutique, barberías y gimnasios de la zona.',
    'Lanzamiento de planes y suscripciones mensuales para familias y profesionistas.',
    'Expansión de rutas de recolección hacia nuevos fraccionamientos y colonias cercanas.',
    'Campañas estacionales para lavado de cobijas, edredones y uniformes escolares.',
    'Uso de redes sociales y recomendaciones digitales para captar nuevos clientes.',
  ],
  debilidades: [
    'Capacidad de secadoras y planchado con límite de carga en horas pico.',
    'Dependencia de unidades de reparto y condiciones de tráfico para entregas.',
    'Mayor costo de insumos ecológicos frente a detergentes comerciales comunes.',
  ],
  amenazas: [
    'Aumento de costos en tarifas de agua, electricidad, gas y combustible.',
    'Competencia de lavanderías tradicionales de autoservicio de bajo precio.',
    'Lluvias severas que puedan retrasar las rutas de recolección y entrega.',
    'Entrada al mercado local de franquicias o aplicaciones de lavandería a domicilio.',
  ],
};

const STORAGE_KEY = 'lavanderia_foda_data_v1';

export const FodaPage: React.FC<PageProps> = ({ onNavigate }) => {
  const [fodaData, setFodaData] = useState<typeof DEFAULT_FODA>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return DEFAULT_FODA;
  });

  const [newPoint, setNewPoint] = useState<{ quadrant: keyof typeof DEFAULT_FODA; text: string }>({
    quadrant: 'fortalezas',
    text: '',
  });

  const saveFoda = (next: typeof DEFAULT_FODA) => {
    setFodaData(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const txt = newPoint.text.trim();
    if (!txt) return;
    saveFoda({
      ...fodaData,
      [newPoint.quadrant]: [...fodaData[newPoint.quadrant], txt],
    });
    setNewPoint((prev) => ({ ...prev, text: '' }));
  };

  const handleDelete = (quadrant: keyof typeof DEFAULT_FODA, index: number) => {
    saveFoda({
      ...fodaData,
      [quadrant]: fodaData[quadrant].filter((_, i) => i !== index),
    });
  };

  const handleReset = () => {
    if (window.confirm('¿Restablecer los puntos sugeridos del análisis FODA de Lavandería Las Danis?')) {
      saveFoda(DEFAULT_FODA);
    }
  };

  const quadrants = [
    {
      key: 'fortalezas' as const,
      title: 'Fortalezas',
      sub: 'Factores internos positivos',
      icon: 'verified',
      boxCls: 'bg-primary-fixed/35 border-primary-fixed',
      badgeCls: 'bg-primary-fixed text-primary',
    },
    {
      key: 'oportunidades' as const,
      title: 'Oportunidades',
      sub: 'Factores externos favorables',
      icon: 'trending_up',
      boxCls: 'bg-secondary-fixed/35 border-secondary-fixed',
      badgeCls: 'bg-secondary-fixed text-secondary',
    },
    {
      key: 'debilidades' as const,
      title: 'Debilidades',
      sub: 'Áreas internas de mejora',
      icon: 'build_circle',
      boxCls: 'bg-pink-50/80 border-pink-200',
      badgeCls: 'bg-pink-100 text-pink-800',
    },
    {
      key: 'amenazas' as const,
      title: 'Amenazas',
      sub: 'Riesgos del entorno',
      icon: 'shield',
      boxCls: 'bg-surface-container-low border-primary-fixed-dim/70',
      badgeCls: 'bg-tertiary-fixed text-tertiary',
    },
  ];

  const cameCards = [
    {
      letra: 'C',
      titulo: 'Corregir Debilidades',
      texto:
        'Implementar programación escalonada de cargas en horas pico, optimizar rutas de reparto por zona y mantener mantenimiento preventivo semanal en secadoras y planchas.',
      cls: 'bg-pink-50/75 border-pink-200',
      badge: 'bg-pink-100 text-pink-800',
    },
    {
      letra: 'A',
      titulo: 'Afrontar Amenazas',
      texto:
        'Negociar compras por volumen de detergentes biodegradables, usar tecnología de bajo consumo hídrico/eléctrico y diferenciarse del autoservicio mediante cuidado boutique a domicilio.',
      cls: 'bg-surface-container-low border-primary-fixed-dim/70',
      badge: 'bg-tertiary-fixed text-tertiary',
    },
    {
      letra: 'M',
      titulo: 'Mantener Fortalezas',
      texto:
        'Conservar el lavado en tanda única, los insumos hipoalergénicos de alta calidad, la puntualidad del servicio Express 24h y el rastreo transparente por folio.',
      cls: 'bg-primary-fixed/35 border-primary-fixed',
      badge: 'bg-primary-fixed text-primary',
    },
    {
      letra: 'E',
      titulo: 'Explotar Oportunidades',
      texto:
        'Cerrar convenios con Airbnb, hoteles boutique y gimnasios; lanzar suscripciones mensuales familiares y reforzar la captación digital por WhatsApp y redes sociales.',
      cls: 'bg-secondary-fixed/35 border-secondary-fixed',
      badge: 'bg-secondary-fixed text-secondary',
    },
  ];

  return (
    <main className="max-w-[1160px] mx-auto my-7 px-4 space-y-6">
      {/* Matriz FODA Pastel */}
      <section className="bg-surface-container-lowest rounded-[2rem] p-5 sm:p-9 shadow-[0_8px_30px_rgba(90,69,203,0.08)] border border-primary-fixed/70 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-primary-fixed/60 pb-4">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-primary-fixed text-primary font-bold text-xs uppercase tracking-wider mb-2">
              Planeación Estratégica
            </span>
            <h1 className="text-primary font-extrabold text-[26px] sm:text-[34px] m-0">
              Análisis FODA y Matriz CAME
            </h1>
            <p className="text-[14.5px] text-on-surface-variant mt-1 m-0">
              Diagnóstico integral de <strong>Lavandería Las Danis</strong> para toma de decisiones y planes de acción.
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="no-print bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant font-bold px-4 py-2 rounded-full text-[13px] self-start md:self-auto transition-colors"
          >
            Restablecer sugeridos
          </button>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-5">
          {quadrants.map((q) => (
            <div key={q.key} className={`rounded-3xl border p-5 space-y-3 ${q.boxCls}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className={`w-10 h-10 rounded-2xl flex items-center justify-center ${q.badgeCls}`}>
                    <span className="material-symbols-outlined text-xl">{q.icon}</span>
                  </span>
                  <div>
                    <h2 className="font-extrabold text-[18px] text-on-surface m-0">{q.title}</h2>
                    <span className="text-[12px] text-on-surface-variant">{q.sub}</span>
                  </div>
                </div>
                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${q.badgeCls}`}>
                  {fodaData[q.key].length} pts
                </span>
              </div>

              <ul className="space-y-2 m-0 p-0 list-none">
                {fodaData[q.key].map((item, idx) => (
                  <li
                    key={idx}
                    className="group bg-white/90 rounded-xl px-3.5 py-2.5 text-[13.5px] text-on-surface flex items-start justify-between gap-2 border border-white shadow-2xs"
                  >
                    <span>• {item}</span>
                    <button
                      type="button"
                      onClick={() => handleDelete(q.key, idx)}
                      className="no-print opacity-0 group-hover:opacity-100 text-on-surface-variant hover:text-pink-600 font-bold text-sm shrink-0"
                      title="Eliminar"
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Barra para agregar puntos al FODA */}
        <form
          onSubmit={handleAdd}
          className="no-print pt-4 border-t border-primary-fixed/60 flex flex-col sm:flex-row gap-2.5"
        >
          <select
            value={newPoint.quadrant}
            onChange={(e) =>
              setNewPoint((prev) => ({
                ...prev,
                quadrant: e.target.value as keyof typeof DEFAULT_FODA,
              }))
            }
            className="px-4 py-2.5 rounded-full border border-primary-fixed-dim bg-surface-container-low text-[13.5px] font-bold text-primary focus:outline-none"
          >
            <option value="fortalezas">Fortalezas</option>
            <option value="oportunidades">Oportunidades</option>
            <option value="debilidades">Debilidades</option>
            <option value="amenazas">Amenazas</option>
          </select>
          <input
            type="text"
            placeholder="Escribe un nuevo punto estratégico para el FODA..."
            value={newPoint.text}
            onChange={(e) => setNewPoint((prev) => ({ ...prev, text: e.target.value }))}
            className="flex-1 px-4 py-2.5 rounded-full border border-primary-fixed-dim bg-white text-[13.5px] focus:outline-none focus:border-primary"
          />
          <button
            type="submit"
            className="bg-primary hover:bg-primary-container text-on-primary font-bold px-5 py-2.5 rounded-full text-[13.5px] transition-colors"
          >
            + Agregar
          </button>
        </form>
      </section>

      {/* Matriz CAME */}
      <section className="bg-surface-container-lowest rounded-[2rem] p-5 sm:p-9 shadow-[0_8px_30px_rgba(90,69,203,0.08)] border border-primary-fixed/70 space-y-5">
        <div>
          <span className="inline-block px-3.5 py-1 rounded-full bg-secondary-fixed text-secondary font-bold text-xs uppercase tracking-wider mb-2">
            Plan de Acción
          </span>
          <h2 className="text-primary font-extrabold text-[24px] m-0">
            Estrategias CAME
          </h2>
          <p className="text-[14.5px] text-on-surface-variant mt-1 m-0">
            Acciones concretas derivadas del diagnóstico FODA para fortalecer la operación diaria de Lavandería Las Danis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cameCards.map((c) => (
            <div key={c.letra} className={`rounded-2xl border p-5 space-y-2 ${c.cls}`}>
              <div className="flex items-center gap-2.5">
                <span className={`w-9 h-9 rounded-xl font-extrabold text-[16px] flex items-center justify-center ${c.badge}`}>
                  {c.letra}
                </span>
                <h3 className="font-bold text-[17px] text-on-surface m-0">{c.titulo}</h3>
              </div>
              <p className="text-[13.5px] text-on-surface-variant leading-relaxed m-0">
                {c.texto}
              </p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="no-print inline-flex items-center gap-1.5 bg-primary-fixed hover:bg-primary-fixed-dim text-primary font-bold px-5 py-2.5 rounded-full transition-colors"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          <span>Regresar al menú principal</span>
        </button>
      </section>
    </main>
  );
};
