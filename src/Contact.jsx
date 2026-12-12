import { useRef, useState } from 'react';
import data from './data.js';
import Icon from './Icon.jsx';
import { safeURL, validEmail } from './utils.js';

const { profile } = data;
const email = validEmail(profile.email) ? profile.email : null;
const contactItems = [
  { name: 'Email', label: email, icon: 'email', placeholder: '[Tu email]', href: email && `mailto:${email}` },
  { name: 'LinkedIn', label: 'LinkedIn', icon: 'linkedin', placeholder: '[Tu perfil de LinkedIn]', href: safeURL(profile.linkedin) },
  { name: 'GitHub', label: 'GitHub', icon: 'github', placeholder: '[Tu perfil de GitHub]', href: safeURL(profile.github) },
];

export default function Contact() {
  const [status, setStatus] = useState('');
  const [fallback, setFallback] = useState(null);
  const fallbackRef = useRef(null);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const fields = new FormData(form);
    const name = String(fields.get('name')).trim();
    const message = String(fields.get('message')).trim();
    if (!name || message.length < 10) { setStatus('Completá tu nombre y escribí un mensaje de al menos 10 caracteres.'); return; }
    const text = `Hola, ${profile.name}.\n\n${message}\n\n${name}\n${fields.get('email')}`;
    if (email) {
      const subject = `${fields.get('subject')} · Portfolio`;
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
      setStatus('Tu mensaje está preparado para abrirse en tu aplicación de correo. Revisalo y enviá desde allí.');
      return;
    }
    const copyText = `Asunto: ${fields.get('subject')}\n\n${text}`;
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(copyText);
      setStatus('Mensaje copiado. El email de contacto aún está pendiente; no se envió ningún mensaje.');
    } catch {
      setStatus('El navegador no permitió copiar. Podés seleccionar y copiar tu mensaje acá. No se envió ningún mensaje.');
      setFallback(copyText);
      requestAnimationFrame(() => fallbackRef.current?.select());
    }
  }

  return (
    <section className="contact section-space section-anchor" id="contacto" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-kicker"><span>05 / CONTACTO</span><span>LAS BUENAS IDEAS EMPIEZAN CON UNA CONVERSACIÓN</span></div>
        <div className="contact-grid">
          <div className="contact-copy">
            <p className="eyebrow"><span className="status-dot"></span> ABIERTA A OPORTUNIDADES</p>
            <h2 id="contact-title">¿Y si lo<br /><em>conversamos?</em><span className="contact-star" aria-hidden="true">↗</span></h2>
            <p>Si buscás una persona con curiosidad, compromiso y ganas de aportar en un equipo de Sistemas, me encantaría conocerte.</p>
            <div className="contact-links">
              {contactItems.map((item) => item.href
                ? <a key={item.name} className="contact-link" href={item.href} {...(item.name !== 'Email' && { target: '_blank', rel: 'noopener noreferrer' })}><Icon name={item.icon} /><span>{item.label}</span><span aria-hidden="true">↗</span></a>
                : <div key={item.name} className="contact-placeholder"><Icon name={item.icon} /><span>{item.placeholder}</span></div>)}
            </div>
          </div>
          <form className="contact-form" onSubmit={submit} onInput={() => setStatus('')}>
            <div className="form-heading"><h3>Dejame un mensaje</h3><span aria-hidden="true">↗</span></div>
            <div className="form-row">
              <div className="field"><label htmlFor="contact-name">Tu nombre <span>*</span></label><input id="contact-name" name="name" autoComplete="name" placeholder="¿Cómo te llamás?" required maxLength={100} /></div>
              <div className="field"><label htmlFor="contact-email">Tu email <span>*</span></label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="hola@tuemail.com" required maxLength={254} /></div>
            </div>
            <div className="field"><label htmlFor="contact-subject">Asunto <span>*</span></label><select name="subject" id="contact-subject" required defaultValue=""><option value="" disabled>¿Sobre qué te gustaría conversar?</option><option>Oportunidad laboral</option><option>Proyecto o colaboración</option><option>Una consulta</option></select></div>
            <div className="field"><label htmlFor="contact-message">Tu mensaje <span>*</span></label><textarea name="message" id="contact-message" rows={4} placeholder="Contame un poco más…" required minLength={10} maxLength={5000}></textarea></div>
            <button className="button button-primary form-submit" type="submit"><span>{email ? 'Preparar email' : 'Copiar mensaje'}</span><Icon name="arrowUpRight" /></button>
            <p className="form-note">{email ? 'Se abrirá tu aplicación de correo con el mensaje preparado. El envío se confirma desde allí.' : 'El email de contacto está por completar. Podés preparar y copiar tu mensaje.'}</p>
            <p className="form-status" role="status" aria-live="polite">{status}</p>
            {fallback && <textarea ref={fallbackRef} className="form-fallback" aria-label="Mensaje preparado para copiar" readOnly value={fallback} />}
          </form>
        </div>
      </div>
    </section>
  );
}
