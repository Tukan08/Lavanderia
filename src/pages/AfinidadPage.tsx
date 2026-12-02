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
  headerBg: string;
}

const GROUPS: AffinityGroup[] = [
  { id: 1, title: '1. Producción y Lavado', subtitle: 'Kilos procesados, ciclos y productividad', headerBg: '#2d8145' },
  { id: 2, title: '2. Calidad Textil', subtitle: 'Desmanchado, clasificación, suavidad y cero daños', headerBg: '#4777a8' },
  { id: 3, title: '3. Mantenimiento', subtitle: 'Disponibilidad de lavadoras, secadoras y planchas', headerBg: '#b66a32' },
  { id: 4, title: '4. Inventarios e Insumos', subtitle: 'Detergentes eco, suavizantes, agua y empaques', headerBg: '#80695e' },
  { id: 5, title: '5. Logística y Reparto', subtitle: 'Recolección, entregas 24h y rutas a domicilio', headerBg: '#4d9b91' },
  { id: 6, title: '6. Ventas y Promoción', subtitle: 'Volumen por kilo, cobijas, tenis y planes', headerBg: '#9b5555' },
  { id: 7, title: '7. Servicio al Cliente', subtitle: 'Rastreo por folio, WhatsApp, quejas y retención', headerBg: '#687b43' },
  { id: 8, title: '8. Recursos Humanos', subtitle: 'Asistencia, capacitación textil y clima laboral', headerBg: '#6c63a6' },
  { id: 9, title: '9. Seguridad e Higiene', subtitle: 'Uso de EPP, orden 5S y manejo de químicos', headerBg: '#52616b' },
];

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

const NOTE_COLORS = ['#fff2a8', '#dceaf8', '#dff1d9'];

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
    <main className="max-w-[1400px] mx-auto my-7 px-4">
      <article className="bg-white rounded-[12px] p-5 sm:p-8 shadow-[0_5px_20px_rgba(0,0,0,0.08)]">
        <h1 className="text-[#256f4e] font-bold text-[26px] sm:text-[36px] mt-0 mb-2">
          Diagrama de Afinidad
        </h1>
        <p className="text-[15px] text-[#555] leading-relaxed mb-5">
          Organización de los temas e indicadores clave de desempeño (KPI) propuestos para{' '}
          <strong>Lavandería Las Danis</strong>. Las ideas se agrupan por área funcional para facilitar su análisis, seguimiento y mejora continua.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {GROUPS.map((group) => {
            const notes = board[group.id] || [];
            const isOver = dragOverGroup === group.id;
            return (
              <section
                key={group.id}
                className="rounded-[8px] overflow-hidden min-h-[250px] flex flex-col border border-[#ddd] bg-[#f8f7f4]"
              >
                <div className="px-3.5 py-3 text-white font-bold" style={{ backgroundColor: group.headerBg }}>
                  <div className="text-[15px]">{group.title}</div>
                  <small className="block font-normal opacity-90 mt-0.5 text-[12px] leading-snug">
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
                  className={`p-3 flex flex-wrap content-start gap-2.5 flex-1 min-h-[150px] transition-all ${
                    isOver ? 'outline-[3px] outline-dashed outline-[#4b9d61] -outline-offset-4 bg-[#eef7f1]' : ''
                  }`}
                >
                  {notes.map((note, idx) => (
                    <div
                      key={note.id}
                      draggable
                      onDragStart={() => setDragged({ noteId: note.id, fromGroup: group.id })}
                      onDragEnd={() => {
                        setDragged(null);
                        setDragOverGroup(null);
                      }}
                      style={{ backgroundColor: NOTE_COLORS[idx % NOTE_COLORS.length] }}
                      className="w-[calc(50%-5px)] min-h-[86px] p-2.5 pt-3 shadow-[0_2px_5px_rgba(0,0,0,0.14)] relative -rotate-[0.4deg] cursor-grab active:cursor-grabbing"
                    >
                      <button
                        type="button"
                        onClick={() => deleteNote(group.id, note.id)}
                        title="Eliminar idea"
                        className="no-print absolute top-0.5 right-1.5 text-[#333] opacity-55 hover:opacity-100 text-[16px] leading-none font-bold"
                      >
                        ×
                      </button>
                      <textarea
                        aria-label="Editar idea"
                        value={note.text}
                        onChange={(e) => updateNoteText(group.id, note.id, e.target.value)}
                        className="w-full min-h-[62px] resize-y border-0 bg-transparent text-[12px] leading-[1.35] text-[#25302a] outline-none p-0 pr-3"
                      />
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => addNote(group.id)}
                  className="no-print mx-3 mb-3 py-2 border border-[#b8c8b9] rounded-[5px] bg-[#e4f2e5] hover:bg-[#d1ead4] text-[#214b2a] font-bold text-[13px] transition-colors"
                >
                  + Agregar idea
                </button>
              </section>
            );
          })}
        </div>

        <div className="no-print flex flex-wrap items-center justify-center gap-3 mt-6">
          <button
            type="button"
            onClick={resetBoard}
            className="bg-[#e5e7eb] hover:bg-[#d1d5db] text-[#27313a] font-bold px-4 py-2.5 rounded-[6px] text-[14px]"
          >
            Restablecer ideas
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="bg-[#55b98b] hover:bg-[#b8ebd2] text-[#133523] border border-[#256f4e] font-bold px-4 py-2.5 rounded-[6px] text-[14px]"
          >
            Imprimir diagrama
          </button>
          <button
            type="button"
            onClick={() => onNavigate('inicio')}
            className="bg-[#493b7e] hover:bg-[#3a2e68] text-white font-bold px-4 py-2.5 rounded-[6px] text-[14px]"
          >
            ← Regresar al menú principal
          </button>
        </div>

        <p className="no-print text-[13px] text-[#666] mt-3.5 text-center">
          Puedes editar las notas directamente, agregar nuevas y arrastrarlas entre las 9 áreas funcionales.
        </p>
      </article>
    </main>
  );
};
