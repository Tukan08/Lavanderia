import React from 'react';
import { PageType } from '../types';

interface PageProps {
  onNavigate: (page: PageType) => void;
}

export const MisionPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <main className="max-w-[1120px] mx-auto my-7 px-4">
      <article className="bg-white rounded-[12px] p-6 sm:p-10 shadow-[0_5px_20px_rgba(0,0,0,0.08)]">
        <h1 className="text-[#256f4e] font-bold text-[28px] sm:text-[36px] mt-0 mb-4">
          Misión
        </h1>
        <p className="text-[17px] leading-[1.7] text-[#26332b] mb-6">
          Brindar a nuestros clientes una experiencia de lavandería y cuidado textil{' '}
          <strong className="text-[#256f4e]">impecable, confiable y accesible</strong>, preservando la vida útil y suavidad de cada prenda mediante procesos ecológicos, atención personalizada, entregas puntuales a domicilio y la máxima dedicación familiar en cada entrega.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-7">
          <div className="p-4 rounded-[8px] bg-[#f4faf6] border-l-4 border-[#55b98b]">
            <strong className="block text-[#256f4e] mb-1">Cuidado fibra a fibra</strong>
            <span className="text-[14px] text-[#3a4740]">
              Clasificación minuciosa por tipo de tela y gama cromática para proteger colores y texturas.
            </span>
          </div>
          <div className="p-4 rounded-[8px] bg-[#f4faf6] border-l-4 border-[#55b98b]">
            <strong className="block text-[#256f4e] mb-1">Puntualidad garantizada</strong>
            <span className="text-[14px] text-[#3a4740]">
              Cumplimiento estricto en horarios pactados de recolección y entrega en 24h o servicio Express.
            </span>
          </div>
          <div className="p-4 rounded-[8px] bg-[#f4faf6] border-l-4 border-[#55b98b]">
            <strong className="block text-[#256f4e] mb-1">Insumos libres de tóxicos</strong>
            <span className="text-[14px] text-[#3a4740]">
              Detergentes hipoalergénicos y suavizantes biodegradables 100% libres de fosfatos.
            </span>
          </div>
          <div className="p-4 rounded-[8px] bg-[#f4faf6] border-l-4 border-[#55b98b]">
            <strong className="block text-[#256f4e] mb-1">Ahorro hídrico (-42%)</strong>
            <span className="text-[14px] text-[#3a4740]">
              Tecnología eco-amigable con agua filtrada que reduce el consumo frente al lavado doméstico.
            </span>
          </div>
        </div>

        <div className="flex justify-center my-4">
          <img
            src="/img/Img_1.jpeg"
            alt="Cuidado y dedicación en Lavandería Las Danis"
            className="max-h-[320px] w-auto rounded-[10px] shadow-md object-cover border border-[#e5e2dc]"
          />
        </div>

        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="inline-block mt-5 bg-[#55b98b] hover:bg-[#b8ebd2] text-[#133523] font-bold px-5 py-3 rounded-[6px] border border-[#256f4e] transition-colors"
        >
          ← Regresar al menú principal
        </button>
      </article>
    </main>
  );
};
