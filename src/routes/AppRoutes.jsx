// src/routes/AppRoutes.jsx
import { Navigate, Route, Routes } from 'react-router-dom';
import { SERVICES, servicePath } from '../data/services';
import ConsultaLanding from '../pages/ConsultaLanding';
import Contacto from '../pages/Contacto';
import HomePage from '../pages/HomePage';
import Nosotros from '../pages/Nosotros';
import NotFound from '../pages/NotFound';
import PoliticaDePrivacidad from '../pages/PoliticaDePrivacidad';
import ServicePage from '../pages/ServicePage';
import WellnessSectionPage from '../pages/WellnessSectionPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/index.html" element={<Navigate to="/" replace />} />
      <Route path="/consulta" element={<ConsultaLanding />} />
      {SERVICES.map((service) => (
        <Route key={service.slug} path={servicePath(service)} element={<ServicePage service={service} />} />
      ))}
      <Route path="/nosotros" element={<Nosotros />} />
      <Route path="/contacto" element={<Contacto />} />
      <Route path="/articulos" element={<WellnessSectionPage />} />
      <Route path="/politica-de-privacidad" element={<PoliticaDePrivacidad />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
