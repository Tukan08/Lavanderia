import React from 'react';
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
  titulo: string;
  rows: KpiRow[];
}

const KPI_AREAS: KpiArea[] = [
  {
    titulo: 'Cuadro de Indicadores del Área de Producción y Lavado (KPI)',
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
    titulo: 'Cuadro de Indicadores del Área de Calidad Textil (KPI)',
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
    titulo: 'Cuadro de Indicadores del Área de Mantenimiento de Equipos (KPI)',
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
    titulo: 'Cuadro de Indicadores del Área de Inventarios e Insumos (KPI)',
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
    titulo: 'Cuadro de Indicadores del Área de Logística y Reparto (KPI)',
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
    titulo: 'Cuadro de Indicadores de Ventas y Servicio al Cliente (KPI)',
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
    titulo: 'Cuadro de Indicadores de Recursos Humanos y Seguridad (KPI)',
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

export const KpisPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <main className="max-w-[1160px] mx-auto my-7 px-4">
      <section className="bg-white rounded-[12px] p-5 sm:p-9 shadow-[0_5px_20px_rgba(0,0,0,0.08)] space-y-8">
        <div>
          <h1 className="text-[#256f4e] font-bold text-[26px] sm:text-[34px] mt-0 mb-2">
            Indicadores Clave de Desempeño (KPI)
          </h1>
          <p className="text-[15px] text-[#4b5851] leading-relaxed">
            Catálogo completo de indicadores operativos, de calidad, logística, ventas y capital humano orientados a la gestión integral de <strong>Lavandería Las Danis</strong>.
          </p>
        </div>

        {KPI_AREAS.map((area) => (
          <div key={area.titulo} className="space-y-3">
            <h2 className="text-[#256f4e] font-bold text-[20px] sm:text-[23px] m-0">
              {area.titulo}
            </h2>
            <div className="w-full overflow-x-auto">
              <table className="w-full border-collapse text-left text-[13.5px] bg-white">
                <thead>
                  <tr>
                    <th className="bg-[#0b1f33] text-white p-3 text-center text-[12px] uppercase border border-[#0b1f33] w-[5%]">
                      No.
                    </th>
                    <th className="bg-[#0b1f33] text-white p-3 text-center text-[12px] uppercase border border-[#0b1f33] w-[20%]">
                      Indicador Clave (KPI)
                    </th>
                    <th className="bg-[#0b1f33] text-white p-3 text-center text-[12px] uppercase border border-[#0b1f33] w-[25%]">
                      Objetivo
                    </th>
                    <th className="bg-[#0b1f33] text-white p-3 text-center text-[12px] uppercase border border-[#0b1f33] w-[22%]">
                      Fórmula
                    </th>
                    <th className="bg-[#0b1f33] text-white p-3 text-center text-[12px] uppercase border border-[#0b1f33] w-[9%]">
                      Frecuencia
                    </th>
                    <th className="bg-[#0b1f33] text-white p-3 text-center text-[12px] uppercase border border-[#0b1f33] w-[10%]">
                      Responsable
                    </th>
                    <th className="bg-[#0b1f33] text-white p-3 text-center text-[12px] uppercase border border-[#0b1f33] w-[9%]">
                      Registro
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {area.rows.map((row) => (
                    <tr key={row.no} className="hover:bg-[#f8faf9]">
                      <td className="p-2.5 border border-[#e2e8f0] text-center font-bold">
                        {row.no}
                      </td>
                      <td className="p-2.5 border border-[#e2e8f0] font-semibold text-[#1e293b]">
                        {row.nombre}
                      </td>
                      <td className="p-2.5 border border-[#e2e8f0]">{row.objetivo}</td>
                      <td className="p-2.5 border border-[#e2e8f0] text-[12.5px] text-[#334155]">
                        {row.formula}
                      </td>
                      <td className="p-2.5 border border-[#e2e8f0] text-center">{row.frecuencia}</td>
                      <td className="p-2.5 border border-[#e2e8f0] text-center">{row.responsable}</td>
                      <td className="p-2.5 border border-[#e2e8f0] text-center text-[12.5px]">
                        {row.registro}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}

        <div className="no-print flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('inicio')}
            className="bg-[#55b98b] hover:bg-[#b8ebd2] text-[#133523] font-bold px-5 py-3 rounded-[6px] border border-[#256f4e] transition-colors"
          >
            ← Regresar al menú principal
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="bg-[#e5e7eb] hover:bg-[#d1d5db] text-[#27313a] font-bold px-5 py-3 rounded-[6px] transition-colors"
          >
            Imprimir tabla de KPI
          </button>
        </div>
      </section>
    </main>
  );
};
