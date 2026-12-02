import React from 'react';
import { PageType } from '../types';

interface PageProps {
  onNavigate: (page: PageType) => void;
}

export const VisionPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <main className="max-w-[1120px] mx-auto my-7 px-4">
      <article className="bg-surface-container-lowest rounded-[2rem] p-6 sm:p-10 shadow-[0_8px_30px_rgba(90,69,203,0.08)] border border-primary-fixed/70">
        <span className="inline-block px-3.5 py-1 rounded-full bg-primary-fixed text-primary font-bold text-xs uppercase tracking-wider mb-3">
          Mirada Hacia el Futuro
        </span>
        <h1 className="text-primary font-extrabold text-[28px] sm:text-[36px] mt-0 mb-4">
          Nuestra Visión
        </h1>
        <p className="text-[17px] leading-[1.7] text-on-surface-variant mb-6">
          Consolidarnos como la{' '}
          <strong className="text-primary font-semibold">lavandería boutique de referencia y mayor confianza</strong> en la comunidad, reconocida por la excelencia en el trato a nuestros clientes, la innovación en técnicas sostenibles de lavado, la puntualidad de nuestras entregas y por promover un estilo de vida cómodo, limpio y libre de preocupaciones cotidianas para los hogares.
        </p>

        <h2 className="text-secondary font-bold text-[20px] mb-3">
          Metas Estratégicas hacia el Futuro
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-7">
          <div className="p-4 rounded-2xl bg-secondary-fixed/35 border border-secondary-fixed">
            <strong className="text-secondary block mb-1">Flota de reparto sustentable</strong>
            <span className="text-[14px] text-on-surface-variant">
              Transición progresiva hacia unidades eléctricas de cero emisiones para rutas locales.
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-pink-50 border border-pink-200">
            <strong className="text-pink-800 block mb-1">Huella de carbono reducida</strong>
            <span className="text-[14px] text-on-surface-variant">
              Uso de empaques compostables y energía renovable en planta (Objetivo 2026).
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-primary-fixed/35 border border-primary-fixed">
            <strong className="text-primary block mb-1">Expansión de cobertura</strong>
            <span className="text-[14px] text-on-surface-variant">
              Apertura de nuevos puntos de cercanía y ampliación de rutas de recolección a domicilio.
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-secondary-fixed/35 border border-secondary-fixed">
            <strong className="text-secondary block mb-1">Digitalización total del servicio</strong>
            <span className="text-[14px] text-on-surface-variant">
              Seguimiento en tiempo real por folio, notificaciones por WhatsApp y control de calidad por KPI.
            </span>
          </div>
        </div>

        <div className="flex justify-center my-4">
          <img
            src="/img/Img_i.jpeg"
            alt="Instalaciones y servicio de Lavandería Las Danis"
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
