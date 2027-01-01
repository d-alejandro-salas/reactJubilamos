// src/components/ui/PageCta.jsx
import { Link } from 'react-router-dom';
import { WHATSAPP_MESSAGES, telUrl, whatsappUrl } from '../../config/site';
import { trackContact } from '../../utils/metaPixel';

export default function PageCTA({ title = '¿Tenés dudas sobre este trámite?', serviceTitle }) {
  const message = serviceTitle
    ? `Hola, estuve leyendo sobre "${serviceTitle}" en su web y quisiera hacer una consulta.`
    : WHATSAPP_MESSAGES.consult;

  return (
    <aside className="pageCta">
      <h3 className="pageCta__title">{title}</h3>
      <p className="pageCta__text">
        Analizamos tu situación de manera anticipada para diseñar la mejor estrategia legal.
      </p>
      <div className="pageCta__actions">
        <a
          href={whatsappUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="ctaBtn ctaBtn--left"
          onClick={() => trackContact('whatsapp_service', { content_category: serviceTitle || 'general' })}
        >
          <span aria-hidden="true">💬</span> Consultar por WhatsApp
        </a>
        <a
          href={telUrl}
          className="ctaBtn ctaBtn--right"
          onClick={() => trackContact('phone_service', { content_category: serviceTitle || 'general' })}
        >
          <span aria-hidden="true">📞</span> Llamar ahora
        </a>
      </div>
      <p className="pageCta__quiz">
        <Link to="/consulta">¿Preferís responder 3 preguntas rápidas antes de escribirnos? →</Link>
      </p>
    </aside>
  );
}
