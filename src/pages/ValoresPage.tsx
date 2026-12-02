import React from 'react';
import { PageType } from '../types';

interface PageProps {
  onNavigate: (page: PageType) => void;
}

const VALORES = [
  {
    titulo: 'Cariño y Dedicación',
    detalle:
      'Cada lote de ropa se trata de manera estrictamente individual (tanda única), clasificando minuciosamente por tipos de tejido y gama cromática para evitar desteñidos o desgaste.',
    cardCls: 'bg-primary-fixed/35 border-primary-fixed text-primary',
    icon: 'favorite',
  },
  {
    titulo: 'Compromiso Ecológico',
    detalle:
      'Usamos agua purificada y detergentes enzimáticos 100% biodegradables con extractos naturales que cuidan la piel y protegen el medio ambiente.',
    cardCls: 'bg-secondary-fixed/40 border-secondary-fixed text-secondary',
    icon: 'eco',
  },
  {
    titulo: 'Honestidad y Confianza',
    detalle:
      'Revisión exhaustiva al recibir cada bolsa: desocupamos y protegemos bolsillos, reportamos botones flojos y generamos un inventario transparente con folio antes de lavar.',
    cardCls: 'bg-pink-50 border-pink-200 text-pink-800',
    icon: 'verified_user',
  },
  {
    titulo: 'Calidad Impecable',
    detalle:
      'Estándares rigurosos de desmanchado puntual, lavado a temperatura óptima y planchado suave a vapor que garantiza prendas suaves, limpias y con aroma duradero.',
    cardCls: 'bg-primary-fixed/35 border-primary-fixed text-primary',
    icon: 'star',
  },
  {
    titulo: 'Puntualidad Absoluta',
    detalle:
      'Respetamos el tiempo de nuestros clientes cumpliendo cada franja horaria pactada, con seguimiento en tiempo real mediante semáforo de progreso y notificaciones por WhatsApp.',
    cardCls: 'bg-secondary-fixed/40 border-secondary-fixed text-secondary',
    icon: 'alarm_on',
  },
  {
    titulo: 'Calidez Familiar',
    detalle:
      'Trato cercano, amable y humano de Las Danis, siempre dispuestas a asesorar sobre el cuidado de prendas delicadas y manchas difíciles.',
    cardCls: 'bg-pink-50 border-pink-200 text-pink-800',
    icon: 'handshake',
  },
];

export const ValoresPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <main className="max-w-[1120px] mx-auto my-7 px-4">
      <article className="bg-surface-container-lowest rounded-[2rem] p-6 sm:p-10 shadow-[0_8px_30px_rgba(90,69,203,0.08)] border border-primary-fixed/70">
        <span className="inline-block px-3.5 py-1 rounded-full bg-pink-100 text-pink-800 font-bold text-xs uppercase tracking-wider mb-3">
          Nuestros Principios
        </span>
        <h1 className="text-primary font-extrabold text-[28px] sm:text-[36px] mt-0 mb-3">
          Valores que Hacen Brillar a Las Danis
        </h1>
        <p className="text-[16px] text-on-surface-variant mb-6 leading-relaxed">
          Seis pilares fundamentales que guían cada ciclo de lavado, desde que recibimos tus prendas hasta que las entregamos listas para usar.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {VALORES.map((valor, idx) => (
            <div
              key={valor.titulo}
              className={`p-5 rounded-2xl border ${valor.cardCls} flex flex-col justify-between gap-3`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="material-symbols-outlined text-2xl">{valor.icon}</span>
                  <span className="text-[11px] font-bold uppercase tracking-wider opacity-75">
                    Valor 0{idx + 1}
                  </span>
                </div>
                <h2 className="font-bold text-[17px] text-on-surface mb-1.5">{valor.titulo}</h2>
                <p className="text-[13.5px] text-on-surface-variant leading-relaxed m-0">
                  {valor.detalle}
                </p>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="inline-flex items-center gap-1.5 mt-7 bg-primary-fixed hover:bg-primary-fixed-dim text-primary font-bold px-5 py-2.5 rounded-full transition-colors"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          <span>Regresar al menú principal</span>
        </button>
      </article>
    </main>
  );
};
