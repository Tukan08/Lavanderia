import React from 'react';
import { PageType } from '../types';

interface PageProps {
  onNavigate: (page: PageType) => void;
}

const SERVICIOS = [
  {
    titulo: 'Ropa por Kilo',
    badge: 'Más Solicitado',
    descripcion: 'Lavado, secado suave y doblado impecable por tanda individual.',
    detalles: ['Estándar (24-48h): $18 MXN / kg', 'Express (mismo día): $22 MXN / kg'],
    precio: '$18 MXN / kg',
  },
  {
    titulo: 'Cobijas y Edredones',
    badge: 'Hogar & Confort',
    descripcion: 'Tratamiento desodorizante y antiácaros con secado esponjoso para todos los tamaños.',
    detalles: ['Individual: $40 MXN', 'Matrimonial: $45 MXN', 'King Size: $50 MXN'],
    precio: 'Desde $40 MXN',
  },
  {
    titulo: 'Tenis y Zapatos',
    badge: 'Cuidado Especial',
    descripcion: 'Lavado detallado a mano, desmanchado de suelas, agujetas y desinfección interna.',
    detalles: ['Todo tipo de calzado deportivo y casual', 'Secado termorregulado sin deformaciones'],
    precio: '$30 MXN / par',
  },
  {
    titulo: 'Lavado de Peluches',
    badge: 'Delicado & Bebés',
    descripcion: 'Higienización hipoalergénica, eliminación de polvo y ácaros protegiendo costuras.',
    detalles: ['Chico, Mediano, Grande o Gigante', 'Precio cotizado según tamaño'],
    precio: 'Según tamaño',
  },
];

export const ServiciosPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <main className="max-w-[1120px] mx-auto my-7 px-4">
      <article className="bg-white rounded-[12px] p-6 sm:p-10 shadow-[0_5px_20px_rgba(0,0,0,0.08)] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#e5e2dc] pb-4">
          <div>
            <h1 className="text-[#256f4e] font-bold text-[28px] sm:text-[36px] m-0">
              Servicios y Tarifario
            </h1>
            <p className="text-[15px] text-[#4b5851] mt-1">
              Catálogo completo de Lavandería Las Danis con recolección y entrega a domicilio sin costo adicional.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('agendar')}
            className="bg-[#493b7e] hover:bg-[#3a2e68] text-white font-bold px-5 py-3 rounded-[6px] transition-colors shrink-0"
          >
            🛵 Agendar Recogida
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SERVICIOS.map((srv) => (
            <div
              key={srv.titulo}
              className="rounded-[10px] border border-[#d8e3dd] bg-[#f9fbfa] p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h2 className="text-[#256f4e] font-bold text-[20px] m-0">{srv.titulo}</h2>
                  <span className="bg-[#dcecf0] text-[#1d3b45] text-[11px] font-bold px-2.5 py-1 rounded-full">
                    {srv.badge}
                  </span>
                </div>
                <p className="text-[14px] text-[#3a4740] mb-3">{srv.descripcion}</p>
                <ul className="list-disc pl-5 text-[13.5px] text-[#26332b] space-y-1">
                  {srv.detalles.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
              <div className="pt-3 border-t border-[#e2ece7] flex items-center justify-between">
                <span className="font-bold text-[#493b7e] text-[16px]">{srv.precio}</span>
                <button
                  type="button"
                  onClick={() => onNavigate('agendar')}
                  className="bg-[#55b98b] hover:bg-[#b8ebd2] text-[#133523] font-bold text-[13px] px-3.5 py-2 rounded-[6px] border border-[#256f4e] transition-colors"
                >
                  Solicitar servicio
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#f4f2ee] rounded-[10px] p-5 flex flex-col md:flex-row items-center gap-6">
          <img
            src="/img/Lavanderia_Precios.jpeg"
            alt="Lista de precios oficial Lavandería Las Danis"
            className="w-full md:w-64 rounded-[8px] shadow-sm object-cover"
          />
          <div className="space-y-2">
            <h3 className="text-[#256f4e] font-bold text-[18px] m-0">
              Garantía y Beneficios Incluidos
            </h3>
            <p className="text-[14px] text-[#3a4740] leading-relaxed">
              Todos nuestros servicios incluyen detergente hipoalergénico o neutro a elegir, agua filtrada, seguimiento por folio con semáforo de progreso en vivo y atención directa por WhatsApp al <strong>735 379 7626</strong>.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="inline-block bg-[#55b98b] hover:bg-[#b8ebd2] text-[#133523] font-bold px-5 py-3 rounded-[6px] border border-[#256f4e] transition-colors"
        >
          ← Regresar al menú principal
        </button>
      </article>
    </main>
  );
};
