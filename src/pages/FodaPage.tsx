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

  return (
    <main className="max-w-[1200px] mx-auto my-7 px-4 space-y-8">
      {/* Título */}
      <div className="bg-[#354b60] text-white text-center py-5 px-4 rounded-[10px] shadow-sm">
        <h1 className="m-0 text-[26px] sm:text-[32px] font-semibold tracking-[2px]">
          ANÁLISIS FODA Y CAME
        </h1>
        <p className="text-[14px] text-white/85 mt-1 mb-0">
          Diagnóstico estratégico integral de Lavandería Las Danis
        </p>
      </div>

      {/* Layout FODA clásico del profesor con cruz central y círculo de 4 colores */}
      <section className="relative bg-[#f7f3ef] rounded-[12px] p-5 sm:p-8 border border-[#e3ddd5] shadow-sm">
        <div className="relative grid grid-cols-1 md:grid-cols-[1fr_290px_1fr] md:grid-rows-2 gap-6 items-center min-h-[620px]">
          {/* Líneas centrales en desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[5px] -translate-x-1/2 bg-[#354b60] z-0" />
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-[5px] -translate-y-1/2 bg-[#354b60] z-0" />

          {/* FORTALEZAS */}
          <div className="relative z-10 bg-[#f7f3ef] p-4 rounded-lg md:col-start-1 md:row-start-1">
            <h2 className="text-[23px] font-bold text-center text-[#ae3d25] mb-3">FORTALEZAS</h2>
            <ul className="list-disc pl-6 space-y-1.5 text-[15px] leading-relaxed text-[#3d4d5b]">
              {fodaData.fortalezas.map((item, idx) => (
                <li key={idx} className="group relative pr-5">
                  <span>{item}</span>
                  <button
                    type="button"
                    onClick={() => handleDelete('fortalezas', idx)}
                    className="no-print opacity-0 group-hover:opacity-100 absolute right-0 top-0 text-red-600 font-bold text-sm"
                    title="Eliminar"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* OPORTUNIDADES */}
          <div className="relative z-10 bg-[#f7f3ef] p-4 rounded-lg md:col-start-3 md:row-start-1">
            <h2 className="text-[23px] font-bold text-center text-[#708477] mb-3">OPORTUNIDADES</h2>
            <ul className="list-disc pl-6 space-y-1.5 text-[15px] leading-relaxed text-[#3d4d5b]">
              {fodaData.oportunidades.map((item, idx) => (
                <li key={idx} className="group relative pr-5">
                  <span>{item}</span>
                  <button
                    type="button"
                    onClick={() => handleDelete('oportunidades', idx)}
                    className="no-print opacity-0 group-hover:opacity-100 absolute right-0 top-0 text-red-600 font-bold text-sm"
                    title="Eliminar"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* CÍRCULO CENTRAL */}
          <div className="relative z-20 flex items-center justify-center md:col-start-2 md:row-start-1 md:row-span-2 order-first md:order-none py-3">
            <div
              className="w-[230px] h-[230px] sm:w-[270px] sm:h-[270px] rounded-full flex items-center justify-center relative shadow-md"
              style={{
                background:
                  'conic-gradient(#708477 0deg 90deg, #b99a37 90deg 180deg, #62819b 180deg 270deg, #ae3d25 270deg 360deg)',
              }}
            >
              <div className="w-[155px] h-[155px] sm:w-[185px] sm:h-[185px] rounded-full bg-[#f7f3ef] border-[5px] border-[#dedbd6] flex items-center justify-center">
                <span className="text-[40px] sm:text-[46px] font-bold text-[#354b60]">FODA</span>
              </div>
            </div>
          </div>

          {/* DEBILIDADES */}
          <div className="relative z-10 bg-[#f7f3ef] p-4 rounded-lg md:col-start-1 md:row-start-2">
            <h2 className="text-[23px] font-bold text-center text-[#62819b] mb-3">DEBILIDADES</h2>
            <ul className="list-disc pl-6 space-y-1.5 text-[15px] leading-relaxed text-[#3d4d5b]">
              {fodaData.debilidades.map((item, idx) => (
                <li key={idx} className="group relative pr-5">
                  <span>{item}</span>
                  <button
                    type="button"
                    onClick={() => handleDelete('debilidades', idx)}
                    className="no-print opacity-0 group-hover:opacity-100 absolute right-0 top-0 text-red-600 font-bold text-sm"
                    title="Eliminar"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* AMENAZAS */}
          <div className="relative z-10 bg-[#f7f3ef] p-4 rounded-lg md:col-start-3 md:row-start-2">
            <h2 className="text-[23px] font-bold text-center text-[#b99a37] mb-3">AMENAZAS</h2>
            <ul className="list-disc pl-6 space-y-1.5 text-[15px] leading-relaxed text-[#3d4d5b]">
              {fodaData.amenazas.map((item, idx) => (
                <li key={idx} className="group relative pr-5">
                  <span>{item}</span>
                  <button
                    type="button"
                    onClick={() => handleDelete('amenazas', idx)}
                    className="no-print opacity-0 group-hover:opacity-100 absolute right-0 top-0 text-red-600 font-bold text-sm"
                    title="Eliminar"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Barra rápida para agregar punto al FODA */}
        <form
          onSubmit={handleAdd}
          className="no-print mt-6 pt-5 border-t border-[#dcd6cc] flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center"
        >
          <select
            value={newPoint.quadrant}
            onChange={(e) =>
              setNewPoint((prev) => ({
                ...prev,
                quadrant: e.target.value as keyof typeof DEFAULT_FODA,
              }))
            }
            className="px-3 py-2 rounded-[6px] border border-[#cbd5e1] bg-white text-[14px] font-semibold text-[#354b60]"
          >
            <option value="fortalezas">Fortalezas</option>
            <option value="oportunidades">Oportunidades</option>
            <option value="debilidades">Debilidades</option>
            <option value="amenazas">Amenazas</option>
          </select>
          <input
            type="text"
            placeholder="Agregar nuevo punto al FODA..."
            value={newPoint.text}
            onChange={(e) => setNewPoint((prev) => ({ ...prev, text: e.target.value }))}
            className="flex-1 px-3 py-2 rounded-[6px] border border-[#cbd5e1] bg-white text-[14px]"
          />
          <button
            type="submit"
            className="bg-[#354b60] hover:bg-[#27394a] text-white font-bold px-4 py-2 rounded-[6px] text-[14px]"
          >
            + Agregar
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="bg-[#e5e7eb] hover:bg-[#d1d5db] text-[#27313a] font-bold px-4 py-2 rounded-[6px] text-[14px]"
          >
            Restablecer
          </button>
        </form>
      </section>

      {/* ANÁLISIS CAME */}
      <section className="bg-white rounded-[12px] p-6 sm:p-9 shadow-[0_4px_15px_rgba(0,0,0,0.08)]">
        <h2 className="text-center text-[#354b60] text-[26px] font-bold mt-0 mb-2">
          ANÁLISIS CAME
        </h2>
        <p className="text-center text-[#4b5851] max-w-2xl mx-auto mb-6 leading-relaxed text-[15px]">
          El análisis CAME complementa al FODA, ya que permite establecer acciones concretas para mejorar la operación y competitividad de <strong>Lavandería Las Danis</strong>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 border-l-[5px] border-l-[#708477] bg-[#f5f5f2] rounded-r-[6px]">
            <h3 className="mt-0 mb-2 text-[#354b60] font-bold text-[18px]">
              C - Corregir debilidades
            </h3>
            <p className="text-[14.5px] leading-relaxed text-[#3d4d5b] m-0">
              Implementar programación escalonada de cargas en horas pico, optimizar rutas de reparto por zona y establecer mantenimiento preventivo semanal en secadoras y planchas.
            </p>
          </div>

          <div className="p-5 border-l-[5px] border-l-[#b99a37] bg-[#f5f5f2] rounded-r-[6px]">
            <h3 className="mt-0 mb-2 text-[#354b60] font-bold text-[18px]">
              A - Afrontar amenazas
            </h3>
            <p className="text-[14.5px] leading-relaxed text-[#3d4d5b] m-0">
              Negociar compras por volumen de detergentes biodegradables, usar tecnología de bajo consumo hídrico/eléctrico y diferenciarse del autoservicio mediante cuidado boutique y entrega a domicilio.
            </p>
          </div>

          <div className="p-5 border-l-[5px] border-l-[#ae3d25] bg-[#f5f5f2] rounded-r-[6px]">
            <h3 className="mt-0 mb-2 text-[#354b60] font-bold text-[18px]">
              M - Mantener fortalezas
            </h3>
            <p className="text-[14.5px] leading-relaxed text-[#3d4d5b] m-0">
              Conservar el lavado en tanda única, los insumos hipoalergénicos de alta calidad, la puntualidad del servicio Express 24h y el rastreo transparente por folio.
            </p>
          </div>

          <div className="p-5 border-l-[5px] border-l-[#62819b] bg-[#f5f5f2] rounded-r-[6px]">
            <h3 className="mt-0 mb-2 text-[#354b60] font-bold text-[18px]">
              E - Explotar oportunidades
            </h3>
            <p className="text-[14.5px] leading-relaxed text-[#3d4d5b] m-0">
              Cerrar convenios con Airbnb, hoteles boutique y gimnasios; lanzar suscripciones mensuales familiares y reforzar la captación digital por WhatsApp y redes sociales.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="no-print inline-block mt-6 bg-[#55b98b] hover:bg-[#b8ebd2] text-[#133523] font-bold px-5 py-3 rounded-[6px] border border-[#256f4e] transition-colors"
        >
          ← Regresar al menú principal
        </button>
      </section>
    </main>
  );
};
