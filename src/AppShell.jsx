// src/AppShell.jsx
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import FloatingActions from './components/layout/FloatingActions';
import Footer from './components/layout/Footer';
import Header from './components/layout/Header';
import ScrollToTop from './components/layout/ScrollToTop';
import AppRoutes from './routes/AppRoutes';
import { ensureMetaPixel, trackPageView } from './utils/metaPixel';

export default function AppShell() {
  const { pathname } = useLocation();
  const isAdLanding = pathname === '/consulta';

  useEffect(() => {
    ensureMetaPixel();
    trackPageView();
  }, [pathname]);

  return (
    <>
      <ScrollToTop />
      <Header minimal={isAdLanding} />
      <ErrorBoundary>
        <AppRoutes />
      </ErrorBoundary>
      <Footer minimal={isAdLanding} />
      {!isAdLanding && <FloatingActions />}
    </>
  );
}
