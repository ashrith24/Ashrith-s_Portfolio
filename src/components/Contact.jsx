import { useState } from 'react';
import emailjs from '@emailjs/browser';
import Reveal from './Reveal.jsx';
import { ArrowUpRight, Copy, Check } from './Icons.jsx';
import { profile, socials, emailjsConfig } from '../data/portfolio.js';

const INITIAL = { name: '', email: '', subject: '', message: '', company: '' };

export default function Contact() {
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [copied, setCopied] = useState(false);

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    if (form.company) return; // honeypot: bots fill hidden fields
    setStatus('sending');
    try {
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        { name: form.name, email: form.email, subject: form.subject, message: form.message, to_email: profile.email },
        { publicKey: emailjsConfig.publicKey }
      );
      setStatus('sent');
      setForm(INITIAL);
    } catch (err) {
      console.error('EmailJS error', err);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section panel contact">
      <div className="container contact__grid">
        <Reveal className="contact__intro">
          <p className="eyebrow"><span className="eyebrow__index">(06)</span> Contact</p>
          <h2 className="contact__title">
            Let&apos;s build something <em className="serif">worth</em> using.
          </h2>
          <p className="muted">
            Have a role, a project or just a question? My inbox is open and I usually reply within a day.
          </p>

          <button className="email-pill" onClick={copyEmail} aria-live="polite">
            <span>{profile.email}</span>
            <span className="email-pill__icon">{copied ? <Check /> : <Copy />}</span>
            <span className="email-pill__label">{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <ul className="contact__socials">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="link-arrow">
                  {s.label} <ArrowUpRight size={14} />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120} as="form" className="form" onSubmit={submit}>
          <div className="form__row">
            <label className="field">
              <span>Name</span>
              <input name="name" value={form.name} onChange={update} required autoComplete="name" placeholder="Your name" />
            </label>
            <label className="field">
              <span>Email</span>
              <input name="email" type="email" value={form.email} onChange={update} required autoComplete="email" placeholder="you@company.com" />
            </label>
          </div>
          <label className="field">
            <span>Subject</span>
            <input name="subject" value={form.subject} onChange={update} placeholder="Internship, freelance, collab…" />
          </label>
          <label className="field">
            <span>Message</span>
            <textarea name="message" value={form.message} onChange={update} required rows={5} placeholder="Tell me a little about it" />
          </label>
          <label className="hp" aria-hidden="true">
            Company <input name="company" value={form.company} onChange={update} tabIndex={-1} autoComplete="off" />
          </label>

          <div className="form__footer">
            <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'} <ArrowUpRight />
            </button>
            <p className={`form__status is-${status}`} role="status" aria-live="polite">
              {status === 'sent' && 'Thanks! Your message is on its way.'}
              {status === 'error' && 'Something went wrong. Please email me directly.'}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
