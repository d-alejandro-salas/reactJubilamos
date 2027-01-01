// src/components/funnel/PreQualifyFunnel.jsx
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CONTACT, telUrl, whatsappUrl } from '../../config/site';
import { trackContact, trackLead } from '../../utils/metaPixel';

const AUDIENCES = [
  { id: 'directo', label: 'Para mí', hint: 'Soy la persona titular del trámite' },
  { id: 'familiar', label: 'Para un familiar', hint: 'Consulto por mi mamá, papá u otro ser querido' },
];

const TOPICS = [
  { id: 'reajuste', label: 'Aumentar jubilación / pensión (Reajuste)', short: 'Reajuste de haberes' },
  { id: 'jubilacion', label: 'Jubilación (iniciar trámite)', short: 'Jubilación' },
  { id: 'pension', label: 'Pensión por fallecimiento', short: 'Pensión por fallecimiento' },
  { id: 'renta', label: 'Renta vitalicia (ex AFJP)', short: 'Renta vitalicia' },
  { id: 'sucesiones', label: 'Sucesión / Herencia', short: 'Sucesión' },
  { id: 'invalidez_puam', label: 'Retiro por invalidez o PUAM', short: 'Invalidez / PUAM' },
];

const FOLLOW_UP_QUESTIONS = {
  reajuste: {
    question: '¿Cuál es la situación actual del haber?',
    options: [
      { id: 'mayor_minima', label: 'Cobra más que la jubilación mínima', qualification: 'alta' },
      { id: 'sentencia', label: 'Ya tiene juicio iniciado o sentencia firme contra ANSES', qualification: 'alta' },
      {
        id: 'minima',
        label: 'Cobra la jubilación mínima',
        qualification: 'revisar',
        notice:
          'Aclaración importante: si la jubilación fue otorgada por moratoria y se cobra la mínima, en muchos casos no corresponde reajuste judicial. Igual conviene verificar si hubo aportes previos en relación de dependencia o cajas especiales.',
      },
      { id: 'no_sabe', label: 'No estoy seguro, tengo el recibo de cobro', qualification: 'media' },
    ],
  },
  jubilacion: {
    question: '¿En qué situación está respecto a la edad y los aportes?',
    options: [
      { id: 'edad_y_aportes', label: 'Tiene edad (60+ mujer / 65+ varón) y 30 años de aportes', qualification: 'alta' },
      { id: 'faltan_aportes', label: 'Ya tiene la edad jubilatoria, pero le faltan aportes', qualification: 'alta' },
      { id: 'anticipada', label: 'Le faltan hasta 5 años para cumplir la edad', qualification: 'media' },
      { id: 'evaluar', label: 'No estoy seguro y quiero que revisen sus aportes', qualification: 'media' },
    ],
  },
  pension: {
    question: '¿Qué vínculo tiene con la persona fallecida?',
    options: [
      { id: 'conyuge', label: 'Cónyuge (matrimonio)', qualification: 'alta' },
      { id: 'conviviente', label: 'Conviviente (en pareja sin casamiento)', qualification: 'alta' },
      { id: 'hijo', label: 'Hijo/a menor o mayor con discapacidad', qualification: 'alta' },
      { id: 'rechazo', label: 'ANSES ya rechazó la pensión y quiero reclamar', qualification: 'alta' },
    ],
  },
  renta: {
    question: '¿Cuánto cobra hoy por la renta vitalicia?',
    options: [
      { id: 'debajo_minima', label: 'Cobra menos que la jubilación mínima', qualification: 'alta' },
      { id: 'revisar', label: 'No estoy seguro, quiero que revisen el monto', qualification: 'media' },
    ],
  },
  sucesiones: {
    question: '¿En qué etapa está la sucesión?',
    options: [
      { id: 'sin_iniciar', label: 'Todavía no la iniciamos', qualification: 'alta' },
      { id: 'iniciada', label: 'Ya está iniciada y necesitamos asesoramiento', qualification: 'alta' },
    ],
  },
  invalidez_puam: {
    question: '¿Qué beneficio necesitás consultar?',
    options: [
      { id: 'invalidez', label: 'Retiro por invalidez (incapacidad laboral del 66% o más)', qualification: 'alta' },
      { id: 'puam', label: 'PUAM (65 años o más sin aportes)', qualification: 'alta' },
    ],
  },
};

