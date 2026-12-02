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
    cardCls: 'bg-primary-fixed/30 border-primary-fixed',
    badgeCls: 'bg-primary-fixed text-primary',
  },
  {
    titulo: 'Cobijas y Edredones',
    badge: 'Hogar & Confort',
    descripcion: 'Tratamiento desodorizante y antiácaros con secado esponjoso para todos los tamaños.',
    detalles: ['Individual: $40 MXN', 'Matrimonial: $45 MXN', 'King Size: $50 MXN'],
    precio: 'Desde $40 MXN',
    cardCls: 'bg-secondary-fixed/35 border-secondary-fixed',
    badgeCls: 'bg-secondary-fixed text-secondary',
  },
  {
    titulo: 'Tenis y Zapatos',
    badge: 'Cuidado Especial',
    descripcion: 'Lavado detallado a mano, desmanchado de suelas, agujetas y desinfección interna.',
    detalles: ['Todo tipo de calzado deportivo y casual', 'Secado termorregulado sin deformaciones'],
    precio: '$30 MXN / par',
    cardCls: 'bg-pink-50/80 border-pink-200',
    badgeCls: 'bg-pink-100 text-pink-800',
  },
  {
    titulo: 'Lavado de Peluches',
    badge: 'Delicado & Bebés',
    descripcion: 'Higienización hipoalergénica, eliminación de polvo y ácaros protegiendo costuras.',
    detalles: ['Chico, Mediano, Grande o Gigante', 'Precio cotizado según tamaño'],
    precio: 'Según tamaño',
    cardCls: 'bg-primary-fixed/30 border-primary-fixed',
    badgeCls: 'bg-primary-fixed text-primary',
  },
];

export const ServiciosPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <main className="max-w-[1120px] mx-auto my-7 px-4">
      <article className="bg-surface-container-lowest rounded-[2rem] p-6 sm:p-10 shadow-[0_8px_30px_rgba(90,69,203,0.08)] border border-primary-fixed/70 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-primary-fixed/60 pb-4">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-secondary-fixed text-secondary font-bold text-xs uppercase tracking-wider mb-2">
              Catálogo Boutique
            </span>
            <h1 className="text-primary font-extrabold text-[28px] sm:text-[36px] m-0">
              Servicios y Tarifario
            </h1>
            <p className="text-[15px] text-on-surface-variant mt-1">
              Catálogo completo de Lavandería Las Danis con recolección y entrega a domicilio sin costo adicional.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('agendar')}
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-container text-on-primary font-bold px-5 py-3 rounded-full shadow-sm transition-colors shrink-0"
          >
            <span className="material-symbols-outlined text-lg">local_shipping</span>
            <span>Agendar Recogida</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SERVICIOS.map((srv) => (
            <div
              key={srv.titulo}
              className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 ${srv.cardCls}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h2 className="text-on-surface font-bold text-[20px] m-0">{srv.titulo}</h2>
                  <span className={`text-[11px] font-bold px-3 py-1 rounded-full ${srv.badgeCls}`}>
                    {srv.badge}
                  </span>
                </div>
                <p className="text-[14px] text-on-surface-variant mb-3">{srv.descripcion}</p>
                <ul className="list-disc pl-5 text-[13.5px] text-on-surface space-y-1">
                  {srv.detalles.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
              <div className="pt-3 border-t border-white/70 flex items-center justify-between">
                <span className="font-extrabold text-primary text-[16px]">{srv.precio}</span>
                <button
                  type="button"
                  onClick={() => onNavigate('agendar')}
                  className="bg-white hover:bg-primary hover:text-white text-primary font-bold text-[13px] px-4 py-2 rounded-full border border-primary-fixed-dim transition-colors"
                >
                  Solicitar servicio
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-surface-container-low rounded-2xl p-5 border border-primary-fixed/60 flex flex-col md:flex-row items-center gap-6">
          <img
            src="/img/Lavanderia_Precios.jpeg"
            alt="Lista de precios oficial Lavandería Las Danis"
            className="w-full md:w-64 rounded-xl shadow-sm object-cover"
          />
          <div className="space-y-2">
            <h3 className="text-primary font-bold text-[18px] m-0">
              Garantía y Beneficios Incluidos
            </h3>
            <p className="text-[14px] text-on-surface-variant leading-relaxed">
              Todos nuestros servicios incluyen detergente hipoalergénico o neutro a elegir, agua filtrada, seguimiento por folio con semáforo de progreso en vivo y atención directa por WhatsApp al <strong>735 379 7626</strong>.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="inline-flex items-center gap-1.5 bg-primary-fixed hover:bg-primary-fixed-dim text-primary font-bold px-5 py-2.5 rounded-full transition-colors"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          <span>Regresar al menú principal</span>
        </button>
      </article>
    </main>
  );
};
