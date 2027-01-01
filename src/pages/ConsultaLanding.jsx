// src/pages/ConsultaLanding.jsx
import { Link } from 'react-router-dom';
import PreQualifyFunnel from '../components/funnel/PreQualifyFunnel';
import Seo from '../components/seo/Seo';

const TRUST_ITEMS = [
  { title: 'Dres. Monti & Ferrara', text: 'Abogados dedicados exclusivamente al Derecho Previsional.' },
  { title: 'Entrevistas Virtuales', text: 'Te asesoramos por WhatsApp o videollamada sin que tengas que viajar.' },
  { title: 'Todo el país', text: 'Gestionamos trámites ante ANSES y Justicia Federal en toda Argentina.' },
];

export default function ConsultaLanding() {
  return (
    <>
      <Seo
        title="Evaluá tu trámite previsional | Jubilamos"
        description="Respondé 3 preguntas simples y recibí asesoramiento por WhatsApp de los Dres. Monti y Ferrara. Jubilaciones, reajustes, pensiones y sucesiones en todo el país."
        path="/consulta"
      />
      <main className="consultaPage">
        <div className="consultaHero">
          <div className="consultaBadge">
            <span className="consultaBadge__dot" aria-hidden="true" />
            Estudio Jurídico Previsional • Atención en todo el país
          </div>
          <h1>Evaluá tu trámite en 1 minuto</h1>
          <p className="consultaSubtitle">
            Tocá las opciones según tu caso y hablá directo con nuestro equipo por WhatsApp con tu consulta ya ordenada.
          </p>
        </div>

        <PreQualifyFunnel />

        <section className="consultaTrust" aria-label="Respaldo del estudio">
          {TRUST_ITEMS.map(({ title, text }) => (
            <div key={title} className="consultaTrust__item">
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </section>

        <p className="consultaHomeLink">
          <Link to="/">Ver todos nuestros servicios e información completa en la web →</Link>
        </p>
      </main>
    </>
  );
}
