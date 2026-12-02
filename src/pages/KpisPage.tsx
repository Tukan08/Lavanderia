import React, { useState } from 'react';
import { PageType } from '../types';

interface PageProps {
  onNavigate: (page: PageType) => void;
}

interface KpiRow {
  no: number;
  nombre: string;
  objetivo: string;
  formula: string;
  frecuencia: string;
  responsable: string;
  registro: string;
}

interface KpiArea {
  id: string;
  shortTitle: string;
  titulo: string;
  theme: 'lila' | 'celeste' | 'rosa';
  rows: KpiRow[];
}

const KPI_AREAS: KpiArea[] = [
  {
    id: 'produccion',
    shortTitle: 'Lavado y Producción',
    titulo: 'Área de Producción y Lavado',
    theme: 'lila',
    rows: [
      {
        no: 1,
        nombre: 'Volumen de lavado procesado',
        objetivo: 'Medir la cantidad de kilos de ropa y piezas especiales lavadas para controlar la carga operativa.',
        formula: 'Σ kg lavados + Σ piezas especiales (cobijas, tenis, peluches)',
        frecuencia: 'Diaria',
        responsable: 'Encargado de planta',
        registro: 'Bitácora diaria de recepción y folios',
      },
      {
        no: 2,
        nombre: 'Cumplimiento del plan diario de lavado',
        objetivo: 'Asegurar que los pedidos programados para el día se completen en tiempo.',
        formula: '(Pedidos completados en el día ÷ Pedidos programados) × 100',
        frecuencia: 'Diaria',
        responsable: 'Jefe de operación',
        registro: 'Tablero de control de órdenes',
      },
      {
        no: 3,
        nombre: 'Productividad de la mano de obra',
        objetivo: 'Incrementar los kilos de ropa procesados (lavado, secado y doblado) por hora-hombre.',
        formula: 'Kilos entregados conformes ÷ Horas-hombre trabajadas',
        frecuencia: 'Semanal',
        responsable: 'Jefe de operación',
        registro: 'Bitácora de producción y asistencia',
      },
      {
        no: 4,
        nombre: 'Tiempo promedio de ciclo por pedido',
        objetivo: 'Reducir el tiempo total desde la recepción hasta el empaque final del pedido.',
        formula: 'Σ (hora de empaque − hora de recepción) ÷ Número de pedidos',
        frecuencia: 'Semanal',
        responsable: 'Encargado de planta',
        registro: 'Sistema digital de folios',
      },
      {
        no: 5,
        nombre: 'Utilización de capacidad instalada',
        objetivo: 'Aprovechar eficientemente la capacidad de carga de lavadoras y secadoras.',
        formula: '(Kilos lavados en el periodo ÷ Capacidad máxima teórica) × 100',
        frecuencia: 'Mensual',
        responsable: 'Gerencia',
        registro: 'Bitácora de cargas y ficha técnica',
      },
    ],
  },
  {
    id: 'calidad',
    shortTitle: 'Calidad Textil',
    titulo: 'Área de Calidad Textil',
    theme: 'celeste',
    rows: [
      {
        no: 6,
        nombre: 'Porcentaje de prendas con reproceso',
        objetivo: 'Reducir la proporción de prendas que requieren segundo lavado o replanchado.',
        formula: '(Prendas reprocesadas ÷ Total de prendas procesadas) × 100',
        frecuencia: 'Semanal',
        responsable: 'Inspector de calidad',
        registro: 'Hoja de control de calidad y empaque',
      },
      {
        no: 7,
        nombre: 'Cumplimiento de clasificación por fibra y color',
        objetivo: 'Evitar accidentes de desteñido o encogimiento separando adecuadamente cada tanda.',
        formula: '(Tandas clasificadas conforme a protocolo ÷ Total de tandas) × 100',
        frecuencia: 'Semanal',
        responsable: 'Operador de lavado',
        registro: 'Checklist de tanda única',
      },
      {
        no: 8,
        nombre: 'Pedidos aprobados a la primera',
        objetivo: 'Aumentar los pedidos que pasan la inspección final de aroma, doblado e inventario sin observaciones.',
        formula: '(Pedidos aprobados en primera revisión ÷ Pedidos inspeccionados) × 100',
        frecuencia: 'Semanal',
        responsable: 'Inspector de calidad',
        registro: 'Registro de inspección final',
      },
      {
        no: 9,
        nombre: 'Apego a dosificación eco-amigable',
        objetivo: 'Asegurar el uso exacto de detergente hipoalergénico y suavizante biodegradable por carga.',
        formula: '(Cargas con dosificación dentro de estándar ÷ Total de cargas) × 100',
        frecuencia: 'Semanal',
        responsable: 'Operador de lavado',
        registro: 'Bitácora de dosificación e insumos',
      },
    ],
  },
  {
    id: 'mantenimiento',
    shortTitle: 'Mantenimiento',
    titulo: 'Área de Mantenimiento de Equipos',
    theme: 'rosa',
    rows: [
      {
        no: 10,
        nombre: 'Disponibilidad de lavadoras y secadoras',
        objetivo: 'Maximizar el tiempo disponible de operación de los equipos de lavado, secado y planchado.',
        formula: '((Tiempo programado − Tiempo de paro) ÷ Tiempo programado) × 100',
        frecuencia: 'Semanal',
        responsable: 'Encargado de mantenimiento',
        registro: 'Bitácora de paros de maquinaria',
      },
      {
        no: 11,
        nombre: 'Tiempo medio entre fallas (MTBF)',
        objetivo: 'Incrementar el tiempo promedio de operación continua sin fallas mecánicas o eléctricas.',
        formula: 'Horas totales de operación ÷ Número de fallas',
        frecuencia: 'Mensual',
        responsable: 'Encargado de mantenimiento',
        registro: 'Historial de mantenimiento de equipos',
      },
      {
        no: 12,
        nombre: 'Cumplimiento del mantenimiento preventivo',
        objetivo: 'Asegurar la limpieza de filtros, revisión de mangueras, quemadores y planchas programadas.',
        formula: '(Actividades preventivas realizadas ÷ Actividades programadas) × 100',
        frecuencia: 'Mensual',
        responsable: 'Encargado de mantenimiento',
        registro: 'Programa de mantenimiento preventivo',
      },
      {
        no: 13,
        nombre: 'Paros no programados',
        objetivo: 'Disminuir interrupciones imprevistas durante jornadas de alta demanda.',
        formula: '(Horas de paro no programado ÷ Horas programadas) × 100',
        frecuencia: 'Semanal',
        responsable: 'Encargado de mantenimiento',
        registro: 'Bitácora de paros',
      },
    ],
  },
  {
    id: 'inventarios',
    shortTitle: 'Inventarios',
    titulo: 'Área de Inventarios e Insumos',
    theme: 'celeste',
    rows: [
      {
        no: 14,
        nombre: 'Exactitud del inventario de insumos',
        objetivo: 'Mantener concordancia entre existencias físicas de detergentes, suavizantes y bolsas y el registro.',
        formula: '(Insumos cuyo conteo coincide con registro ÷ Total de insumos contados) × 100',
        frecuencia: 'Mensual',
        responsable: 'Encargado de almacén',
        registro: 'Conteo físico y kardex de insumos',
      },
      {
        no: 15,
        nombre: 'Días de cobertura de insumos clave',
        objetivo: 'Evitar desabasto de detergente hipoalergénico, neutro, quita-manchas y fundas compostables.',
        formula: 'Existencia actual del insumo ÷ Consumo diario promedio',
        frecuencia: 'Semanal',
        responsable: 'Encargado de almacén',
        registro: 'Kardex de insumos',
      },
      {
        no: 16,
        nombre: 'Cumplimiento de proveedores',
        objetivo: 'Asegurar que los proveedores entreguen insumos ecológicos completos y a tiempo.',
        formula: '(Entregas completas y a tiempo ÷ Entregas recibidas) × 100',
        frecuencia: 'Mensual',
        responsable: 'Encargado de compras',
        registro: 'Órdenes de compra y notas de remisión',
      },
    ],
  },
  {
    id: 'logistica',
    shortTitle: 'Logística',
    titulo: 'Área de Logística y Reparto',
    theme: 'rosa',
    rows: [
      {
        no: 17,
        nombre: 'Entregas a tiempo (24h / Express)',
        objetivo: 'Incrementar el porcentaje de pedidos entregados dentro de la franja horaria pactada.',
        formula: '(Entregas realizadas a tiempo ÷ Entregas totales) × 100',
        frecuencia: 'Semanal',
        responsable: 'Coordinador de reparto',
        registro: 'Sistema de rastreo y folios',
      },
      {
        no: 18,
        nombre: 'Pedidos completos y verificados',
        objetivo: 'Garantizar que cada entrega incluya el 100% de las prendas inventariadas al inicio.',
        formula: '(Pedidos entregados sin faltantes ÷ Total de pedidos entregados) × 100',
        frecuencia: 'Semanal',
        responsable: 'Coordinador de reparto',
        registro: 'Inventario digital por folio',
      },
      {
        no: 19,
        nombre: 'Costo de traslado por pedido',
        objetivo: 'Optimizar el gasto en combustible y mantenimiento por cada recolección y entrega.',
        formula: 'Costo total de transporte ÷ Total de pedidos atendidos',
        frecuencia: 'Mensual',
        responsable: 'Coordinador de reparto',
        registro: 'Bitácora de rutas y combustible',
      },
    ],
  },
  {
    id: 'ventas',
    shortTitle: 'Ventas y Clientes',
    titulo: 'Área de Ventas y Servicio al Cliente',
    theme: 'lila',
    rows: [
      {
        no: 20,
        nombre: 'Volumen de ventas por línea de servicio',
        objetivo: 'Monitorear ingresos y demanda en ropa por kilo, cobijas, tenis y peluches.',
        formula: 'Σ ingresos del periodo por categoría de servicio',
        frecuencia: 'Mensual',
        responsable: 'Gerencia / Administración',
        registro: 'Panel de administración y cortes',
      },
      {
        no: 21,
        nombre: 'Cumplimiento de meta mensual de ventas',
        objetivo: 'Alcanzar o superar el presupuesto de ventas establecido para Lavandería Las Danis.',
        formula: '(Ventas reales ÷ Meta de ventas) × 100',
        frecuencia: 'Mensual',
        responsable: 'Gerencia',
        registro: 'Reporte mensual de ventas',
      },
      {
        no: 22,
        nombre: 'Conversión de solicitudes web y WhatsApp',
        objetivo: 'Incrementar la proporción de consultas que se convierten en recolecciones confirmadas.',
        formula: '(Recolecciones confirmadas ÷ Consultas recibidas) × 100',
        frecuencia: 'Mensual',
        responsable: 'Atención a clientes',
        registro: 'Registro de WhatsApp y Agendar',
      },
      {
        no: 23,
        nombre: 'Satisfacción del cliente',
        objetivo: 'Medir la percepción de limpieza, aroma, suavidad y puntualidad del servicio.',
        formula: 'Promedio de calificaciones en encuesta de satisfacción (1 a 5)',
        frecuencia: 'Trimestral',
        responsable: 'Atención a clientes',
        registro: 'Encuesta post-entrega',
      },
      {
        no: 24,
        nombre: 'Quejas por cada 100 pedidos entregados',
        objetivo: 'Reducir inconformidades relacionadas con manchas, retrasos o cuidado de prendas.',
        formula: '(Número de quejas ÷ Pedidos entregados) × 100',
        frecuencia: 'Mensual',
        responsable: 'Atención a clientes',
        registro: 'Bitácora de aclaraciones',
      },
      {
        no: 25,
        nombre: 'Retención de clientes frecuentes',
        objetivo: 'Fidelizar a hogares y clientes comerciales que solicitan servicio de forma recurrente.',
        formula: '(Clientes que repiten pedido ÷ Total de clientes del periodo anterior) × 100',
        frecuencia: 'Trimestral',
        responsable: 'Gerencia',
        registro: 'Padrón de clientes y folios',
      },
    ],
  },
  {
    id: 'rh',
    shortTitle: 'RH y Seguridad',
    titulo: 'Área de Recursos Humanos y Seguridad',
    theme: 'celeste',
    rows: [
      {
        no: 26,
        nombre: 'Ausentismo del personal',
        objetivo: 'Reducir faltas injustificadas que afecten la continuidad del servicio.',
        formula: '(Jornadas perdidas por ausentismo ÷ Jornadas programadas) × 100',
        frecuencia: 'Mensual',
        responsable: 'Gerencia',
        registro: 'Control de asistencia',
      },
      {
        no: 27,
        nombre: 'Cumplimiento de capacitación textil',
        objetivo: 'Asegurar que todo el personal domine el manejo de telas delicadas y químicos eco.',
        formula: '(Capacitaciones realizadas ÷ Capacitaciones programadas) × 100',
        frecuencia: 'Trimestral',
        responsable: 'Gerencia',
        registro: 'Lista de asistencia a talleres',
      },
      {
        no: 28,
        nombre: 'Rotación de personal',
        objetivo: 'Mantener estabilidad laboral en el equipo de Lavandería Las Danis.',
        formula: 'Número de bajas registradas en el mes',
        frecuencia: 'Mensual',
        responsable: 'Gerencia',
        registro: 'Registro de personal',
      },
      {
        no: 29,
        nombre: 'Índice de seguridad e higiene (5S)',
        objetivo: 'Prevenir accidentes térmicos, químicos o ergonómicos y mantener áreas limpias y ordenadas.',
        formula: '(Inspecciones 5S aprobadas sin hallazgos críticos ÷ Inspecciones realizadas) × 100',
        frecuencia: 'Semanal',
        responsable: 'Encargado de planta',
        registro: 'Checklist semanal de seguridad e higiene',
      },
    ],
  },
];

