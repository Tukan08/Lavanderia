import React from 'react';
import { PageType } from '../types';

interface PageProps {
  onNavigate: (page: PageType) => void;
}

export const MisionPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <main className="max-w-[1120px] mx-auto my-7 px-4">
      <article className="bg-surface-container-lowest rounded-[2rem] p-6 sm:p-10 shadow-[0_8px_30px_rgba(90,69,203,0.08)] border border-primary-fixed/70">
        <span className="inline-block px-3.5 py-1 rounded-full bg-secondary-fixed text-secondary font-bold text-xs uppercase tracking-wider mb-3">
          Compromiso Diario
        </span>
        <h1 className="text-primary font-extrabold text-[28px] sm:text-[36px] mt-0 mb-4">
          Nuestra Misión
        </h1>
        <p className="text-[17px] leading-[1.7] text-on-surface-variant mb-6">
          Brindar a nuestros clientes una experiencia de lavandería y cuidado textil{' '}
          <strong className="text-secondary font-semibold">impecable, confiable y accesible</strong>, preservando la vida útil y suavidad de cada prenda mediante procesos ecológicos, atención personalizada, entregas puntuales a domicilio y la máxima dedicación familiar en cada entrega.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-7">
          <div className="p-4 rounded-2xl bg-primary-fixed/35 border border-primary-fixed">
            <strong className="block text-primary mb-1">Cuidado fibra a fibra</strong>
            <span className="text-[14px] text-on-surface-variant">
              Clasificación minuciosa por tipo de tela y gama cromática para proteger colores y texturas.
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-secondary-fixed/40 border border-secondary-fixed">
            <strong className="block text-secondary mb-1">Puntualidad garantizada</strong>
            <span className="text-[14px] text-on-surface-variant">
              Cumplimiento estricto en horarios pactados de recolección y entrega en 24h o servicio Express.
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-pink-50 border border-pink-200">
            <strong className="block text-pink-800 mb-1">Insumos libres de tóxicos</strong>
            <span className="text-[14px] text-on-surface-variant">
              Detergentes hipoalergénicos y suavizantes biodegradables 100% libres de fosfatos.
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-primary-fixed/35 border border-primary-fixed">
            <strong className="block text-primary mb-1">Ahorro hídrico (-42%)</strong>
            <span className="text-[14px] text-on-surface-variant">
              Tecnología eco-amigable con agua filtrada que reduce el consumo frente al lavado doméstico.
            </span>
          </div>
        </div>

        <div className="flex justify-center my-4">
          <img
            src="/img/Img_1.jpeg"
            alt="Cuidado y dedicación en Lavandería Las Danis"
            className="max-h-[320px] w-auto rounded-2xl shadow-md object-cover border border-primary-fixed"
          />
        </div>

        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="inline-flex items-center gap-1.5 mt-5 bg-primary-fixed hover:bg-primary-fixed-dim text-primary font-bold px-5 py-2.5 rounded-full transition-colors"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          <span>Regresar al menú principal</span>
        </button>
      </article>
    </main>
  );
};
