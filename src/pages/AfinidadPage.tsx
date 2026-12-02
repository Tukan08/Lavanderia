import React, { useState } from 'react';
import { PageType } from '../types';

interface PageProps {
  onNavigate: (page: PageType) => void;
}

interface AffinityNote {
  id: string;
  text: string;
}

interface AffinityGroup {
  id: number;
  title: string;
  subtitle: string;
  theme: 'lila' | 'celeste' | 'rosa';
}

const GROUPS: AffinityGroup[] = [
  { id: 1, title: '1. Producción y Lavado', subtitle: 'Kilos procesados, ciclos y productividad', theme: 'lila' },
  { id: 2, title: '2. Calidad Textil', subtitle: 'Desmanchado, clasificación, suavidad y cero daños', theme: 'celeste' },
  { id: 3, title: '3. Mantenimiento', subtitle: 'Disponibilidad de lavadoras, secadoras y planchas', theme: 'rosa' },
  { id: 4, title: '4. Inventarios e Insumos', subtitle: 'Detergentes eco, suavizantes, agua y empaques', theme: 'celeste' },
  { id: 5, title: '5. Logística y Reparto', subtitle: 'Recolección, entregas 24h y rutas a domicilio', theme: 'rosa' },
  { id: 6, title: '6. Ventas y Promoción', subtitle: 'Volumen por kilo, cobijas, tenis y planes', theme: 'lila' },
  { id: 7, title: '7. Servicio al Cliente', subtitle: 'Rastreo por folio, WhatsApp, quejas y retención', theme: 'rosa' },
  { id: 8, title: '8. Recursos Humanos', subtitle: 'Asistencia, capacitación textil y clima laboral', theme: 'lila' },
  { id: 9, title: '9. Seguridad e Higiene', subtitle: 'Uso de EPP, orden 5S y manejo de químicos', theme: 'celeste' },
];

const THEME_STYLES: Record<
  AffinityGroup['theme'],
  { col: string; head: string; border: string; btn: string }
> = {
  lila: {
    col: 'bg-primary-fixed/25 border-primary-fixed',
    head: 'bg-primary-fixed text-on-primary-fixed',
    border: 'border-l-primary',
    btn: 'bg-primary-fixed/70 hover:bg-primary-fixed text-primary',
  },
  celeste: {
    col: 'bg-secondary-fixed/25 border-secondary-fixed',
    head: 'bg-secondary-fixed text-on-secondary-fixed',
    border: 'border-l-secondary',
    btn: 'bg-secondary-fixed/70 hover:bg-secondary-fixed text-secondary',
  },
  rosa: {
    col: 'bg-pink-50/75 border-pink-200',
    head: 'bg-pink-100 text-pink-950',
    border: 'border-l-pink-500',
    btn: 'bg-pink-100/80 hover:bg-pink-200 text-pink-900',
  },
};

const INITIAL_NOTES: Record<number, string[]> = {
  1: [
    'Volumen de ropa lavada por kilo y piezas especiales (KPI 1).',
    'Cumplimiento del programa diario de lavado y secado (KPI 2).',
    'Productividad: kilos procesados por hora-hombre (KPI 3).',
  ],
  2: [
    'Porcentaje de prendas con reproceso por mancha o planchado (KPI 6).',
    'Cumplimiento de clasificación por fibra y color (KPI 7).',
    'Cero prendas dañadas o encogidas por temperatura.',
  ],
  3: [
    'Disponibilidad de lavadoras, secadoras y calderas (KPI 10).',
    'Cumplimiento del mantenimiento preventivo semanal (KPI 12).',
    'Limpieza de filtros y registro de paros o fallas.',
  ],
  4: [
    'Exactitud del inventario de detergentes y suavizantes (KPI 14).',
    'Días de cobertura de insumos hipoalergénicos y bolsas (KPI 15).',
    'Control de dosificación para evitar desperdicio de producto.',
  ],
  5: [
    'Entregas a domicilio realizadas a tiempo en 24h / Express (KPI 17).',
    'Pedidos completos y verificados con folio (KPI 18).',
    'Optimización de rutas por colonia y costo por traslado.',
  ],
  6: [
    'Kilos vendidos y pedidos de cobijas, tenis y peluches (KPI 20).',
    'Conversión de consultas de WhatsApp en recolecciones.',
    'Alianzas con Airbnb, hoteles boutique y gimnasios locales.',
  ],
  7: [
    'Satisfacción general del cliente y reseñas positivas (KPI 23).',
    'Seguimiento en vivo mediante semáforo de estado por folio.',
    'Tiempo de respuesta y resolución de aclaraciones.',
  ],
  8: [
    'Control de ausentismo y puntualidad del equipo (KPI 26).',
    'Capacitación continua en tratamiento de sedas, lanas y linos.',
    'Inducción rápida y ambiente de calidez familiar.',
  ],
  9: [
    'Índice de accidentes e incidentes en planta y reparto (KPI 29).',
    'Uso de equipo de protección y ventilación en área de planchado.',
    'Aplicación semanal de 5S y manejo seguro de detergentes.',
  ],
};

const STORAGE_KEY = 'lasDanis_afinidad_v1';

function buildInitialBoard(): Record<number, AffinityNote[]> {
  let counter = 1;
  const board: Record<number, AffinityNote[]> = {};
  GROUPS.forEach((g) => {
    board[g.id] = (INITIAL_NOTES[g.id] || []).map((text) => ({
      id: `note-${counter++}`,
      text,
    }));
  });
  return board;
}

