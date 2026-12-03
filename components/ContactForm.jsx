'use client';

import { useState } from 'react';

const FIELD_CLASS =
  'w-full min-w-0 bg-white/80 border border-[var(--line)] rounded-2xl px-4 py-3.5 text-base sm:text-[15px] text-ink placeholder:text-muted/80 font-light outline-none transition-[border-color,box-shadow] duration-300 focus:border-[var(--orange)] focus:shadow-[0_0_0_4px_rgba(228,99,58,0.12)]';

const LABEL_CLASS = 'block mb-2 text-[11px] font-medium tracking-[0.16em] uppercase text-muted';

const TOPICS = [
  'Facility carbon capture assessment',
  'Industrial pilot deployment',
  'Carbon credit offtake',
  'Strategic partnership',
  'Technical due diligence',
  'Procurement enquiry',
];

const CONTACT_EMAIL = process.env.NODE_ENV === 'production'
  ? 'info@tracexero.com'
  : 'nikhilmandia2@gmail.com';

const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+0-9][0-9\s().-]{6,}$/;

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Enter your name.';
  if (!values.email.trim()) errors.email = 'Enter your email.';
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Enter a valid email address.';
  if (!values.phone.trim()) errors.phone = 'Enter a contact number.';
  else if (!PHONE_RE.test(values.phone.trim())) errors.phone = 'Enter a valid contact number.';
  if (!values.topic) errors.topic = 'Select what this enquiry is about.';
  if (!values.message.trim()) errors.message = 'Enter your message.';
  return errors;
}

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-[12px] leading-[1.5] text-[var(--orange)] font-light" role="alert">
      {message}
    </p>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    topic: '',
    message: '',
    honey: '',
  });
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const update = (field) => (e) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [field]: value }));
    setFieldErrors((errs) => {
      if (!errs[field]) return errs;
      const next = validate({ ...values, [field]: value });
      if (!next[field]) {
        const { [field]: _removed, ...rest } = errs;
        return rest;
      }
      return { ...errs, [field]: next[field] };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (values.honey) return;

    const errors = validate(values);
    if (Object.keys(errors).length) {
      setFieldErrors(errors);
      setError('');
      const first = ['name', 'email', 'phone', 'topic', 'message'].find((key) => errors[key]);
      document.getElementById(first)?.focus();
      return;
    }

    const name = values.name.trim();
    const email = values.email.trim();
    const phone = values.phone.trim();
    const company = values.company.trim();
    const topic = values.topic.trim();
    const message = values.message.trim();

    setFieldErrors({});
    setStatus('sending');
    setError('');

    const subject = company
      ? `${topic} — ${name} at ${company}`
      : `${topic} — ${name}`;

    try {
      const res = await fetch(FORMSUBMIT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          Name: name,
          Email: email,
          Phone: phone,
          ...(company ? { Company: company } : {}),
          Topic: topic,
          Message: message,
          _replyto: email,
          _subject: subject,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false' || data.success === false) {
        const detail = typeof data.message === 'string' ? data.message : '';
        if (/activation/i.test(detail)) throw new Error('activation');
        throw new Error('failed');
      }

      setStatus('sent');
    } catch (err) {
      setStatus('idle');
      setError(
        err?.message === 'activation'
          ? `Check ${CONTACT_EMAIL} for an “Activate Form” email and click the link once. After that, submissions will arrive in that inbox.`
          : 'Something went wrong. Please email us directly at info@tracexero.com.'
      );
    }
  };

  if (status === 'sent') {
    const first = values.name.trim().split(' ')[0] || 'there';
    return (
      <div className="paper-card contact-form p-8 sm:p-12 text-center">
        <span className="tick anim-breathe inline-block mb-5" style={{ background: 'var(--green)' }} />
        <p className="eyebrow mb-3">Enquiry received</p>
        <h3 className="font-display text-[32px] leading-tight text-ink mb-3">Thank you, {first}.</h3>
        <p className="text-[15px] leading-[1.8] text-ink-soft font-light max-w-[420px] mx-auto">
          Your note is with the TraceXero team. We&apos;ll reach you at {values.email.trim()} or {values.phone.trim()} within 1–2 business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="paper-card contact-form relative">
      <div className="px-6 sm:px-8 pt-8 pb-5 border-b border-[var(--line)]">
        <p className="eyebrow mb-3">Enquiry</p>
        <h2 className="font-display text-[32px] sm:text-[36px] leading-[1.1] text-ink mb-3">Tell us about your facility</h2>
        <p className="text-[14px] leading-[1.75] text-ink-soft font-light max-w-[460px]">
          A few details are enough. We read every note and reply within 1–2 business days.
        </p>
      </div>

      <div className="p-6 sm:p-8 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="name" className={LABEL_CLASS}>Name <span className="text-[var(--orange)]">*</span></label>
            <input id="name" name="name" type="text" required autoComplete="name" aria-invalid={!!fieldErrors.name} aria-describedby={fieldErrors.name ? 'name-error' : undefined} value={values.name} onChange={update('name')} className={`${FIELD_CLASS}${fieldErrors.name ? ' border-[var(--orange)]' : ''}`} placeholder="Your name" />
            <FieldError id="name-error" message={fieldErrors.name} />
          </div>
          <div>
            <label htmlFor="email" className={LABEL_CLASS}>Email <span className="text-[var(--orange)]">*</span></label>
            <input id="email" name="email" type="email" required autoComplete="email" aria-invalid={!!fieldErrors.email} aria-describedby={fieldErrors.email ? 'email-error' : undefined} value={values.email} onChange={update('email')} className={`${FIELD_CLASS}${fieldErrors.email ? ' border-[var(--orange)]' : ''}`} placeholder="you@company.com" />
            <FieldError id="email-error" message={fieldErrors.email} />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="phone" className={LABEL_CLASS}>Contact number <span className="text-[var(--orange)]">*</span></label>
            <input id="phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" aria-invalid={!!fieldErrors.phone} aria-describedby={fieldErrors.phone ? 'phone-error' : undefined} value={values.phone} onChange={update('phone')} className={`${FIELD_CLASS}${fieldErrors.phone ? ' border-[var(--orange)]' : ''}`} placeholder="+91 98765 43210" />
            <FieldError id="phone-error" message={fieldErrors.phone} />
          </div>
          <div>
            <label htmlFor="company" className={LABEL_CLASS}>Company <span className="normal-case tracking-normal text-muted/80">· optional</span></label>
            <input id="company" name="company" type="text" autoComplete="organization" value={values.company} onChange={update('company')} className={FIELD_CLASS} placeholder="Company name" />
          </div>
        </div>
        <div>
          <label htmlFor="topic" className={LABEL_CLASS}>Enquiry about <span className="text-[var(--orange)]">*</span></label>
          <div className="relative">
            <select
              id="topic"
              name="topic"
              required
              aria-invalid={!!fieldErrors.topic}
              aria-describedby={fieldErrors.topic ? 'topic-error' : undefined}
              value={values.topic}
              onChange={update('topic')}
              className={`${FIELD_CLASS} appearance-none pr-11 ${values.topic ? '' : 'text-muted'}${fieldErrors.topic ? ' border-[var(--orange)]' : ''}`}
            >
              <option value="" disabled>Select a topic</option>
              {TOPICS.map((topic) => (
                <option key={topic} value={topic} className="text-ink">{topic}</option>
              ))}
            </select>
            <svg className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
          <FieldError id="topic-error" message={fieldErrors.topic} />
        </div>
        <div>
          <label htmlFor="message" className={LABEL_CLASS}>Message <span className="text-[var(--orange)]">*</span></label>
          <textarea id="message" name="message" required rows={4} aria-invalid={!!fieldErrors.message} aria-describedby={fieldErrors.message ? 'message-error' : undefined} value={values.message} onChange={update('message')} className={`${FIELD_CLASS} resize-none min-h-[88px]${fieldErrors.message ? ' border-[var(--orange)]' : ''}`} placeholder="Facility, emissions, or what you'd like to explore" />
          <FieldError id="message-error" message={fieldErrors.message} />
        </div>
        <input
          type="text"
          name="_honey"
          value={values.honey}
          onChange={update('honey')}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute opacity-0 pointer-events-none h-0 w-0"
        />
        {error ? (
          <p className="text-[13px] leading-[1.6] text-[var(--orange)] font-light" role="alert">{error}</p>
        ) : null}
        <div className="flex flex-col-reverse gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-stretch xl:flex-row xl:items-center xl:justify-between">
          <p className="text-[12px] leading-[1.6] text-muted font-light">Required fields are marked. We only use this to reply.</p>
          <button type="submit" disabled={status === 'sending'} className="btn-fill w-full sm:w-auto lg:w-full xl:w-auto justify-center whitespace-nowrap disabled:opacity-60 disabled:pointer-events-none">
            {status === 'sending' ? 'Sending…' : <>Send enquiry <span className="arr">→</span></>}
          </button>
        </div>
      </div>
    </form>
  );
}
