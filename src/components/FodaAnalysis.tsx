import React, { useState } from 'react';

export interface FodaQuadrant {
  title: string;
  type: 'fortalezas' | 'oportunidades' | 'debilidades' | 'amenazas';
  color: {
    bg: string;
    border: string;
    badge: string;
    badgeText: string;
    iconColor: string;
    accent: string;
  };
  icon: string;
  description: string;
  items: string[];
}

const DEFAULT_FODA: Record<string, string[]> = {
  fortalezas: [
    'Cuidado textil especializado: ropa delicada, cobijas King, tenis y peluches.',
    'Uso de insumos hipoalergénicos, neutros y suavizantes biodegradables.',
    'Servicio a domicilio puntual con opción Express y confirmación por WhatsApp.',
    'Plataforma digital interactiva con asignación de folio y rastreo de pedido en vivo.',
  ],
  oportunidades: [
    'Alianzas con Airbnb, hoteles boutique, barberías y gimnasios de la zona.',
    'Lanzamiento de suscripciones o planes mensuales para familias y profesionistas.',
    'Expansión de cobertura de rutas de reparto hacia nuevos fraccionamientos.',
    'Promociones por volumen y descuentos estacionales (lavado de cobijas y edredones).',
  ],
  debilidades: [
    'Capacidad de secadoras y planchado con límite de carga en horas pico.',
    'Dependencia de unidades de transporte y condiciones de tráfico para rutas.',
    'Mayor costo de adquisición de insumos ecológicos frente a detergentes comunes.',
  ],
  amenazas: [
    'Aumento de costos en tarifas de servicios básicos (agua, luz, gas y combustible).',
    'Competencia de lavanderías tradicionales de autoservicio de muy bajo precio.',
    'Condiciones meteorológicas de lluvia severa que puedan retrasar entregas.',
    'Entrada al mercado local de franquicias o aplicaciones de tintorería a domicilio.',
  ],
};

const STORAGE_KEY = 'lavanderia_foda_data_v1';

