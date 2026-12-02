import React from 'react';
import { PageType } from '../types';

interface PageProps {
  onNavigate: (page: PageType) => void;
}

export const VisionPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <main className="max-w-[1120px] mx-auto my-7 px-4">
      <article className="bg-white rounded-[12px] p-6 sm:p-10 shadow-[0_5px_20px_rgba(0,0,0,0.08)]">
        <h1 className="text-[#256f4e] font-bold text-[28px] sm:text-[36px] mt-0 mb-4">
          Visión
        </h1>
        <p className="text-[17px] leading-[1.7] text-[#26332b] mb-6">
          Consolidarnos como la{' '}
          <strong className="text-[#256f4e]">lavandería boutique de referencia y mayor confianza</strong> en la comunidad, reconocida por la excelencia en el trato a nuestros clientes, la innovación en técnicas sostenibles de lavado, la puntualidad de nuestras entregas y por promover un estilo de vida cómodo, limpio y libre de preocupaciones cotidianas para los hogares.
        </p>

        <h2 className="text-[#256f4e] font-bold text-[20px] mb-3">
          Metas Estratégicas hacia el Futuro
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-[15px] leading-[1.7] text-[#26332b] mb-7">
          <li>
            <strong>Flota de reparto sustentable:</strong> Transición progresiva hacia unidades eléctricas de cero emisiones para rutas locales.
          </li>
          <li>
            <strong>Reducción de la huella de carbono textil:</strong> Uso de empaques compostables y energía renovable en planta (Objetivo 2026).
          </li>
          <li>
            <strong>Expansión de cobertura:</strong> Apertura de nuevos puntos de cercanía y ampliación de rutas de recolección a domicilio.
          </li>
          <li>
            <strong>Digitalización total del servicio:</strong> Seguimiento en tiempo real por folio, notificaciones por WhatsApp y control de calidad por KPI.
          </li>
        </ul>

        <div className="flex justify-center my-4">
          <img
            src="/img/Img_i.jpeg"
            alt="Instalaciones y servicio de Lavandería Las Danis"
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
