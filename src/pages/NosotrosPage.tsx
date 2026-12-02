import React from 'react';
import { PageType } from '../types';

interface PageProps {
  onNavigate: (page: PageType) => void;
}

export const NosotrosPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <main className="max-w-[1120px] mx-auto my-7 px-4">
      <article className="bg-surface-container-lowest rounded-[2rem] p-6 sm:p-10 shadow-[0_8px_30px_rgba(90,69,203,0.08)] border border-primary-fixed/70 space-y-6">
        <div>
          <span className="inline-block px-3.5 py-1 rounded-full bg-primary-fixed text-primary font-bold text-xs uppercase tracking-wider mb-3">
            Nuestra Esencia
          </span>
          <h1 className="text-primary font-extrabold text-[28px] sm:text-[36px] mt-0 mb-2">
            Quiénes Somos
          </h1>
          <p className="text-[16px] text-on-surface-variant leading-relaxed">
            La historia y el cariño familiar detrás de <strong className="text-primary">Lavandería Las Danis</strong>: un proyecto nacido del cuidado por los detalles textiles y del deseo de devolverle a las familias su tiempo libre.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 space-y-3">
            <img
              src="/img/Img_1.jpeg"
              alt="Cuidado artesanal en Lavandería Las Danis"
              className="w-full rounded-2xl shadow-md object-cover aspect-[4/3]"
            />
            <blockquote className="p-4 bg-surface-container-low rounded-2xl border-l-4 border-primary text-[14px] italic text-on-surface-variant">
              “Empezamos en casa lavando las sábanas de los abuelos y los uniformes de los niños del barrio; hoy seguimos con la misma dedicación artesanal, pero con la mejor tecnología eco-friendly.”
            </blockquote>
          </div>

          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-primary-fixed/35 border border-primary-fixed">
              <span className="material-symbols-outlined text-primary text-2xl mb-1.5">laundry</span>
              <h3 className="font-bold text-primary text-[16px] mb-1.5">Cuidado Especializado</h3>
              <p className="text-[13.5px] text-on-surface-variant leading-relaxed">
                Clasificación experta de fibras finas, sedas, lanas y linos para preservar colores vivos y texturas originales sin encogimiento.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-secondary-fixed/40 border border-secondary-fixed">
              <span className="material-symbols-outlined text-secondary text-2xl mb-1.5">iron</span>
              <h3 className="font-bold text-secondary text-[16px] mb-1.5">Planchado Artesanal</h3>
              <p className="text-[13.5px] text-on-surface-variant leading-relaxed">
                Vapor termorregulado aplicado a mano que elimina cada arruga sin quemar ni abrillantar las telas.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-pink-50 border border-pink-200">
              <span className="material-symbols-outlined text-pink-700 text-2xl mb-1.5">recycling</span>
              <h3 className="font-bold text-pink-800 text-[16px] mb-1.5">Empaque Sustentable</h3>
              <p className="text-[13.5px] text-on-surface-variant leading-relaxed">
                Fundas compostables a base de maíz y bolsas reutilizables de algodón orgánico para cuidar el entorno.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-primary-fixed/60">
          <h2 className="text-primary font-bold text-[20px] mb-3">
            Lo que opinan nuestros clientes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-surface-container-low border border-primary-fixed/60 text-[13.5px]">
              <p className="italic text-on-surface-variant mb-2">
                “El aroma suave a lavanda natural dura semanas en mis sábanas. Jamás he tenido la ropa tan suave sin químicos pesados.”
              </p>
              <strong className="text-primary">— Carmen M., Bella Vista</strong>
            </div>
            <div className="p-4 rounded-2xl bg-secondary-fixed/30 border border-secondary-fixed text-[13.5px]">
              <p className="italic text-on-surface-variant mb-2">
                “Trabajo todo el día y su servicio a domicilio me salvó los fines de semana. Las Danis son super puntuales y amables.”
              </p>
              <strong className="text-secondary">— David S., Arquitecto</strong>
            </div>
            <div className="p-4 rounded-2xl bg-pink-50 border border-pink-200 text-[13.5px]">
              <p className="italic text-on-surface-variant mb-2">
                “Me recuperaron un vestido de seda con una mancha de vino que creí imposible. Tienen manos mágicas y mucho corazón.”
              </p>
              <strong className="text-pink-800">— Lucía R., Diseñadora</strong>
            </div>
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
