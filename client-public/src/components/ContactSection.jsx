import { useState } from 'react';
import { sendContactMessage } from '../services/portfolioApi.js';
import LoadingScreen from './LoadingScreen.jsx';

const emptyForm = { sender_name: '', sender_email: '', subject: '', body: '' };

function formatSocialName(name) {
  return name.replace(/[-_]/g, ' ').replace(/\b\w/g, letter => letter.toUpperCase());
}

function getSocialHref(url) {
  return /^https?:\/\//i.test(url) || /^mailto:/i.test(url) ? url : `https://${url}`;
}

export default function ContactSection({ profile }) {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  function updateField(field, value) {
    setForm(current => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setStatus('');
    try {
      const { response, data } = await sendContactMessage(form);
      setStatus(response.ok ? 'Thanks — your message has been received.' : data.error || 'Message could not be sent.');
      if (response.ok) setForm(emptyForm);
    } catch {
      setStatus('Could not reach the API. Please try again later.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="contact" className="section contact">
      <div className="contact-intro">
        <p className="eyebrow"><span className="contact-kicker-dot" />04 / GET IN TOUCH</p>
        <h2>Let’s make<br /><span>something matter.</span></h2>
        <p className="contact-description">Have an opportunity, an idea to collaborate, or just want to say hello? Send a note.</p>
        {profile?.socials && Object.entries(profile.socials).filter(([, url]) => url).length > 0 && <div className="contact-socials" aria-label="Social profiles">
          {Object.entries(profile.socials).filter(([, url]) => url).map(([name, url]) => <a className="social" key={name} href={getSocialHref(url)} target="_blank" rel="noreferrer"><span>{formatSocialName(name)}</span><span className="social-arrow" aria-hidden="true">↗</span></a>)}
        </div>}
      </div>
      <form onSubmit={handleSubmit} className="contact-form">
        <div className="contact-form-heading"><span className="contact-form-icon" aria-hidden="true">✉</span><div><h3>Send a message</h3><p>Fill in the details and I’ll get back to you.</p></div></div>
        <label className="contact-field" htmlFor="contact-name"><span>Your name</span><input id="contact-name" placeholder="e.g. Alex Morgan" required value={form.sender_name} onChange={event => updateField('sender_name', event.target.value)} disabled={busy} /></label>
        <label className="contact-field" htmlFor="contact-email"><span>Email address</span><input id="contact-email" type="email" placeholder="you@example.com" required value={form.sender_email} onChange={event => updateField('sender_email', event.target.value)} disabled={busy} /></label>
        <label className="contact-field" htmlFor="contact-subject"><span>Subject <small>OPTIONAL</small></span><input id="contact-subject" placeholder="What would you like to discuss?" value={form.subject} onChange={event => updateField('subject', event.target.value)} disabled={busy} /></label>
        <label className="contact-field" htmlFor="contact-body"><span>Your message</span><textarea id="contact-body" placeholder="Write a few lines…" required rows="4" value={form.body} onChange={event => updateField('body', event.target.value)} disabled={busy} /></label>
        <div className="contact-submit-row"><button className="button" disabled={busy}>{busy ? 'Sending…' : <>Send message <span aria-hidden="true">↗</span></>}</button><p className="muted" aria-live="polite">{status}</p></div>
      </form>
      <LoadingScreen active={busy} message="Sending your message…" />
    </section>
  );
}
