import { useState, useEffect } from 'react';
import { PageType } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { MisionPage } from './pages/MisionPage';
import { VisionPage } from './pages/VisionPage';
import { ValoresPage } from './pages/ValoresPage';
import { CmiPage } from './pages/CmiPage';
import { CmiPerspectivaPage } from './pages/CmiPerspectivaPage';
import { AfinidadPage } from './pages/AfinidadPage';
import { FodaPage } from './pages/FodaPage';
import { MapaEstrategicoPage } from './pages/MapaEstrategicoPage';
import { KpisPage } from './pages/KpisPage';
import { NosotrosPage } from './pages/NosotrosPage';
import { ServiciosPage } from './pages/ServiciosPage';
import { AgendarPage } from './pages/AgendarPage';
import { RastreoPage } from './pages/RastreoPage';
import { AdminPage } from './pages/AdminPage';

const VALID_PAGES: PageType[] = [
  'inicio',
  'mision',
  'vision',
  'valores',
  'cmi',
  'cmi-financiera',
  'cmi-clientes',
  'cmi-procesos',
  'cmi-aprendizaje',
  'afinidad',
  'foda',
  'mapa',
  'kpis',
  'nosotros',
  'servicios',
  'agendar',
  'rastreo',
  'admin',
];

export function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('inicio');
  const [trackingFolio, setTrackingFolio] = useState<string>('');

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (!hash) {
        setCurrentPage('inicio');
        return;
      }
      if (hash.startsWith('rastreo')) {
        setCurrentPage('rastreo');
        const parts = hash.split('/');
        if (parts[1]) {
          setTrackingFolio(parts[1]);
        }
        return;
      }
      if (VALID_PAGES.includes(hash as PageType)) {
        setCurrentPage(hash as PageType);
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleNavigate = (page: PageType, param?: string) => {
    setCurrentPage(page);

    if (page === 'rastreo') {
      if (param) {
        setTrackingFolio(param);
        window.location.hash = `rastreo/${param}`;
      } else {
        window.location.hash = 'rastreo';
      }
    } else if (page === 'inicio') {
      window.location.hash = '';
    } else {
      window.location.hash = page;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface relative overflow-x-hidden">
      {/* Orbes ambientales suaves en lila, celeste y rosa pastel */}
      <div className="no-print pointer-events-none fixed -top-28 -left-24 w-96 h-96 bg-primary-fixed/40 rounded-full blur-3xl -z-10" />
      <div className="no-print pointer-events-none fixed top-1/3 -right-24 w-96 h-96 bg-secondary-fixed/45 rounded-full blur-3xl -z-10" />
      <div className="no-print pointer-events-none fixed -bottom-24 left-1/3 w-80 h-80 bg-pink-200/35 rounded-full blur-3xl -z-10" />

      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <div className="flex-1">
        {currentPage === 'inicio' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'mision' && <MisionPage onNavigate={handleNavigate} />}
        {currentPage === 'vision' && <VisionPage onNavigate={handleNavigate} />}
        {currentPage === 'valores' && <ValoresPage onNavigate={handleNavigate} />}
        {currentPage === 'cmi' && <CmiPage onNavigate={handleNavigate} />}
        {currentPage === 'cmi-financiera' && (
          <CmiPerspectivaPage perspectiveId="financiera" onNavigate={handleNavigate} />
        )}
        {currentPage === 'cmi-clientes' && (
          <CmiPerspectivaPage perspectiveId="clientes" onNavigate={handleNavigate} />
        )}
        {currentPage === 'cmi-procesos' && (
          <CmiPerspectivaPage perspectiveId="procesos" onNavigate={handleNavigate} />
        )}
        {currentPage === 'cmi-aprendizaje' && (
          <CmiPerspectivaPage perspectiveId="aprendizaje" onNavigate={handleNavigate} />
        )}
        {currentPage === 'afinidad' && <AfinidadPage onNavigate={handleNavigate} />}
        {currentPage === 'foda' && <FodaPage onNavigate={handleNavigate} />}
        {currentPage === 'mapa' && <MapaEstrategicoPage onNavigate={handleNavigate} />}
        {currentPage === 'kpis' && <KpisPage onNavigate={handleNavigate} />}
        {currentPage === 'nosotros' && <NosotrosPage onNavigate={handleNavigate} />}
        {currentPage === 'servicios' && <ServiciosPage onNavigate={handleNavigate} />}
        {currentPage === 'agendar' && (
          <AgendarPage
            onNavigate={handleNavigate}
            onOrderCreated={(folio) => setTrackingFolio(folio)}
          />
        )}
        {currentPage === 'rastreo' && (
          <RastreoPage onNavigate={handleNavigate} initialFolio={trackingFolio} />
        )}
        {currentPage === 'admin' && <AdminPage onNavigate={handleNavigate} />}
      </div>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
