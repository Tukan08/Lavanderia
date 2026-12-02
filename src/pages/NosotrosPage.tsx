import React from 'react';
import { PageType } from '../types';

interface PageProps {
  onNavigate: (page: PageType) => void;
}

export const NosotrosPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <main className="max-w-[1120px] mx-auto my-7 px-4">
      <article className="bg-white rounded-[12px] p-6 sm:p-10 shadow-[0_5px_20px_rgba(0,0,0,0.08)] space-y-6">
        <div>
          <h1 className="text-[#256f4e] font-bold text-[28px] sm:text-[36px] mt-0 mb-2">
            Quiénes Somos
          </h1>
          <p className="text-[16px] text-[#4b5851] leading-relaxed">
            La historia y el cariño familiar detrás de <strong>Lavandería Las Danis</strong>: un proyecto nacido del cuidado por los detalles textiles y del deseo de devolverle a las familias su tiempo libre.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 space-y-3">
            <img
              src="/img/Img_1.jpeg"
              alt="Cuidado artesanal en Lavandería Las Danis"
              className="w-full rounded-[10px] shadow-md object-cover aspect-[4/3]"
            />
            <blockquote className="p-4 bg-[#f4f2ee] rounded-[8px] border-l-4 border-[#493b7e] text-[14px] italic text-[#3a4740]">
              “Empezamos en casa lavando las sábanas de los abuelos y los uniformes de los niños del barrio; hoy seguimos con la misma dedicación artesanal, pero con la mejor tecnología eco-friendly.”
            </blockquote>
          </div>

          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-[10px] bg-[#f8f7f4] border border-[#e3dfd7]">
              <h3 className="font-bold text-[#256f4e] text-[16px] mb-1.5">Cuidado Especializado</h3>
              <p className="text-[13.5px] text-[#47534c] leading-relaxed">
                Clasificación experta de fibras finas, sedas, lanas y linos para preservar colores vivos y texturas originales sin encogimiento.
              </p>
            </div>
            <div className="p-4 rounded-[10px] bg-[#f8f7f4] border border-[#e3dfd7]">
              <h3 className="font-bold text-[#256f4e] text-[16px] mb-1.5">Planchado Artesanal</h3>
              <p className="text-[13.5px] text-[#47534c] leading-relaxed">
                Vapor termorregulado aplicado a mano que elimina cada arruga sin quemar ni abrillantar las telas.
              </p>
            </div>
            <div className="p-4 rounded-[10px] bg-[#f8f7f4] border border-[#e3dfd7]">
              <h3 className="font-bold text-[#256f4e] text-[16px] mb-1.5">Empaque Sustentable</h3>
              <p className="text-[13.5px] text-[#47534c] leading-relaxed">
                Fundas compostables a base de maíz y bolsas reutilizables de algodón orgánico para cuidar el entorno.
              </p>
            </div>
          </div>
        </div>

        {/* Testimonios */}
        <div className="pt-4 border-t border-[#e5e2dc]">
          <h2 className="text-[#256f4e] font-bold text-[20px] mb-3">
            Lo que opinan nuestros clientes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-[8px] bg-[#f4faf6] border border-[#cfead9] text-[13.5px]">
              <p className="italic text-[#2f3d35] mb-2">
                “El aroma suave a lavanda natural dura semanas en mis sábanas. Jamás he tenido la ropa tan suave sin químicos pesados.”
              </p>
              <strong className="text-[#256f4e]">— Carmen M., Bella Vista</strong>
            </div>
            <div className="p-4 rounded-[8px] bg-[#f4faf6] border border-[#cfead9] text-[13.5px]">
              <p className="italic text-[#2f3d35] mb-2">
                “Trabajo todo el día y su servicio a domicilio me salvó los fines de semana. Las Danis son super puntuales y amables.”
              </p>
              <strong className="text-[#256f4e]">— David S., Arquitecto</strong>
            </div>
            <div className="p-4 rounded-[8px] bg-[#f4faf6] border border-[#cfead9] text-[13.5px]">
              <p className="italic text-[#2f3d35] mb-2">
                “Me recuperaron un vestido de seda con una mancha de vino que creí imposible. Tienen manos mágicas y mucho corazón.”
              </p>
              <strong className="text-[#256f4e]">— Lucía R., Diseñadora</strong>
            </div>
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
