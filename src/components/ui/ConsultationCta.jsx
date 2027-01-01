// src/components/ui/ConsultationCta.jsx
import { WHATSAPP_MESSAGES, telUrl, whatsappUrl } from '../../config/site';
import { trackContact } from '../../utils/metaPixel';

export default function ConsultationCTA() {
  return (
    <div className="ctaContainer">
      <a
        href={whatsappUrl(WHATSAPP_MESSAGES.interview)}
        target="_blank"
        rel="noopener noreferrer"
        className="ctaBtn ctaBtn--left"
        onClick={() => trackContact('whatsapp_hero')}
      >
        <span className="ctaIcon" aria-hidden="true">📅</span> Agendá tu Entrevista Virtual
      </a>

      <a
        href={telUrl}
        className="ctaBtn ctaBtn--right"
        onClick={() => trackContact('phone_hero_cta')}
      >
        <span className="ctaIcon" aria-hidden="true">📞</span> Llamanos Directamente
      </a>
    </div>
  );
}