export const AfinidadPage: React.FC<PageProps> = ({ onNavigate }) => {
  const [board, setBoard] = useState<Record<number, AffinityNote[]>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return buildInitialBoard();
  });

  const [dragged, setDragged] = useState<{ noteId: string; fromGroup: number } | null>(null);
  const [dragOverGroup, setDragOverGroup] = useState<number | null>(null);

  const persist = (next: Record<number, AffinityNote[]>) => {
    setBoard(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const addNote = (groupId: number) => {
    const next = {
      ...board,
      [groupId]: [
        ...(board[groupId] || []),
        { id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, text: 'Escribe una idea...' },
      ],
    };
    persist(next);
  };

  const updateNoteText = (groupId: number, noteId: string, text: string) => {
    const next = {
      ...board,
      [groupId]: (board[groupId] || []).map((n) => (n.id === noteId ? { ...n, text } : n)),
    };
    persist(next);
  };

  const deleteNote = (groupId: number, noteId: string) => {
    const next = {
      ...board,
      [groupId]: (board[groupId] || []).filter((n) => n.id !== noteId),
    };
    persist(next);
  };

  const handleDrop = (targetGroup: number) => {
    setDragOverGroup(null);
    if (!dragged || dragged.fromGroup === targetGroup) {
      setDragged(null);
      return;
    }
    const movingNote = (board[dragged.fromGroup] || []).find((n) => n.id === dragged.noteId);
    if (!movingNote) {
      setDragged(null);
      return;
    }
    const next = {
      ...board,
      [dragged.fromGroup]: (board[dragged.fromGroup] || []).filter((n) => n.id !== dragged.noteId),
      [targetGroup]: [...(board[targetGroup] || []), movingNote],
    };
    persist(next);
    setDragged(null);
  };

  const resetBoard = () => {
    if (!window.confirm('¿Restablecer las ideas originales del Diagrama de Afinidad de Lavandería Las Danis?')) {
      return;
    }
    persist(buildInitialBoard());
  };

  return (
    <main className="max-w-[1320px] mx-auto my-7 px-4">
      <article className="bg-surface-container-lowest rounded-[2rem] p-5 sm:p-9 shadow-[0_8px_30px_rgba(90,69,203,0.08)] border border-primary-fixed/70">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-secondary-fixed text-secondary font-bold text-xs uppercase tracking-wider mb-2">
              Agrupación por Áreas
            </span>
            <h1 className="text-primary font-extrabold text-[26px] sm:text-[34px] mt-0 mb-1.5">
              Diagrama de Afinidad
            </h1>
            <p className="text-[14.5px] text-on-surface-variant leading-relaxed m-0 max-w-3xl">
              Organización visual de ideas e indicadores clave para <strong>Lavandería Las Danis</strong>. Arrastra las tarjetas entre las 9 áreas funcionales o edítalas directamente.
            </p>
          </div>
          <div className="no-print flex flex-wrap gap-2">
            <button
              type="button"
              onClick={resetBoard}
              className="bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant font-bold px-4 py-2 rounded-full text-[13px] transition-colors"
            >
              Restablecer ideas
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="bg-secondary-fixed hover:bg-secondary-fixed-dim text-on-secondary-fixed font-bold px-4 py-2 rounded-full text-[13px] transition-colors"
            >
              Imprimir diagrama
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {GROUPS.map((group) => {
            const notes = board[group.id] || [];
            const isOver = dragOverGroup === group.id;
            const st = THEME_STYLES[group.theme];

            return (
              <section
                key={group.id}
                className={`rounded-3xl border flex flex-col overflow-hidden transition-all ${st.col}`}
              >
                <div className={`px-4 py-3 ${st.head}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-[15px]">{group.title}</span>
                    <span className="text-[11px] font-bold bg-white/75 px-2 py-0.5 rounded-full">
                      {notes.length}
                    </span>
                  </div>
                  <small className="block font-medium opacity-85 mt-0.5 text-[12px]">
                    {group.subtitle}
                  </small>
                </div>

                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOverGroup(group.id);
                  }}
                  onDragLeave={() => setDragOverGroup(null)}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleDrop(group.id);
                  }}
                  className={`p-3 flex flex-col gap-2.5 flex-1 min-h-[155px] transition-all ${
                    isOver ? 'ring-2 ring-dashed ring-primary ring-inset bg-white/60' : ''
                  }`}
                >
                  {notes.map((note) => (
                    <div
                      key={note.id}
                      draggable
                      onDragStart={() => setDragged({ noteId: note.id, fromGroup: group.id })}
                      onDragEnd={() => {
                        setDragged(null);
                        setDragOverGroup(null);
                      }}
                      className={`bg-white rounded-2xl p-3 border border-white border-l-4 ${st.border} shadow-sm hover:shadow transition-all relative cursor-grab active:cursor-grabbing`}
                    >
                      <button
                        type="button"
                        onClick={() => deleteNote(group.id, note.id)}
                        title="Eliminar idea"
                        className="no-print absolute top-2 right-2.5 text-on-surface-variant/50 hover:text-pink-600 text-[16px] leading-none font-bold"
                      >
                        ×
                      </button>
                      <textarea
                        aria-label="Editar idea"
                        value={note.text}
                        onChange={(e) => updateNoteText(group.id, note.id, e.target.value)}
                        rows={2}
                        className="w-full resize-none border-0 bg-transparent text-[13px] leading-snug text-on-surface outline-none p-0 pr-5"
                      />
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => addNote(group.id)}
                  className={`no-print mx-3 mb-3 py-2 rounded-xl font-bold text-[12.5px] transition-colors ${st.btn}`}
                >
                  + Agregar idea
                </button>
              </section>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="no-print inline-flex items-center gap-1.5 mt-6 bg-primary-fixed hover:bg-primary-fixed-dim text-primary font-bold px-5 py-2.5 rounded-full transition-colors"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          <span>Regresar al menú principal</span>
        </button>
      </article>
    </main>
  );
};
