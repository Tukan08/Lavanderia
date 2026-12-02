import React from 'react';
import { PageType } from '../types';
import { CMI_PERSPECTIVES, evaluatePerspective, SemaforoEstado } from '../utils/cmiData';

interface CmiPageProps {
  onNavigate: (page: PageType) => void;
}

const STATUS_STYLES: Record<SemaforoEstado, { pill: string; dot: string }> = {
  verde: {
    pill: 'text-[#137333] bg-[#e6f4ea] border-[#a8dab5]',
    dot: 'bg-[#22a447]',
  },
  amarillo: {
    pill: 'text-[#946200] bg-[#fef7e0] border-[#fde293]',
    dot: 'bg-[#fbbc04]',
  },
  rojo: {
    pill: 'text-[#c5221f] bg-[#fce8e6] border-[#f5c2c7]',
    dot: 'bg-[#d93025]',
  },
  sinDatos: {
    pill: 'text-[#64748b] bg-[#f0f3f6] border-[#cbd5e1]',
    dot: 'bg-[#94a3b8]',
  },
};

export const CmiPage: React.FC<CmiPageProps> = ({ onNavigate }) => {
  const fin = evaluatePerspective(CMI_PERSPECTIVES.financiera);
  const cli = evaluatePerspective(CMI_PERSPECTIVES.clientes);
  const pro = evaluatePerspective(CMI_PERSPECTIVES.procesos);
  const apr = evaluatePerspective(CMI_PERSPECTIVES.aprendizaje);

  const renderStatusButton = (
    estado: SemaforoEstado,
    etiqueta: string,
    targetPage: PageType
  ) => {
    const st = STATUS_STYLES[estado];
    return (
      <button
        type="button"
        onClick={() => onNavigate(targetPage)}
        className={`inline-flex items-center justify-center gap-2 min-w-[110px] px-3 py-1.5 rounded-full text-[13px] font-bold border-[1.5px] transition-transform hover:scale-105 ${st.pill}`}
        title={`Abrir perspectiva (${etiqueta})`}
      >
        <span className={`w-2.5 h-2.5 rounded-full ${st.dot}`} />
        <span>{etiqueta}</span>
      </button>
    );
  };

  return (
    <main className="max-w-[1140px] mx-auto my-7 px-4">
      <section className="bg-white rounded-[12px] p-5 sm:p-9 shadow-[0_5px_20px_rgba(0,0,0,0.08)]">
        <h1 className="text-[#256f4e] font-bold text-[26px] sm:text-[34px] mt-0 mb-2">
          Cuadro de Mando Integral (CMI)
        </h1>
        <p className="text-[15px] text-[#4b5851] mb-6 leading-relaxed">
          El <strong>Estado</strong> muestra el desempeño global de cada perspectiva (promedio de sus KPI en{' '}
          <strong>Lavandería Las Danis</strong>). La columna <strong>Punto de vista / Alerta</strong> presenta una recomendación automática según el resultado. Selecciona cualquier perspectiva o su semáforo para consultar y actualizar sus indicadores.
        </p>

        <div className="w-full overflow-x-auto">
          <table className="w-full border-collapse text-left text-[14px] bg-white">
            <thead>
              <tr>
                <th className="bg-[#0b1f33] text-white p-3 text-center text-[12px] uppercase tracking-wider border border-[#0b1f33] w-[16%]">
                  Perspectiva
                </th>
                <th className="bg-[#0b1f33] text-white p-3 text-center text-[12px] uppercase tracking-wider border border-[#0b1f33] w-[25%]">
                  Objetivo Estratégico
                </th>
                <th className="bg-[#0b1f33] text-white p-3 text-center text-[12px] uppercase tracking-wider border border-[#0b1f33] w-[22%]">
                  Indicador Clave (KPI)
                </th>
                <th className="bg-[#0b1f33] text-white p-3 text-center text-[12px] uppercase tracking-wider border border-[#0b1f33] w-[9%]">
                  Meta
                </th>
                <th className="bg-[#0b1f33] text-white p-3 text-center text-[12px] uppercase tracking-wider border border-[#0b1f33] w-[12%]">
                  Acción Propuesta
                </th>
                <th className="bg-[#0b1f33] text-white p-3 text-center text-[12px] uppercase tracking-wider border border-[#0b1f33] w-[10%]">
                  Estado
                </th>
                <th className="bg-[#0b1f33] text-white p-3 text-center text-[12px] uppercase tracking-wider border border-[#0b1f33] w-[16%]">
                  Punto de vista / Alerta
                </th>
              </tr>
            </thead>
            <tbody>
              {/* Financiera */}
              <tr className="border-l-[6px] border-l-[#0070c0]">
                <td className="p-3 border border-[#e2e8f0] text-center">
                  <button
                    type="button"
                    onClick={() => onNavigate('cmi-financiera')}
                    className="w-full py-2.5 px-2 rounded-[6px] font-bold text-[14px] bg-[#eaf2f8] border-[1.5px] border-[#0070c0] text-[#0b4f8a] hover:-translate-y-0.5 hover:shadow-md transition-all"
                  >
                    Financiera
                  </button>
                </td>
                <td className="p-3 border border-[#e2e8f0]">
                  Optimizar costos operativos y proteger el margen ante variaciones de insumos eco-friendly y traslados.
                </td>
                <td className="p-3 border border-[#e2e8f0]">
                  Variación mensual en costos de insumos y servicios (%)
                </td>
                <td className="p-3 border border-[#e2e8f0] text-center font-bold">≤ 5%</td>
                <td className="p-3 border border-[#e2e8f0]">Revisión y Ajuste de Costos</td>
                <td className="p-3 border border-[#e2e8f0] text-center">
                  {renderStatusButton(fin.estado, fin.etiqueta, 'cmi-financiera')}
                </td>
                <td className="p-3 border border-[#e2e8f0] text-[12px] text-[#475569] leading-snug">
                  {fin.alerta}
                </td>
              </tr>

              {/* Clientes 1 */}
              <tr className="border-l-[6px] border-l-[#00b050]">
                <td className="p-3 border border-[#e2e8f0] text-center" rowSpan={2}>
                  <button
                    type="button"
                    onClick={() => onNavigate('cmi-clientes')}
                    className="w-full py-2.5 px-2 rounded-[6px] font-bold text-[14px] bg-[#eafaf1] border-[1.5px] border-[#00b050] text-[#1e7e34] hover:-translate-y-0.5 hover:shadow-md transition-all"
                  >
                    Clientes
                  </button>
                </td>
                <td className="p-3 border border-[#e2e8f0]">
                  Garantizar entregas puntuales (24h / Express) y trato cercano para fortalecer la preferencia local.
                </td>
                <td className="p-3 border border-[#e2e8f0]">Puntualidad de entrega a domicilio (%)</td>
                <td className="p-3 border border-[#e2e8f0] text-center font-bold">≥ 95%</td>
                <td className="p-3 border border-[#e2e8f0]">Seguimiento por Folio</td>
                <td className="p-3 border border-[#e2e8f0] text-center">
                  {renderStatusButton(cli.estado, cli.etiqueta, 'cmi-clientes')}
                </td>
                <td className="p-3 border border-[#e2e8f0] text-[12px] text-[#475569] leading-snug" rowSpan={2}>
                  {cli.alerta}
                </td>
              </tr>

              {/* Clientes 2 */}
              <tr className="border-l-[6px] border-l-[#00b050]">
                <td className="p-3 border border-[#e2e8f0]">
                  Aumentar la visibilidad de Lavandería Las Danis y captar nuevos hogares mediante canales digitales.
                </td>
                <td className="p-3 border border-[#e2e8f0]">
                  Nuevas consultas y pedidos por WhatsApp y web
                </td>
                <td className="p-3 border border-[#e2e8f0] text-center font-bold">≥ 40 /mes</td>
                <td className="p-3 border border-[#e2e8f0]">Campaña Digital Local</td>
                <td className="p-3 border border-[#e2e8f0] text-center">
                  {renderStatusButton(cli.estado, cli.etiqueta, 'cmi-clientes')}
                </td>
              </tr>

              {/* Procesos Internos */}
              <tr className="border-l-[6px] border-l-[#ffc000]">
                <td className="p-3 border border-[#e2e8f0] text-center">
                  <button
                    type="button"
                    onClick={() => onNavigate('cmi-procesos')}
                    className="w-full py-2.5 px-2 rounded-[6px] font-bold text-[14px] bg-[#fef9e7] border-[1.5px] border-[#ffc000] text-[#9c7100] hover:-translate-y-0.5 hover:shadow-md transition-all"
                  >
                    Procesos Internos
                  </button>
                </td>
                <td className="p-3 border border-[#e2e8f0]">
                  Estandarizar clasificación por fibra, lavado en tanda única y desmanchado para asegurar la calidad textil.
                </td>
                <td className="p-3 border border-[#e2e8f0]">
                  Porcentaje de prendas con reproceso (%)
                </td>
                <td className="p-3 border border-[#e2e8f0] text-center font-bold">≤ 2%</td>
                <td className="p-3 border border-[#e2e8f0]">Control de Calidad Textil</td>
                <td className="p-3 border border-[#e2e8f0] text-center">
                  {renderStatusButton(pro.estado, pro.etiqueta, 'cmi-procesos')}
                </td>
                <td className="p-3 border border-[#e2e8f0] text-[12px] text-[#475569] leading-snug">
                  {pro.alerta}
                </td>
              </tr>

              {/* Aprendizaje y Crecimiento */}
              <tr className="border-l-[6px] border-l-[#7030a0]">
                <td className="p-3 border border-[#e2e8f0] text-center">
                  <button
                    type="button"
                    onClick={() => onNavigate('cmi-aprendizaje')}
                    className="w-full py-2.5 px-2 rounded-[6px] font-bold text-[14px] bg-[#f4ecf7] border-[1.5px] border-[#7030a0] text-[#5b2c6f] hover:-translate-y-0.5 hover:shadow-md transition-all"
                  >
                    Aprendizaje y Crecimiento
                  </button>
                </td>
                <td className="p-3 border border-[#e2e8f0]">
                  Capacitar al personal en fibras delicadas, mantener clima laboral positivo y cultura 5S.
                </td>
                <td className="p-3 border border-[#e2e8f0]">
                  Rotación de personal (bajas registradas en el mes)
                </td>
                <td className="p-3 border border-[#e2e8f0] text-center font-bold">≤ 1 /mes</td>
                <td className="p-3 border border-[#e2e8f0]">Programa de Inducción</td>
                <td className="p-3 border border-[#e2e8f0] text-center">
                  {renderStatusButton(apr.estado, apr.etiqueta, 'cmi-aprendizaje')}
                </td>
                <td className="p-3 border border-[#e2e8f0] text-[12px] text-[#475569] leading-snug">
                  {apr.alerta}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Leyenda */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 mt-5 text-[12.5px] text-[#555]">
          <span className="inline-flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#22a447]" /> Verde: cumple la meta (≥ 100%)
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#fbbc04]" /> Amarillo: requiere atención (85% – 99%)
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#d93025]" /> Rojo: requiere mejora (&lt; 85%)
          </span>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="inline-block mt-6 bg-[#55b98b] hover:bg-[#b8ebd2] text-[#133523] font-bold px-5 py-3 rounded-[6px] border border-[#256f4e] transition-colors"
        >
          ← Regresar al menú principal
        </button>
      </section>
    </main>
  );
};
