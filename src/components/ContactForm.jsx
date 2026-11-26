'use client';

import { useState } from 'react';
import Icon from './Icon';
import { whatsappUrl } from '@/lib/whatsapp';
import { supportedDevices } from '@/data/devices';

const topics = [
  { id: 'plans', label: 'Plans and pricing' },
  { id: 'channels', label: 'Channel availability' },
  { id: 'setup', label: 'Installation help' },
  { id: 'account', label: 'My existing subscription' },
  { id: 'other', label: 'Something else' },
];

/**
 * Contact form with client-side validation. There is no backend: on submit it
 * composes a WhatsApp message and opens it, so the user sends it themselves.
 */
export default function ContactForm() {
  const [values, setValues] = useState({ name: '', topic: 'plans', device: '', message: '' });
  const [errors, setErrors] = useState({});
  const [opened, setOpened] = useState(false);

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (values.name.trim().length < 2) e.name = 'Please enter your name.';
    if (values.message.trim().length < 10) e.message = 'Please write at least 10 characters so we can help.';
    if (values.message.length > 1000) e.message = 'Please keep your message under 1000 characters.';
    return e;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(`contact-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    const topic = topics.find((t) => t.id === values.topic)?.label;
    const lines = [
      'Hello ProtoIPTV,',
      '',
      `Name: ${values.name.trim()}`,
      `Topic: ${topic}`,
      values.device && `Device: ${values.device}`,
      '',
      values.message.trim(),
    ].filter((l) => l !== false && l !== undefined);
    window.open(whatsappUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
    setOpened(true);
  };

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="form-row">
        <div className="field">
          <label htmlFor="contact-name">
            Your name <span className="req" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={set('name')}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'contact-name-err' : undefined}
            required
          />
          {errors.name && <span id="contact-name-err" className="field__error">{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="contact-topic">Topic</label>
          <select id="contact-topic" name="topic" value={values.topic} onChange={set('topic')}>
            {topics.map((t) => (
              <option key={t.id} value={t.id}>{t.label}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="contact-device">Device (optional)</label>
        <select id="contact-device" name="device" value={values.device} onChange={set('device')}>
          <option value="">Select your device</option>
          {supportedDevices().map((d) => (
            <option key={d.slug} value={d.name}>{d.name}</option>
          ))}
          <option value="Other device">Other device</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="contact-message">
          Message <span className="req" aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={values.message}
          onChange={set('message')}
          maxLength={1000}
          aria-invalid={!!errors.message}
          aria-describedby={`contact-message-hint${errors.message ? ' contact-message-err' : ''}`}
          required
        />
        <span id="contact-message-hint" className="field__hint">{values.message.length}/1000</span>
        {errors.message && <span id="contact-message-err" className="field__error">{errors.message}</span>}
      </div>
      <button type="submit" className="btn btn--wa btn--lg">
        <Icon name="whatsapp" /> Continue in WhatsApp
      </button>
      <p className="form__note" aria-live="polite">
        {opened
          ? 'WhatsApp should now be open with your message ready. Press send in WhatsApp to deliver it.'
          : 'This form does not store your details. It prepares a WhatsApp message that you review and send yourself.'}
      </p>
    </form>
  );
}
