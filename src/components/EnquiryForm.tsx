'use client';

import { useMemo, useState, type FormEvent } from 'react';
import { Mail } from 'lucide-react';
import { mailtoLink, site, whatsappLink } from '@/config/site';
import { rooms } from '@/data/rooms';
import WhatsAppIcon from './WhatsAppIcon';

interface FormState {
  name: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  stay: string;
  message: string;
}

const today = () => new Date().toISOString().slice(0, 10);

function formatDate(iso: string) {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function EnquiryForm({ initialStay = '' }: { initialStay?: string }) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    stay: rooms.some((r) => r.id === initialStay) ? initialStay : '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const set = (key: keyof FormState) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const text = useMemo(() => {
    const stay = rooms.find((r) => r.id === form.stay)?.name ?? 'Not decided yet';
    const lines = [
      `Hello ${site.name},`,
      '',
      'I would like to enquire about a stay.',
      '',
      `Name: ${form.name || '-'}`,
      `Stay: ${stay}`,
      `Check-in: ${formatDate(form.checkIn) || 'Flexible'}`,
      `Check-out: ${formatDate(form.checkOut) || 'Flexible'}`,
      `Guests: ${form.guests || '-'}`,
    ];
    if (form.phone) lines.push(`Phone: ${form.phone}`);
    if (form.email) lines.push(`Email: ${form.email}`);
    if (form.message.trim()) lines.push('', form.message.trim());
    return lines.join('\n');
  }, [form]);

  function validate(): boolean {
    const next: typeof errors = {};
    if (!form.name.trim()) next.name = 'Please tell us your name.';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'That email address does not look right.';
    if (form.checkIn && form.checkOut && form.checkOut <= form.checkIn) next.checkOut = 'Check-out must be after check-in.';
    const g = Number(form.guests);
    if (!Number.isFinite(g) || g < 1 || g > 30) next.guests = 'Enter a number of guests between 1 and 30.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function sendWhatsApp(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer');
  }

  function sendEmail() {
    if (!validate()) return;
    window.location.href = mailtoLink(`Stay enquiry from ${form.name}`, text);
  }

  const err = (k: keyof FormState) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-sm text-[#a33a2b]" role="alert">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof FormState) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-error` : undefined });

  return (
    <form onSubmit={sendWhatsApp} noValidate className="grid gap-5" aria-label="Stay enquiry">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-semibold text-forest-deep">
            Your name <span className="text-[#a33a2b]" aria-hidden="true">*</span>
          </label>
          <input id="name" name="name" autoComplete="name" required className="field" value={form.name} onChange={set('name')} {...aria('name')} />
          {err('name')}
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-forest-deep">
            Phone or WhatsApp
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className="field" value={form.phone} onChange={set('phone')} />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-semibold text-forest-deep">
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="email" className="field" value={form.email} onChange={set('email')} {...aria('email')} />
        {err('email')}
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="checkIn" className="mb-2 block text-sm font-semibold text-forest-deep">
            Check-in
          </label>
          <input id="checkIn" name="checkIn" type="date" min={today()} className="field" value={form.checkIn} onChange={set('checkIn')} />
        </div>
        <div>
          <label htmlFor="checkOut" className="mb-2 block text-sm font-semibold text-forest-deep">
            Check-out
          </label>
          <input
            id="checkOut"
            name="checkOut"
            type="date"
            min={form.checkIn || today()}
            className="field"
            value={form.checkOut}
            onChange={set('checkOut')}
            {...aria('checkOut')}
          />
          {err('checkOut')}
        </div>
        <div>
          <label htmlFor="guests" className="mb-2 block text-sm font-semibold text-forest-deep">
            Guests
          </label>
          <input id="guests" name="guests" type="number" inputMode="numeric" min={1} max={30} className="field" value={form.guests} onChange={set('guests')} {...aria('guests')} />
          {err('guests')}
        </div>
      </div>

      <div>
        <label htmlFor="stay" className="mb-2 block text-sm font-semibold text-forest-deep">
          Preferred stay
        </label>
        <select id="stay" name="stay" className="field" value={form.stay} onChange={set('stay')}>
          <option value="">Not decided yet</option>
          {rooms.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-semibold text-forest-deep">
          Anything we should know?
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className="field resize-y"
          placeholder="Occasion, dietary needs, arrival time, questions about the area"
          value={form.message}
          onChange={set('message')}
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="btn btn-whatsapp flex-1">
          <WhatsAppIcon className="h-4 w-4" />
          Send on WhatsApp
        </button>
        <button type="button" onClick={sendEmail} className="btn btn-ghost flex-1">
          <Mail className="h-4 w-4" aria-hidden="true" />
          Send by email
        </button>
      </div>
      <p className="text-xs leading-relaxed text-ink/60">
        This opens WhatsApp or your email app with your details filled in. Nothing is stored on this website.
      </p>
    </form>
  );
}
