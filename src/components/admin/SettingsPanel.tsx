'use client';

import { useState, type FormEvent } from 'react';
import { Save, Settings } from 'lucide-react';
import type { SiteConfigDoc } from '@/lib/types';

interface SettingsPanelProps {
  siteConfig: SiteConfigDoc;
  onRefresh: () => Promise<void>;
  onToast: (msg: string, type?: 'ok' | 'err') => void;
}

export default function SettingsPanel({ siteConfig, onRefresh, onToast }: SettingsPanelProps) {
  const [name, setName] = useState(siteConfig.name);
  const [shortName, setShortName] = useState(siteConfig.shortName);
  const [descriptor, setDescriptor] = useState(siteConfig.descriptor);
  const [tagline, setTagline] = useState(siteConfig.tagline);
  const [phone, setPhone] = useState(siteConfig.phone);
  const [email, setEmail] = useState(siteConfig.email);
  const [facebookUrl, setFacebookUrl] = useState(siteConfig.facebookUrl);
  const [bookingUrl, setBookingUrl] = useState(siteConfig.bookingUrl);
  const [street, setStreet] = useState(siteConfig.address.street);
  const [locality, setLocality] = useState(siteConfig.address.locality);
  const [region, setRegion] = useState(siteConfig.address.region);
  const [country, setCountry] = useState(siteConfig.address.country);
  const [checkInTime, setCheckInTime] = useState(siteConfig.checkInTime);
  const [checkOutTime, setCheckOutTime] = useState(siteConfig.checkOutTime);
  const [defaultCurrency, setDefaultCurrency] = useState<'USD' | 'LKR'>(siteConfig.defaultCurrency);
  const [bookingNotice, setBookingNotice] = useState(siteConfig.bookingNotice);
  const [saving, setSaving] = useState(false);

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/admin/site-config', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          shortName,
          descriptor,
          tagline,
          phone,
          phoneDigits: phone.replace(/\D/g, ''),
          email,
          facebookUrl,
          bookingUrl,
          address: { street, locality, region, country },
          checkInTime,
          checkOutTime,
          defaultCurrency,
          bookingNotice,
        }),
      });
      if (!res.ok) {
        onToast('Unable to update settings.', 'err');
        return;
      }
      onToast('Resort settings saved.', 'ok');
      await onRefresh();
    } catch {
      onToast('Network error.', 'err');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSave} className="grid gap-6">
      <div className="rounded-2xl border border-forest/15 bg-[#fffdf8] p-6">
        <div className="flex items-center gap-2 border-b border-forest/10 pb-3">
          <Settings className="h-5 w-5 text-forest" />
          <h2 className="font-serif text-2xl font-semibold text-forest-deep">Brand &amp; Contact Details</h2>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-moss">Resort Name</label>
            <input className="field" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-moss">Short Brand Name</label>
            <input className="field" value={shortName} onChange={(e) => setShortName(e.target.value)} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-moss">Descriptor</label>
            <input className="field" value={descriptor} onChange={(e) => setDescriptor(e.target.value)} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-moss">Tagline</label>
            <input className="field" value={tagline} onChange={(e) => setTagline(e.target.value)} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-moss">Phone &amp; WhatsApp</label>
            <input className="field" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-moss">Contact Email</label>
            <input className="field" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-moss">Facebook URL</label>
            <input className="field" value={facebookUrl} onChange={(e) => setFacebookUrl(e.target.value)} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-moss">Booking.com URL</label>
            <input className="field" value={bookingUrl} onChange={(e) => setBookingUrl(e.target.value)} />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-forest/15 bg-[#fffdf8] p-6">
        <h2 className="font-serif text-2xl font-semibold text-forest-deep">Address &amp; Booking Rules</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-moss">Street</label>
            <input className="field" value={street} onChange={(e) => setStreet(e.target.value)} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-moss">Locality</label>
            <input className="field" value={locality} onChange={(e) => setLocality(e.target.value)} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-moss">Region</label>
            <input className="field" value={region} onChange={(e) => setRegion(e.target.value)} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-moss">Country</label>
            <input className="field" value={country} onChange={(e) => setCountry(e.target.value)} />
          </div>
          <div className="grid grid-cols-3 gap-3 sm:col-span-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-moss">Check-in Time</label>
              <input className="field" value={checkInTime} onChange={(e) => setCheckInTime(e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-moss">Check-out Time</label>
              <input className="field" value={checkOutTime} onChange={(e) => setCheckOutTime(e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-moss">Default Currency</label>
              <select
                className="field"
                value={defaultCurrency}
                onChange={(e) => setDefaultCurrency(e.target.value === 'LKR' ? 'LKR' : 'USD')}
              >
                <option value="USD">USD</option>
                <option value="LKR">LKR</option>
              </select>
            </div>
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-bold uppercase text-moss">Customer Booking Policy Notice</label>
            <textarea rows={2} className="field" value={bookingNotice} onChange={(e) => setBookingNotice(e.target.value)} />
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <button type="submit" disabled={saving} className="btn btn-primary">
            <Save className="h-4 w-4" />
            {saving ? 'Saving…' : 'Save Settings'}
          </button>
        </div>
      </div>
    </form>
  );
}