const AREA_THEME: Record<KpiArea['theme'], { box: string; pill: string; num: string }> = {
  lila: {
    box: 'bg-primary-fixed/25 border-primary-fixed',
    pill: 'bg-primary-fixed text-primary',
    num: 'bg-primary text-white',
  },
  celeste: {
    box: 'bg-secondary-fixed/25 border-secondary-fixed',
    pill: 'bg-secondary-fixed text-secondary',
    num: 'bg-secondary text-white',
  },
  rosa: {
    box: 'bg-pink-50/75 border-pink-200',
    pill: 'bg-pink-100 text-pink-800',
    num: 'bg-pink-600 text-white',
  },
};

export const KpisPage: React.FC<PageProps> = ({ onNavigate }) => {
  const [selectedArea, setSelectedArea] = useState<string>('todas');

  const visibleAreas =
    selectedArea === 'todas'
      ? KPI_AREAS
      : KPI_AREAS.filter((area) => area.id === selectedArea);

  return (
    <main className="max-w-[1160px] mx-auto my-7 px-4">
      <section className="bg-surface-container-lowest rounded-[2rem] p-5 sm:p-9 shadow-[0_8px_30px_rgba(90,69,203,0.08)] border border-primary-fixed/70 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-secondary-fixed text-secondary font-bold text-xs uppercase tracking-wider mb-2">
              29 Indicadores Operativos
            </span>
            <h1 className="text-primary font-extrabold text-[26px] sm:text-[34px] mt-0 mb-1.5">
              Indicadores Clave de Desempeño (KPI)
            </h1>
            <p className="text-[14.5px] text-on-surface-variant leading-relaxed m-0 max-w-2xl">
              Catálogo completo de métricas de calidad, producción, logística, ventas y seguridad orientadas a la gestión de <strong>Lavandería Las Danis</strong>.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print bg-secondary-fixed hover:bg-secondary-fixed-dim text-on-secondary-fixed font-bold px-4 py-2 rounded-full text-[13px] self-start md:self-auto transition-colors"
          >
            Imprimir catálogo KPI
          </button>
        </div>

        {/* Filtros por Área */}
        <div className="no-print flex flex-wrap gap-2 pb-2 border-b border-primary-fixed/60">
          <button
            type="button"
            onClick={() => setSelectedArea('todas')}
            className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-bold transition-colors ${
              selectedArea === 'todas'
                ? 'bg-primary text-white shadow-sm'
                : 'bg-surface-container-low text-on-surface-variant hover:bg-primary-fixed/60'
            }`}
          >
            Todas las áreas (29)
          </button>
          {KPI_AREAS.map((area) => (
            <button
              key={area.id}
              type="button"
              onClick={() => setSelectedArea(area.id)}
              className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-bold transition-colors ${
                selectedArea === area.id
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-surface-container-low text-on-surface-variant hover:bg-primary-fixed/60'
              }`}
            >
              {area.shortTitle}
            </button>
          ))}
        </div>

        {/* Tarjetas de KPIs por Área */}
        <div className="space-y-6">
          {visibleAreas.map((area) => {
            const theme = AREA_THEME[area.theme];
            return (
              <div key={area.id} className={`rounded-3xl border p-4 sm:p-6 space-y-4 ${theme.box}`}>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-extrabold text-[19px] text-on-surface m-0">
                    {area.titulo}
                  </h2>
                  <span className={`px-3 py-1 rounded-full text-[11.5px] font-bold ${theme.pill}`}>
                    {area.rows.length} KPIs
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {area.rows.map((row) => (
                    <div
                      key={row.no}
                      className="bg-white/90 rounded-2xl p-4 border border-white shadow-2xs flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-6 h-6 rounded-full text-[11px] font-extrabold flex items-center justify-center shrink-0 ${theme.num}`}
                            >
                              {row.no}
                            </span>
                            <h3 className="font-bold text-[15px] text-on-surface m-0">
                              {row.nombre}
                            </h3>
                          </div>
                          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold shrink-0 ${theme.pill}`}>
                            {row.frecuencia}
                          </span>
                        </div>
                        <p className="text-[13px] text-on-surface-variant m-0 leading-relaxed">
                          {row.objetivo}
                        </p>
                      </div>

                      <div className="space-y-1.5 pt-2 border-t border-surface-container-low text-[12px]">
                        <div className="bg-surface-container-low/80 rounded-xl px-3 py-1.5 text-on-surface">
                          <strong className="text-primary">Fórmula:</strong> {row.formula}
                        </div>
                        <div className="flex flex-wrap justify-between gap-2 text-on-surface-variant px-1">
                          <span><strong>Responsable:</strong> {row.responsable}</span>
                          <span><strong>Registro:</strong> {row.registro}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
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
