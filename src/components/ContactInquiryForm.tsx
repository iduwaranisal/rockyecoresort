'use client';

import { useState, type FormEvent } from 'react';
import { Mail } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

interface ContactInquiryFormProps {
  resortName: string;
  phoneDigits: string;
  email: string;
}

export default function ContactInquiryForm({ resortName, phoneDigits, email }: ContactInquiryFormProps) {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topic, setTopic] = useState('General Question');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  function buildBody() {
    return [
      `Hello ${resortName},`,
      '',
      `Topic: ${topic}`,
      `Name: ${name || '-'}`,
      senderEmail ? `Email: ${senderEmail}` : '',
      '',
      message.trim(),
    ]
      .filter(Boolean)
      .join('\n');
  }

  function handleEmail(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and message.');
      return;
    }
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(`${topic} from ${name.trim()}`)}&body=${encodeURIComponent(buildBody())}`;
  }

  function handleWhatsApp() {
    setError('');
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and message.');
      return;
    }
    window.open(
      `https://wa.me/${phoneDigits}?text=${encodeURIComponent(buildBody())}`,
      '_blank',
      'noopener,noreferrer'
    );
  }

  return (
    <form onSubmit={handleEmail} noValidate className="grid gap-4">
      {error && (
        <div role="alert" className="rounded-xl border border-[#a33a2b]/30 bg-[#fdf1ef] px-4 py-3 text-sm font-medium text-[#8d2c1e]">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="mb-1.5 block text-sm font-semibold text-forest-deep">
            Your name <span className="text-[#a33a2b]">*</span>
          </label>
          <input
            id="c-name"
            className="field"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="c-email" className="mb-1.5 block text-sm font-semibold text-forest-deep">
            Email
          </label>
          <input
            id="c-email"
            type="email"
            className="field"
            placeholder="you@example.com"
            value={senderEmail}
            onChange={(e) => setSenderEmail(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label htmlFor="c-topic" className="mb-1.5 block text-sm font-semibold text-forest-deep">
          Topic
        </label>
        <select id="c-topic" className="field" value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option value="General Question">General Question</option>
          <option value="Directions & Transfers">Directions &amp; Transfers</option>
          <option value="Experiences & Dining">Experiences &amp; Dining</option>
          <option value="Group Retreat Inquiry">Group Retreat Inquiry</option>
        </select>
      </div>

      <div>
        <label htmlFor="c-msg" className="mb-1.5 block text-sm font-semibold text-forest-deep">
          Message <span className="text-[#a33a2b]">*</span>
        </label>
        <textarea
          id="c-msg"
          rows={4}
          className="field resize-y"
          placeholder="How can our team help?"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row">
        <button type="submit" className="btn btn-primary flex-1">
          <Mail className="h-4 w-4" aria-hidden="true" />
          Send via Email
        </button>
        <button type="button" onClick={handleWhatsApp} className="btn btn-whatsapp flex-1">
          <WhatsAppIcon className="h-4 w-4" />
          Send via WhatsApp
        </button>
      </div>
    </form>
  );
}
