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
  },
  {
    titulo: 'Compromiso Ecológico',
    detalle:
      'Usamos agua purificada y detergentes enzimáticos 100% biodegradables con extractos naturales que cuidan la piel y protegen el medio ambiente.',
  },
  {
    titulo: 'Honestidad y Confianza',
    detalle:
      'Revisión exhaustiva al recibir cada bolsa: desocupamos y protegemos bolsillos, reportamos botones flojos y generamos un inventario transparente con folio antes de lavar.',
  },
  {
    titulo: 'Calidad Impecable',
    detalle:
      'Estándares rigurosos de desmanchado puntual, lavado a temperatura óptima y planchado suave a vapor que garantiza prendas suaves, limpias y con aroma duradero.',
  },
  {
    titulo: 'Puntualidad Absoluta',
    detalle:
      'Respetamos el tiempo de nuestros clientes cumpliendo cada franja horaria pactada, con seguimiento en tiempo real mediante semáforo de progreso y notificaciones por WhatsApp.',
  },
  {
    titulo: 'Calidez Familiar',
    detalle:
      'Trato cercano, amable y humano de Las Danis, siempre dispuestas a asesorar sobre el cuidado de prendas delicadas y manchas difíciles.',
  },
];

export const ValoresPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <main className="max-w-[1120px] mx-auto my-7 px-4">
      <article className="bg-white rounded-[12px] p-6 sm:p-10 shadow-[0_5px_20px_rgba(0,0,0,0.08)]">
        <h1 className="text-[#256f4e] font-bold text-[28px] sm:text-[36px] mt-0 mb-3">
          Valores
        </h1>
        <p className="text-[16px] text-[#4b5851] mb-6 leading-relaxed">
          Seis principios fundamentales que guían cada ciclo de lavado, desde que recibimos tus prendas hasta que las entregamos listas para usar.
        </p>

        <ul className="space-y-4 list-disc pl-6 text-[16px] leading-[1.75] text-[#26332b]">
          {VALORES.map((valor) => (
            <li key={valor.titulo}>
              <strong className="text-[#256f4e]">{valor.titulo}:</strong> {valor.detalle}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="inline-block mt-7 bg-[#55b98b] hover:bg-[#b8ebd2] text-[#133523] font-bold px-5 py-3 rounded-[6px] border border-[#256f4e] transition-colors"
        >
          ← Regresar al menú principal
        </button>
      </article>
    </main>
  );
};