export const FodaAnalysis: React.FC = () => {
  const [fodaData, setFodaData] = useState<Record<string, string[]>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return DEFAULT_FODA;
  });

  const [newItemText, setNewItemText] = useState<{ [key: string]: string }>({});
  const [addingQuadrant, setAddingQuadrant] = useState<string | null>(null);

  const saveFoda = (updated: Record<string, string[]>) => {
    setFodaData(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddItem = (type: string) => {
    const text = (newItemText[type] || '').trim();
    if (!text) return;
    const updated = {
      ...fodaData,
      [type]: [...(fodaData[type] || []), text],
    };
    saveFoda(updated);
    setNewItemText((prev) => ({ ...prev, [type]: '' }));
    setAddingQuadrant(null);
  };

  const handleDeleteItem = (type: string, index: number) => {
    const updated = {
      ...fodaData,
      [type]: fodaData[type].filter((_, i) => i !== index),
    };
    saveFoda(updated);
  };

  const handleResetDefault = () => {
    if (window.confirm('¿Deseas restablecer el análisis FODA a sus valores originales sugeridos?')) {
      saveFoda(DEFAULT_FODA);
    }
  };

  const quadrants: FodaQuadrant[] = [
    {
      title: 'Fortalezas (Internas)',
      type: 'fortalezas',
      color: {
        bg: 'bg-emerald-50/70',
        border: 'border-emerald-200',
        badge: 'bg-emerald-100',
        badgeText: 'text-emerald-900',
        iconColor: 'text-emerald-600',
        accent: 'focus:border-emerald-500',
      },
      icon: 'verified',
      description: 'Ventajas competitivas y puntos fuertes de Lavandería Las Danis',
      items: fodaData.fortalezas || [],
    },
    {
      title: 'Oportunidades (Externas)',
      type: 'oportunidades',
      color: {
        bg: 'bg-sky-50/70',
        border: 'border-sky-200',
        badge: 'bg-sky-100',
        badgeText: 'text-sky-900',
        iconColor: 'text-sky-600',
        accent: 'focus:border-sky-500',
      },
      icon: 'trending_up',
      description: 'Ocasiones de mercado y áreas de crecimiento estratégico',
      items: fodaData.oportunidades || [],
    },
    {
      title: 'Debilidades (Internas)',
      type: 'debilidades',
      color: {
        bg: 'bg-amber-50/70',
        border: 'border-amber-200',
        badge: 'bg-amber-100',
        badgeText: 'text-amber-950',
        iconColor: 'text-amber-600',
        accent: 'focus:border-amber-500',
      },
      icon: 'build_circle',
      description: 'Factores internos que limitan el rendimiento o requieren mejora',
      items: fodaData.debilidades || [],
    },
    {
      title: 'Amenazas (Externas)',
      type: 'amenazas',
      color: {
        bg: 'bg-rose-50/70',
        border: 'border-rose-200',
        badge: 'bg-rose-100',
        badgeText: 'text-rose-950',
        iconColor: 'text-rose-600',
        accent: 'focus:border-rose-500',
      },
      icon: 'crisis_alert',
      description: 'Riesgos del entorno que podrían afectar la operación del negocio',
      items: fodaData.amenazas || [],
    },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto space-y-space-md animate-fade-in">
      {/* Header Info */}
      <div className="bg-surface-container-lowest rounded-3xl border-2 border-stone-800 p-space-md sm:p-space-lg shadow-xl space-y-space-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm pb-space-sm border-b border-surface-container">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block animate-pulse" />
              <h3 className="font-title-md font-extrabold text-stone-900">
                Matriz de Planeación Estratégica · FODA
              </h3>
            </div>
            <p className="text-xs text-stone-500 mt-0.5">
              Diagnóstico integral de Lavandería Las Danis para toma de decisiones y asignación de recursos
            </p>
          </div>

          <button
            onClick={handleResetDefault}
            className="text-xs px-3 py-1.5 rounded-full bg-surface-container text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors self-start sm:self-auto flex items-center gap-1 font-semibold"
            title="Restaurar puntos sugeridos"
          >
            <span className="material-symbols-outlined text-sm">restart_alt</span>
            <span>Restablecer sugeridos</span>
          </button>
        </div>

        {/* 2x2 Quadrant Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
          {quadrants.map((quad) => (
            <div
              key={quad.type}
              className={`rounded-2xl border-2 ${quad.color.border} ${quad.color.bg} p-space-md flex flex-col justify-between shadow-sm space-y-3 transition-all hover:shadow-md`}
            >
              <div>
                {/* Quadrant Title */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`material-symbols-outlined ${quad.color.iconColor} text-2xl`}>
                      {quad.icon}
                    </span>
                    <h4 className="font-bold text-stone-900 text-sm tracking-tight">
                      {quad.title}
                    </h4>
                  </div>
                  <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${quad.color.badge} ${quad.color.badgeText}`}>
                    {quad.items.length} {quad.items.length === 1 ? 'punto' : 'puntos'}
                  </span>
                </div>
                <p className="text-[11px] text-stone-600 mt-1 italic">
                  {quad.description}
                </p>

                {/* Items List */}
                <ul className="mt-3 space-y-2">
                  {quad.items.map((item, idx) => (
                    <li
                      key={idx}
                      className="group flex items-start justify-between gap-2 bg-white/90 p-2.5 rounded-xl border border-stone-200/80 text-xs text-stone-800 shadow-2xs leading-relaxed"
                    >
                      <div className="flex items-start gap-2">
                        <span className="font-bold text-stone-400 select-none mt-0.5">•</span>
                        <span>{item}</span>
                      </div>
                      <button
                        onClick={() => handleDeleteItem(quad.type, idx)}
                        className="opacity-0 group-hover:opacity-100 text-stone-400 hover:text-red-500 transition-opacity p-0.5"
                        title="Eliminar este punto"
                      >
                        <span className="material-symbols-outlined text-sm">delete</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Add New Item Input */}
              <div className="pt-2 border-t border-stone-200/60">
                {addingQuadrant === quad.type ? (
                  <div className="space-y-1.5">
                    <input
                      type="text"
                      placeholder="Escribe nuevo punto estratégico..."
                      value={newItemText[quad.type] || ''}
                      onChange={(e) =>
                        setNewItemText((prev) => ({ ...prev, [quad.type]: e.target.value }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleAddItem(quad.type);
                      }}
                      className={`w-full text-xs px-3 py-1.5 rounded-xl bg-white border border-stone-300 ${quad.color.accent} focus:outline-none`}
                      autoFocus
                    />
                    <div className="flex items-center gap-1.5 justify-end">
                      <button
                        onClick={() => handleAddItem(quad.type)}
                        className="px-2.5 py-1 rounded-lg bg-stone-900 text-white text-[11px] font-bold hover:bg-stone-800 transition-colors"
                      >
                        Agregar
                      </button>
                      <button
                        onClick={() => setAddingQuadrant(null)}
                        className="px-2.5 py-1 rounded-lg bg-stone-200 text-stone-700 text-[11px] hover:bg-stone-300 transition-colors"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setAddingQuadrant(quad.type)}
                    className="w-full py-1.5 rounded-xl border border-dashed border-stone-300 text-stone-500 hover:text-stone-900 hover:bg-white/80 transition-colors text-xs font-semibold flex items-center justify-center gap-1"
                  >
                    <span className="material-symbols-outlined text-sm">add</span>
                    <span>Añadir punto a {quad.type}</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
