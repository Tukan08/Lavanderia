import React from 'react';
import { PageType } from '../types';

interface PageProps {
  onNavigate: (page: PageType) => void;
}

export const MapaEstrategicoPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <main className="max-w-[1250px] mx-auto my-7 px-4">
      <article className="bg-white rounded-[12px] p-5 sm:p-9 shadow-[0_5px_20px_rgba(0,0,0,0.08)]">
        <h1 className="text-[#256f4e] font-bold text-[26px] sm:text-[36px] mt-0 mb-2">
          Mapa Estratégico
        </h1>
        <p className="text-[15px] text-[#555] mb-5 leading-relaxed">
          Representación de causa y efecto entre los objetivos estratégicos de{' '}
          <strong>Lavandería Las Danis</strong> a través de las cuatro perspectivas del Cuadro de Mando Integral.
        </p>

        <div className="w-full overflow-x-auto border border-[#d7dce2] rounded-[8px] bg-white">
          <svg
            className="min-w-[850px] w-full h-auto block"
            viewBox="0 0 1100 780"
            role="img"
            aria-labelledby="map-title map-desc"
          >
            <title id="map-title">Mapa estratégico de Lavandería Las Danis basado en los KPI</title>
            <desc id="map-desc">
              Cuatro perspectivas conectadas: aprendizaje y crecimiento, procesos internos, clientes y financiera.
            </desc>
            <defs>
              <marker id="arrowhead" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto">
                <path d="M0,0 L7,3 L0,6" fill="#4d5965" />
              </marker>
            </defs>

            {/* Bandas horizontales */}
            <rect x="0" y="0" width="180" height="195" fill="#50b99c" />
            <rect x="180" y="0" width="920" height="195" fill="#fff" />
            <rect x="0" y="195" width="180" height="195" fill="#cf4148" />
            <rect x="180" y="195" width="920" height="195" fill="#fff" />
            <rect x="0" y="390" width="180" height="195" fill="#e6a02b" />
            <rect x="180" y="390" width="920" height="195" fill="#fff" />
            <rect x="0" y="585" width="180" height="195" fill="#42669a" />
            <rect x="180" y="585" width="920" height="195" fill="#fff" />
            <path d="M0 195H1100 M0 390H1100 M0 585H1100" stroke="#d9e0e6" strokeWidth="1" />

            {/* Etiquetas de Perspectivas */}
            <text x="90" y="74" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="bold" fill="#fff" textAnchor="middle">
              FINANCIERA
            </text>
            <text x="90" y="98" fontFamily="Arial, sans-serif" fontSize="11" fill="#fff" textAnchor="middle">
              Resultados y rentabilidad
            </text>
            <text x="90" y="145" fontSize="36" textAnchor="middle" fill="white">
              $
            </text>

            <text x="90" y="270" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="bold" fill="#fff" textAnchor="middle">
              CLIENTES
            </text>
            <text x="90" y="294" fontFamily="Arial, sans-serif" fontSize="11" fill="#fff" textAnchor="middle">
              Valor y servicio
            </text>
            <text x="90" y="342" fontSize="34" textAnchor="middle" fill="white">
              ★
            </text>

            <text x="90" y="463" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="bold" fill="#fff" textAnchor="middle">
              PROCESOS
            </text>
            <text x="90" y="483" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="bold" fill="#fff" textAnchor="middle">
              INTERNOS
            </text>
            <text x="90" y="505" fontFamily="Arial, sans-serif" fontSize="11" fill="#fff" textAnchor="middle">
              Eficiencia y calidad
            </text>
            <text x="90" y="550" fontSize="34" textAnchor="middle" fill="white">
              ⚙
            </text>

            <text x="90" y="650" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="bold" fill="#fff" textAnchor="middle">
              APRENDIZAJE Y
            </text>
            <text x="90" y="670" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="bold" fill="#fff" textAnchor="middle">
              CRECIMIENTO
            </text>
            <text x="90" y="692" fontFamily="Arial, sans-serif" fontSize="11" fill="#fff" textAnchor="middle">
              Personas y capacidades
            </text>
            <text x="90" y="744" fontSize="32" textAnchor="middle" fill="white">
              ♣
            </text>

            {/* Flechas causa-efecto */}
            <g stroke="#4d5965" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)">
              <path d="M350 657 L350 548" />
              <path d="M700 657 L700 548" />
              <path d="M900 657 L900 548" />
              <path d="M350 462 L350 353" />
              <path d="M700 462 L700 353" />
              <path d="M900 462 L900 353" />
              <path d="M350 462 L595 353" />
              <path d="M350 267 L350 158" />
              <path d="M700 267 L700 158" />
              <path d="M900 267 L900 158" />
              <path d="M700 267 L895 158" />
            </g>

            {/* Nodos Financiera */}
            <g fontFamily="Arial, sans-serif" fill="#fff" textAnchor="middle">
              <rect x="245" y="72" width="210" height="82" rx="40" fill="#50b99c" />
              <text x="350" y="102" fontSize="13">Optimizar costos de</text>
              <text x="350" y="121" fontSize="13">insumos y energía</text>
              <text x="350" y="140" fontSize="10">Consumo y dosificación (KPI 15)</text>

              <rect x="595" y="72" width="210" height="82" rx="40" fill="#50b99c" />
              <text x="700" y="102" fontSize="13">Mejorar rentabilidad</text>
              <text x="700" y="121" fontSize="13">y margen bruto</text>
              <text x="700" y="140" fontSize="10">Costo traslado y margen</text>

              <rect x="795" y="72" width="210" height="82" rx="40" fill="#50b99c" />
              <text x="900" y="102" fontSize="13">Incrementar ventas</text>
              <text x="900" y="121" fontSize="13">por kilo y especiales</text>
              <text x="900" y="140" fontSize="10">Volumen y alianzas (KPI 20)</text>
            </g>

            {/* Nodos Clientes */}
            <g fontFamily="Arial, sans-serif" fill="#fff" textAnchor="middle">
              <rect x="245" y="267" width="210" height="82" rx="40" fill="#cf4148" />
              <text x="350" y="296" fontSize="13">Entregar prendas</text>
              <text x="350" y="315" fontSize="13">impecables y suaves</text>
              <text x="350" y="335" fontSize="10">Cero daños y reprocesos (KPI 6-7)</text>

              <rect x="595" y="267" width="210" height="82" rx="40" fill="#cf4148" />
              <text x="700" y="296" fontSize="13">Cumplir entregas</text>
              <text x="700" y="315" fontSize="13">en 24h y Express</text>
              <text x="700" y="335" fontSize="10">Puntualidad y folio (KPI 17-18)</text>

              <rect x="795" y="267" width="210" height="82" rx="40" fill="#cf4148" />
              <text x="900" y="296" fontSize="13">Fidelizar clientes</text>
              <text x="900" y="315" fontSize="13">y captar hogares</text>
              <text x="900" y="335" fontSize="10">Satisfacción y retención (KPI 23)</text>
            </g>

            {/* Nodos Procesos */}
            <g fontFamily="Arial, sans-serif" fill="#fff" textAnchor="middle">
              <rect x="245" y="462" width="210" height="82" rx="40" fill="#e6a02b" />
              <text x="350" y="491" fontSize="13">Estandarizar lavado</text>
              <text x="350" y="510" fontSize="13">en tanda única</text>
              <text x="350" y="530" fontSize="10">Plan diario y clasificación (KPI 2)</text>

              <rect x="595" y="462" width="210" height="82" rx="40" fill="#e6a02b" />
              <text x="700" y="491" fontSize="13">Asegurar desmanchado</text>
              <text x="700" y="510" fontSize="13">y planchado a vapor</text>
              <text x="700" y="530" fontSize="10">Control de calidad textil (KPI 6)</text>

              <rect x="795" y="462" width="210" height="82" rx="40" fill="#e6a02b" />
              <text x="900" y="491" fontSize="13">Mantener equipos</text>
              <text x="900" y="510" fontSize="13">e insumos disponibles</text>
              <text x="900" y="530" fontSize="10">Disponibilidad (10) e inventario (14)</text>
            </g>

            {/* Nodos Aprendizaje */}
            <g fontFamily="Arial, sans-serif" fill="#fff" textAnchor="middle">
              <rect x="245" y="657" width="210" height="82" rx="40" fill="#42669a" />
              <text x="350" y="687" fontSize="13">Capacitar en fibras</text>
              <text x="350" y="706" fontSize="13">y controlar asistencia</text>
              <text x="350" y="726" fontSize="10">Ausentismo y talleres (KPI 26)</text>

              <rect x="595" y="657" width="210" height="82" rx="40" fill="#42669a" />
              <text x="700" y="687" fontSize="13">Fortalecer cultura</text>
              <text x="700" y="706" fontSize="13">de calidad y 5S</text>
              <text x="700" y="726" fontSize="10">Trabajo estandarizado</text>

              <rect x="795" y="657" width="210" height="82" rx="40" fill="#42669a" />
              <text x="900" y="687" fontSize="13">Promover seguridad</text>
              <text x="900" y="706" fontSize="13">y manejo eco-químico</text>
              <text x="900" y="726" fontSize="10">Seguridad e higiene (KPI 29)</text>
            </g>
          </svg>
        </div>

        <div className="mt-5 p-4 bg-[#f6f8f5] border-l-[5px] border-l-[#55b98b] rounded-[5px] leading-relaxed text-[14.5px] text-[#26332b]">
          <strong>Relación causa-efecto:</strong> la capacitación en cuidado textil, el orden 5S y la cultura de seguridad fortalecen al equipo de Lavandería Las Danis. Esto permite estandarizar el lavado en tanda única, mantener disponibles las lavadoras y secadoras, y controlar los insumos hipoalergénicos. Como resultado, se entregan prendas suaves y puntuales en 24h o Express, aumenta la satisfacción y retención de clientes, y se consolidan las ventas y la rentabilidad del negocio.
        </div>

        <div className="flex flex-wrap gap-4 mt-4 text-[13px] text-[#555]">
          <span className="flex items-center gap-1.5">
            <i className="w-3 h-3 rounded-full inline-block bg-[#42669a]" /> Aprendizaje y crecimiento
          </span>
          <span className="flex items-center gap-1.5">
            <i className="w-3 h-3 rounded-full inline-block bg-[#e6a02b]" /> Procesos internos
          </span>
          <span className="flex items-center gap-1.5">
            <i className="w-3 h-3 rounded-full inline-block bg-[#cf4148]" /> Clientes
          </span>
          <span className="flex items-center gap-1.5">
            <i className="w-3 h-3 rounded-full inline-block bg-[#50b99c]" /> Financiera
          </span>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="no-print inline-block mt-6 bg-[#55b98b] hover:bg-[#b8ebd2] text-[#133523] font-bold px-5 py-3 rounded-[6px] border border-[#256f4e] transition-colors"
        >
          ← Regresar al menú principal
        </button>
      </article>
    </main>
  );
};
