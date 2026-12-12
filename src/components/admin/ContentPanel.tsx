'use client';

import { useState, type FormEvent } from 'react';
import { HelpCircle, Image as ImageIcon, LayoutTemplate, Plus, Save, Trash2 } from 'lucide-react';
import type { FaqConfig, GalleryCategory, GalleryDoc, HeroSlideConfig, HeroStatConfig, SiteConfigDoc } from '@/lib/types';
import SmartImage from '../SmartImage';
import ImagePickerField from './ImagePickerField';

interface ContentPanelProps {
  siteConfig: SiteConfigDoc;
  gallery: GalleryDoc[];
  onRefresh: () => Promise<void>;
  onToast: (msg: string, type?: 'ok' | 'err') => void;
}

export default function ContentPanel({ siteConfig, gallery, onRefresh, onToast }: ContentPanelProps) {
  const [subTab, setSubTab] = useState<'hero' | 'gallery' | 'faqs'>('hero');
  const [saving, setSaving] = useState(false);

  // Hero & Story
  const [slides, setSlides] = useState<HeroSlideConfig[]>(siteConfig.heroSlides);
  const [stats, setStats] = useState<HeroStatConfig[]>(siteConfig.heroStats);
  const [welcomeTitle, setWelcomeTitle] = useState(siteConfig.welcomeTitle);
  const [welcomeIntro, setWelcomeIntro] = useState(siteConfig.welcomeIntro);
  const [welcomeBody, setWelcomeBody] = useState(siteConfig.welcomeBody);
  const [teaTitle, setTeaTitle] = useState(siteConfig.teaTitle);
  const [teaBody, setTeaBody] = useState(siteConfig.teaBody);

  // FAQs
  const [faqs, setFaqs] = useState<FaqConfig[]>(siteConfig.faqs);

  // New Gallery Photo
  const [galSrc, setGalSrc] = useState('');
  const [galCaption, setGalCaption] = useState('');
  const [galCategory, setGalCategory] = useState<GalleryCategory>('grounds');

  async function saveSiteCopy(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/admin/site-config', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          heroSlides: slides,
          heroStats: stats,
          welcomeTitle,
          welcomeIntro,
          welcomeBody,
          teaTitle,
          teaBody,
          faqs,
        }),
      });
      if (!res.ok) {
        onToast('Unable to save content.', 'err');
        return;
      }
      onToast('Homepage content updated.', 'ok');
      await onRefresh();
    } catch {
      onToast('Network error.', 'err');
    } finally {
      setSaving(false);
    }
  }

  async function addGalleryPhoto(e: FormEvent) {
    e.preventDefault();
    if (!galSrc.trim()) {
      onToast('Please upload or choose an image.', 'err');
      return;
    }
    setSaving(true);
    try {
      const res = await fetch('/api/admin/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          src: galSrc.trim(),
          caption: galCaption.trim() || 'Rocky Life Eco Resort',
          category: galCategory,
        }),
      });
      if (!res.ok) {
        onToast('Could not add photo.', 'err');
        return;
      }
      onToast('Photo added to gallery.', 'ok');
      setGalSrc('');
      setGalCaption('');
      await onRefresh();
    } catch {
      onToast('Network error.', 'err');
    } finally {
      setSaving(false);
    }
  }

  async function deleteGalleryPhoto(id: string) {
    if (!window.confirm('Remove this photo from gallery?')) return;
    const res = await fetch(`/api/admin/gallery/${id}`, { method: 'DELETE' }).catch(() => null);
    if (!res?.ok) {
      onToast('Could not remove the photo.', 'err');
      return;
    }
    onToast('Photo removed.', 'ok');
    await onRefresh();
  }

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSubTab('hero')}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
            subTab === 'hero' ? 'bg-forest text-cream' : 'border border-forest/20 bg-[#fffdf8] text-forest-deep'
          }`}
        >
          <LayoutTemplate className="h-4 w-4" />
          Hero, Stats &amp; Story
        </button>
        <button
          type="button"
          onClick={() => setSubTab('gallery')}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
            subTab === 'gallery' ? 'bg-forest text-cream' : 'border border-forest/20 bg-[#fffdf8] text-forest-deep'
          }`}
        >
          <ImageIcon className="h-4 w-4" />
          Gallery ({gallery.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('faqs')}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
            subTab === 'faqs' ? 'bg-forest text-cream' : 'border border-forest/20 bg-[#fffdf8] text-forest-deep'
          }`}
        >
          <HelpCircle className="h-4 w-4" />
          FAQs ({faqs.length})
        </button>
      </div>

      {subTab === 'hero' && (
        <form onSubmit={saveSiteCopy} className="grid gap-6">
          <div className="rounded-2xl border border-forest/15 bg-[#fffdf8] p-6">
            <h2 className="font-serif text-2xl font-semibold text-forest-deep">Hero Carousel Slides</h2>
            <div className="mt-4 grid gap-4">
              {slides.map((s, idx) => (
                <div key={s.id} className="grid gap-3 rounded-xl border border-forest/12 bg-paper p-4 sm:grid-cols-12">
                  <div className="sm:col-span-4">
                    <label className="mb-1 block text-xs font-bold uppercase text-moss">Eyebrow</label>
                    <input
                      className="field !min-h-10 !py-1.5 text-sm"
                      value={s.eyebrow}
                      onChange={(e) =>
                        setSlides((prev) => prev.map((x, i) => (i === idx ? { ...x, eyebrow: e.target.value } : x)))
                      }
                    />
                  </div>
                  <div className="sm:col-span-6">
                    <label className="mb-1 block text-xs font-bold uppercase text-moss">Headline</label>
                    <input
                      className="field !min-h-10 !py-1.5 text-sm"
                      value={s.headline}
                      onChange={(e) =>
                        setSlides((prev) => prev.map((x, i) => (i === idx ? { ...x, headline: e.target.value } : x)))
                      }
                    />
                  </div>
                  <div className="flex items-end sm:col-span-2">
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-forest-deep">
                      <input
                        type="checkbox"
                        checked={s.active}
                        onChange={(e) =>
                          setSlides((prev) => prev.map((x, i) => (i === idx ? { ...x, active: e.target.checked } : x)))
                        }
                        className="h-4 w-4 accent-forest"
                      />
                      Active
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-forest/15 bg-[#fffdf8] p-6">
            <h2 className="font-serif text-2xl font-semibold text-forest-deep">Hero Highlight Stats</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((st, idx) => (
                <div key={idx} className="grid gap-2 rounded-xl border border-forest/12 bg-paper p-3.5">
                  <label className="text-xs font-bold uppercase text-moss">Stat #{idx + 1}</label>
                  <input
                    type="number"
                    step="0.1"
                    className="field !min-h-9 !py-1 text-sm"
                    value={Number.isFinite(st.value) ? Math.round(st.value * 100) / 100 : 0}
                    onChange={(e) =>
                      setStats((prev) => prev.map((x, i) => (i === idx ? { ...x, value: Number(e.target.value) } : x)))
                    }
                  />
                  <input
                    className="field !min-h-9 !py-1 text-sm"
                    placeholder="Suffix (e.g. m)"
                    value={st.suffix ?? ''}
                    onChange={(e) =>
                      setStats((prev) => prev.map((x, i) => (i === idx ? { ...x, suffix: e.target.value } : x)))
                    }
                  />
                  <input
                    className="field !min-h-9 !py-1 text-sm"
                    value={st.label}
                    onChange={(e) =>
                      setStats((prev) => prev.map((x, i) => (i === idx ? { ...x, label: e.target.value } : x)))
                    }
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-forest/15 bg-[#fffdf8] p-6">
            <h2 className="font-serif text-2xl font-semibold text-forest-deep">Welcome &amp; Tea Heritage Copy</h2>
            <div className="mt-4 grid gap-4">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-moss">Welcome Heading</label>
                <input className="field" value={welcomeTitle} onChange={(e) => setWelcomeTitle(e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-moss">Welcome Intro</label>
                <textarea rows={2} className="field" value={welcomeIntro} onChange={(e) => setWelcomeIntro(e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-moss">Welcome Body</label>
                <textarea rows={2} className="field" value={welcomeBody} onChange={(e) => setWelcomeBody(e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-moss">Tea Heritage Heading</label>
                <input className="field" value={teaTitle} onChange={(e) => setTeaTitle(e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-moss">Tea Heritage Copy</label>
                <textarea rows={2} className="field" value={teaBody} onChange={(e) => setTeaBody(e.target.value)} />
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button type="submit" disabled={saving} className="btn btn-primary">
                <Save className="h-4 w-4" />
                {saving ? 'Saving…' : 'Save Content'}
              </button>
            </div>
          </div>
        </form>
      )}

      {subTab === 'gallery' && (
        <div className="grid gap-6">
          <form onSubmit={addGalleryPhoto} className="rounded-2xl border border-forest/15 bg-[#fffdf8] p-6">
            <h2 className="font-serif text-2xl font-semibold text-forest-deep">Add Gallery Photograph</h2>
            <div className="mt-4 grid gap-4">
              <ImagePickerField label="Select or Upload Photo" value={galSrc} onChange={(n) => setGalSrc(n.src)} />
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold uppercase text-moss">Caption</label>
                  <input
                    className="field"
                    placeholder="e.g. Morning mist over the granite pool"
                    value={galCaption}
                    onChange={(e) => setGalCaption(e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-moss">Category</label>
                  <select
                    className="field"
                    value={galCategory}
                    onChange={(e) => setGalCategory(e.target.value as GalleryCategory)}
                  >
                    <option value="stay">Rooms</option>
                    <option value="grounds">Grounds and pool</option>
                    <option value="pavilion">Pavilion</option>
                    <option value="evening">Evenings</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" disabled={saving} className="btn btn-primary">
                  <Plus className="h-4 w-4" />
                  Add to Gallery
                </button>
              </div>
            </div>
          </form>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((g) => (
              <div key={g.id} className="overflow-hidden rounded-2xl border border-forest/15 bg-[#fffdf8]">
                <div className="relative aspect-[4/3] bg-sand">
                  <SmartImage src={g.src} alt={g.alt} fill sizes="300px" className="object-cover" />
                </div>
                <div className="flex items-center justify-between gap-2 p-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-forest-deep">{g.caption}</p>
                    <span className="text-[11px] uppercase tracking-wider text-moss">{g.category}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteGalleryPhoto(g.id)}
                    aria-label={`Delete ${g.caption}`}
                    className="rounded-lg p-1.5 text-[#a33a2b] hover:bg-[#fdf1ef]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {subTab === 'faqs' && (
        <form onSubmit={saveSiteCopy} className="rounded-2xl border border-forest/15 bg-[#fffdf8] p-6">
          <div className="flex items-center justify-between border-b border-forest/10 pb-3">
            <h2 className="font-serif text-2xl font-semibold text-forest-deep">Frequently Asked Questions</h2>
            <button
              type="button"
              onClick={() =>
                setFaqs((prev) => [
                  ...prev,
                  { id: `faq-${Date.now()}`, q: 'New question', a: 'Answer here...', active: true },
                ])
              }
              className="btn btn-ghost !min-h-9 !px-3.5 text-xs"
            >
              <Plus className="h-3.5 w-3.5" /> Add FAQ
            </button>
          </div>
          <div className="mt-4 grid gap-4">
            {faqs.map((f, idx) => (
              <div key={f.id} className="grid gap-2.5 rounded-xl border border-forest/12 bg-paper p-4">
                <div className="flex items-center justify-between gap-3">
                  <input
                    className="field !min-h-10 !py-1.5 font-semibold"
                    value={f.q}
                    onChange={(e) => setFaqs((prev) => prev.map((x, i) => (i === idx ? { ...x, q: e.target.value } : x)))}
                  />
                  <button
                    type="button"
                    onClick={() => setFaqs((prev) => prev.filter((_, i) => i !== idx))}
                    aria-label="Delete FAQ"
                    className="rounded-lg p-2 text-[#a33a2b] hover:bg-[#fdf1ef]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  className="field text-sm"
                  value={f.a}
                  onChange={(e) => setFaqs((prev) => prev.map((x, i) => (i === idx ? { ...x, a: e.target.value } : x)))}
                />
              </div>
            ))}
          </div>
          <div className="mt-5 flex justify-end">
            <button type="submit" disabled={saving} className="btn btn-primary">
              <Save className="h-4 w-4" />
              {saving ? 'Saving…' : 'Save FAQs'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