export default function PreQualifyFunnel() {
  const [searchParams] = useSearchParams();
  const initialAudience = AUDIENCES.find((item) => item.id === searchParams.get('para')) ?? null;

  const [step, setStep] = useState(initialAudience ? 2 : 1);
  const [audience, setAudience] = useState(initialAudience);
  const [topic, setTopic] = useState(null);
  const [detail, setDetail] = useState(null);
  const [name, setName] = useState('');

  const followUp = topic ? FOLLOW_UP_QUESTIONS[topic.id] : null;

  const buildWhatsAppMessage = () => {
    const greeting = name.trim() ? 'Hola, soy ' + name.trim() + '.' : 'Hola.';
    const who = audience?.id === 'familiar' ? 'Consulto por un familiar.' : 'La consulta es para mí.';
    const lines = [
      greeting,
      who,
      topic ? 'Trámite: ' + topic.short + '.' : '',
      detail ? 'Situación: ' + detail.label + '.' : '',
    ];
    return lines.filter(Boolean).join('\n');
  };

  const handleSelectAudience = (item) => {
    setAudience(item);
    setStep(2);
  };

  const handleSelectTopic = (item) => {
    setTopic(item);
    setDetail(null);
    setStep(3);
  };

  const handleSelectDetail = (item) => {
    setDetail(item);
    setStep(4);
  };

  const handleBack = () => {
    if (step > 1) setStep((prev) => prev - 1);
  };

  const handleReset = () => {
    setStep(1);
    setAudience(null);
    setTopic(null);
    setDetail(null);
    setName('');
  };

  const handleOpenWhatsApp = () => {
    trackLead({
      content_category: topic?.id || 'general',
      audience: audience?.id || 'directo',
      qualification: detail?.qualification || 'media',
    });
    window.open(whatsappUrl(buildWhatsAppMessage()), '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="funnelCard" aria-labelledby="funnelTitle">
      <div className="funnelCard__progress" aria-label={'Paso ' + step + ' de 4'}>
        <div className="funnelCard__meta">
          <span className="funnelCard__stepText">
            {step < 4 ? 'Paso ' + step + ' de 3' : 'Consulta lista'}
          </span>
          {audience && step >= 2 && step < 4 && (
            <span className="funnelCard__audienceTag">
              {audience.id === 'familiar' ? 'Consulta por un familiar' : 'Consulta personal'}
            </span>
          )}
        </div>
        <div className="funnelCard__bar">
          <div className="funnelCard__barFill" style={{ width: (step / 4) * 100 + '%' }} />
        </div>
      </div>

      {step === 1 && (
        <div className="funnelStep">
          <h2 id="funnelTitle" className="funnelStep__title">
            1. ¿Para quién es la consulta?
          </h2>
          <p className="funnelStep__subtitle">Tocá una opción para empezar.</p>
          <div className="funnelOptions">
            {AUDIENCES.map((item) => (
              <button
                key={item.id}
                type="button"
                className="funnelOptionBtn"
                onClick={() => handleSelectAudience(item)}
              >
                <span className="funnelOptionBtn__title">{item.label}</span>
                <span className="funnelOptionBtn__hint">{item.hint}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="funnelStep">
          <h2 id="funnelTitle" className="funnelStep__title">
            2. ¿Qué trámite necesitás consultar?
          </h2>
          <p className="funnelStep__subtitle">Elegí el tema principal.</p>
          <div className="funnelOptions funnelOptions--grid">
            {TOPICS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="funnelOptionBtn"
                onClick={() => handleSelectTopic(item)}
              >
                <span className="funnelOptionBtn__title">{item.label}</span>
              </button>
            ))}
          </div>
          <button type="button" className="funnelBackBtn" onClick={handleBack}>
            ← Cambiar (para mí / para un familiar)
          </button>
        </div>
      )}

      {step === 3 && followUp && (
        <div className="funnelStep">
          <h2 id="funnelTitle" className="funnelStep__title">
            3. {followUp.question}
          </h2>
          <p className="funnelStep__subtitle">Esto nos ayuda a darte una respuesta precisa desde el primer mensaje.</p>
          <div className="funnelOptions">
            {followUp.options.map((item) => (
              <button
                key={item.id}
                type="button"
                className="funnelOptionBtn"
                onClick={() => handleSelectDetail(item)}
              >
                <span className="funnelOptionBtn__title">{item.label}</span>
              </button>
            ))}
          </div>
          <button type="button" className="funnelBackBtn" onClick={handleBack}>
            ← Cambiar trámite
          </button>
        </div>
      )}

      {step === 4 && (
        <div className="funnelStep">
          <h2 id="funnelTitle" className="funnelStep__title">
            ¡Listo! Ya armamos tu consulta
          </h2>

          <div className="funnelSummary">
            <p>
              <strong>Consulta:</strong> {audience?.label}
            </p>
            <p>
              <strong>Trámite:</strong> {topic?.short}
            </p>
            <p>
              <strong>Situación:</strong> {detail?.label}
            </p>
          </div>

          {detail?.notice && (
            <p className="funnelNotice" role="note">
              {detail.notice}
            </p>
          )}

          <div className="funnelNameField">
            <label htmlFor="funnel-name">Tu nombre (opcional)</label>
            <input
              id="funnel-name"
              type="text"
              autoComplete="name"
              maxLength={80}
              placeholder="Ej: Marta o Carlos"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="funnelActions">
            <button type="button" className="funnelSubmitBtn" onClick={handleOpenWhatsApp}>
              <span aria-hidden="true">💬</span> Enviar consulta por WhatsApp
            </button>
            <a
              href={telUrl}
              className="funnelCallBtn"
              onClick={() => trackContact('phone_funnel', { content_category: topic?.id || 'general' })}
            >
              <span aria-hidden="true">📞</span> Llamar al {CONTACT.phoneDisplay}
            </a>
          </div>

          <div className="funnelFooterLinks">
            <button type="button" className="funnelBackBtn" onClick={handleReset}>
              ↺ Empezar de nuevo
            </button>
            <p className="funnelPrivacy">
              Tratamos tus datos con secreto profesional según nuestra{' '}
              <Link to="/politica-de-privacidad">Política de Privacidad</Link>.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
