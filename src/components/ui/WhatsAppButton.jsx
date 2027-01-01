// src/components/ui/WhatsAppButton.jsx
import { FaWhatsapp } from 'react-icons/fa6';
import { whatsappUrl } from '../../config/site';
import { trackContact } from '../../utils/metaPixel';

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      className="wsp-btn"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      onClick={() => trackContact('whatsapp_floating')}
    >
      <FaWhatsapp className="icono" aria-hidden="true" />
    </a>
  );
}
