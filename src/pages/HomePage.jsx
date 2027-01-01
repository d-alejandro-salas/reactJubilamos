// src/pages/HomePage.jsx
import { Link } from 'react-router-dom';
import AnsesAlert from '../components/home/AnsesAlert';
import ServicesSection from '../components/home/ServicesSection';
import Seo from '../components/seo/Seo';
import { CONTACT, SITE_URL, SOCIAL_LINKS, WHATSAPP_MESSAGES, mailUrl, telUrl, whatsappUrl } from '../config/site';
import { trackContact } from '../utils/metaPixel';

const FEATURES = [
  { title: 'Entrevistas Virtuales:', text: 'Asesoramiento remoto sin necesidad de desplazarte' },
  { title: 'Alcance Nacional:', text: 'Gestionamos trámites en todo el país' },
  { title: 'Defensa Integral:', text: 'Protección de tus derechos en sede administrativa y judicial' },
];

// Datos estructurados para Google (resultado enriquecido de negocio local)
const LEGAL_SERVICE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  name: 'Jubilamos – Estudio Jurídico Previsional',
  url: SITE_URL,
  telephone: `+${CONTACT.phone}`,
  email: CONTACT.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: CONTACT.street,
    addressLocality: 'Ciudad Autónoma de Buenos Aires',
    addressCountry: 'AR',
  },
  areaServed: 'AR',
  sameAs: SOCIAL_LINKS.filter(({ id }) => ['fb', 'ig', 'yt'].includes(id)).map(({ href }) => href),
};

export default function HomePage() {
  return (
    <>
      <Seo
        title="Jubilamos – Derecho Previsional y Sucesiones"
        description="Estudio jurídico especializado en jubilaciones, pensiones, reajustes y sucesiones. Atención remota en todo el país."
        path="/"
        jsonLd={LEGAL_SERVICE_JSON_LD}
      />

      <section id="introduction" className="heroSection">
        <div className="heroContainer">
          <div className="heroBadge">
            <span className="heroBadgeDot" />
            Dres. Monti &amp; Ferrara • Estudio Jurídico Previsional
          </div>

          <h1 className="heroTitle">
            Estudio Jurídico Especializado en <span className="heroHighlight">Derecho Previsional</span> y Sucesiones
          </h1>

          <p className="heroDescription">
            En <strong>Jubilamos</strong> nos especializamos en brindarte la mejor orientación y resguardo en tus
            trámites frente a <strong>ANSES</strong>, tanto en sede administrativa como judicial, garantizándote máxima
            seguridad jurídica, calidez y celeridad a lo largo de todo el proceso.
          </p>

          <div className="heroFeatures">
            {FEATURES.map(({ title, text }) => (
              <div className="heroFeatureItem" key={title}>
                <span className="heroCheck" aria-hidden="true">✓</span> <strong>{title}</strong> {text}
              </div>
            ))}
          </div>

          <p className="heroSplitPrompt">Elegí cómo querés empezar tu consulta:</p>

          <div className="heroSplit">
            <Link
              to="/consulta?para=directo"
              className="heroSplitCard heroSplitCard--primary"
              onClick={() => trackContact('hero_split_directo')}
            >
              <span className="heroSplitCard__eyebrow">
                <span aria-hidden="true">👤</span> ES PARA MÍ
              </span>
              <strong className="heroSplitCard__title">Quiero jubilarme o revisar lo que cobro</strong>
              <span className="heroSplitCard__desc">
                Te guiamos con 3 preguntas simples y te conectamos directo por WhatsApp.
              </span>
              <span className="heroSplitCard__cta">Evaluar mi caso en 1 minuto →</span>
            </Link>

            <Link
              to="/consulta?para=familiar"
              className="heroSplitCard heroSplitCard--secondary"
              onClick={() => trackContact('hero_split_familiar')}
            >
              <span className="heroSplitCard__eyebrow">
                <span aria-hidden="true">👨‍👩‍👧</span> ES PARA UN FAMILIAR
              </span>
              <strong className="heroSplitCard__title">Consulto por mi mamá, papá u otro familiar</strong>
              <span className="heroSplitCard__desc">
                Analizamos aportes, reajustes, pensiones o sucesiones sin que tengan que viajar.
              </span>
              <span className="heroSplitCard__cta">Iniciar consulta guiada →</span>
            </Link>
          </div>

          <div className="heroSecondaryActions">
            <a
              href={telUrl}
              className="heroSecondaryLink"
              onClick={() => trackContact('phone_hero_cta')}
            >
              <span aria-hidden="true">📞</span> Llamanos al {CONTACT.phoneDisplay}
            </a>
            <span className="heroSecondarySep" aria-hidden="true">•</span>
            <a
              href={whatsappUrl(WHATSAPP_MESSAGES.interview)}
              target="_blank"
              rel="noopener noreferrer"
              className="heroSecondaryLink"
              onClick={() => trackContact('whatsapp_hero')}
            >
              <span aria-hidden="true">💬</span> WhatsApp directo
            </a>
            <span className="heroSecondarySep" aria-hidden="true">•</span>
            <a href={mailUrl} className="heroSecondaryLink">
              <span aria-hidden="true">✉️</span> {CONTACT.email}
            </a>
          </div>
        </div>
      </section>

      <main>
        <ServicesSection />
        <AnsesAlert />
      </main>
    </>
  );
}
