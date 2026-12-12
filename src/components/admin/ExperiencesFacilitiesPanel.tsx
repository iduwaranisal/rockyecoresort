'use client';

import { useState, type FormEvent } from 'react';
import { Compass, Plus, Save, Sparkles, Trash2 } from 'lucide-react';
import type { ExperienceDoc, ExperienceIconName, FacilityDoc, FacilityIconName } from '@/lib/types';
import ImagePickerField from './ImagePickerField';

interface Props {
  experiences: ExperienceDoc[];
  facilities: FacilityDoc[];
  onRefresh: () => Promise<void>;
  onToast: (msg: string, type?: 'ok' | 'err') => void;
}

const EXP_ICONS: ExperienceIconName[] = [
  'waves',
  'mountain',
  'flame',
  'trees',
  'coffee',
  'sprout',
  'leaf',
  'compass',
  'moon',
  'sparkles',
];

const FAC_ICONS: FacilityIconName[] = [
  'Mountain',
  'Waves',
  'UtensilsCrossed',
  'Flame',
  'Trees',
  'Coffee',
  'Leaf',
  'Sparkles',
];

export default function ExperiencesFacilitiesPanel({ experiences, facilities, onRefresh, onToast }: Props) {
  const [subTab, setSubTab] = useState<'experiences' | 'facilities'>('experiences');

  // Experiences state
  const [expSel, setExpSel] = useState<ExperienceDoc | null>(experiences[0] ?? null);
  const [expNew, setExpNew] = useState(false);
  const [expTitle, setExpTitle] = useState(expSel?.title ?? '');
  const [expKicker, setExpKicker] = useState(expSel?.kicker ?? '');
  const [expText, setExpText] = useState(expSel?.text ?? '');
  const [expIcon, setExpIcon] = useState<ExperienceIconName>(expSel?.icon ?? 'sparkles');
  const [expPhotoSrc, setExpPhotoSrc] = useState(expSel?.photo?.src ?? '');
  const [expPhotoAlt, setExpPhotoAlt] = useState(expSel?.photo?.alt ?? '');
  const [expFeatured, setExpFeatured] = useState(expSel?.featured ?? false);
  const [expActive, setExpActive] = useState(expSel?.active ?? true);

  // Facilities state
  const [facSel, setFacSel] = useState<FacilityDoc | null>(facilities[0] ?? null);
  const [facNew, setFacNew] = useState(false);
  const [facLabel, setFacLabel] = useState(facSel?.label ?? '');
  const [facKicker, setFacKicker] = useState(facSel?.kicker ?? '');
  const [facTitle, setFacTitle] = useState(facSel?.title ?? '');
  const [facText, setFacText] = useState(facSel?.text ?? '');
  const [facHighlights, setFacHighlights] = useState((facSel?.highlights ?? []).join('\n'));
  const [facIcon, setFacIcon] = useState<FacilityIconName>(facSel?.icon ?? 'Mountain');
  const [facPhotoSrc, setFacPhotoSrc] = useState(facSel?.photo?.src ?? '');
  const [facPhotoAlt, setFacPhotoAlt] = useState(facSel?.photo?.alt ?? '');
  const [facHref, setFacHref] = useState(facSel?.href ?? '/experiences');
  const [facMapNo, setFacMapNo] = useState(facSel?.mapNo ? String(facSel.mapNo) : '');
  const [facActive, setFacActive] = useState(facSel?.active ?? true);

  const [saving, setSaving] = useState(false);

  function pickExp(e: ExperienceDoc) {
    setExpNew(false);
    setExpSel(e);
    setExpTitle(e.title);
    setExpKicker(e.kicker);
    setExpText(e.text);
    setExpIcon(e.icon);
    setExpPhotoSrc(e.photo?.src ?? '');
    setExpPhotoAlt(e.photo?.alt ?? '');
    setExpFeatured(e.featured);
    setExpActive(e.active);
  }

  function newExp() {
    setExpNew(true);
    setExpSel(null);
    setExpTitle('');
    setExpKicker('Nature');
    setExpText('');
    setExpIcon('sparkles');
    setExpPhotoSrc('');
    setExpPhotoAlt('');
    setExpFeatured(false);
    setExpActive(true);
  }

  function pickFac(f: FacilityDoc) {
    setFacNew(false);
    setFacSel(f);
    setFacLabel(f.label);
    setFacKicker(f.kicker);
    setFacTitle(f.title);
    setFacText(f.text);
    setFacHighlights(f.highlights.join('\n'));
    setFacIcon(f.icon);
    setFacPhotoSrc(f.photo?.src ?? '');
    setFacPhotoAlt(f.photo?.alt ?? '');
    setFacHref(f.href);
    setFacMapNo(f.mapNo ? String(f.mapNo) : '');
    setFacActive(f.active);
  }

  function newFac() {
    setFacNew(true);
    setFacSel(null);
    setFacLabel('');
    setFacKicker('Estate');
    setFacTitle('');
    setFacText('');
    setFacHighlights('');
    setFacIcon('Sparkles');
    setFacPhotoSrc('');
    setFacPhotoAlt('');
    setFacHref('/experiences');
    setFacMapNo('');
    setFacActive(true);
  }

  async function saveExp(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    const payload = {
      title: expTitle,
      kicker: expKicker,
      text: expText,
      icon: expIcon,
      photo: expPhotoSrc.trim()
        ? { src: expPhotoSrc.trim(), alt: expPhotoAlt.trim() || expTitle, w: 1280, h: 960 }
        : null,
      featured: expFeatured,
      active: expActive,
    };
    try {
      const res = expNew
        ? await fetch('/api/admin/experiences', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          })
        : await fetch(`/api/admin/experiences/${expSel?.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
      const data = await res.json();
      if (!res.ok) {
        onToast(data.error || 'Could not save experience.', 'err');
        return;
      }
      onToast('Experience saved.', 'ok');
      setExpNew(false);
      setExpSel(data.experience);
      await onRefresh();
    } catch {
      onToast('Network error.', 'err');
    } finally {
      setSaving(false);
    }
  }

  async function deleteExp() {
    if (!expSel || !window.confirm(`Delete "${expSel.title}"?`)) return;
    const res = await fetch(`/api/admin/experiences/${expSel.id}`, { method: 'DELETE' }).catch(() => null);
    if (!res?.ok) {
      onToast('Could not delete the experience.', 'err');
      return;
    }
    onToast('Experience deleted.', 'ok');
    setExpSel(null);
    await onRefresh();
  }

  async function saveFac(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    const payload = {
      label: facLabel,
      kicker: facKicker,
      title: facTitle,
      text: facText,
      highlights: facHighlights
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      icon: facIcon,
      photo: facPhotoSrc.trim()
        ? { src: facPhotoSrc.trim(), alt: facPhotoAlt.trim() || facTitle, w: 1280, h: 960 }
        : null,
      href: facHref,
      mapNo: facMapNo ? Number(facMapNo) : undefined,
      active: facActive,
    };
    try {
      const res = facNew
        ? await fetch('/api/admin/facilities', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          })
        : await fetch(`/api/admin/facilities/${facSel?.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
      const data = await res.json();
      if (!res.ok) {
        onToast(data.error || 'Could not save facility.', 'err');
        return;
      }
      onToast('Facility saved.', 'ok');
      setFacNew(false);
      setFacSel(data.facility);
      await onRefresh();
    } catch {
      onToast('Network error.', 'err');
    } finally {
      setSaving(false);
    }
  }

  async function deleteFac() {
    if (!facSel || !window.confirm(`Delete "${facSel.label}"?`)) return;
    const res = await fetch(`/api/admin/facilities/${facSel.id}`, { method: 'DELETE' }).catch(() => null);
    if (!res?.ok) {
      onToast('Could not delete the facility.', 'err');
      return;
    }
    onToast('Facility deleted.', 'ok');
    setFacSel(null);
    await onRefresh();
  }

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSubTab('experiences')}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
            subTab === 'experiences' ? 'bg-forest text-cream' : 'border border-forest/20 bg-[#fffdf8] text-forest-deep'
          }`}
        >
          <Compass className="h-4 w-4" />
          Experiences ({experiences.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('facilities')}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
            subTab === 'facilities' ? 'bg-forest text-cream' : 'border border-forest/20 bg-[#fffdf8] text-forest-deep'
          }`}
        >
          <Sparkles className="h-4 w-4" />
          Facilities Showcase ({facilities.length})
        </button>
      </div>

      {subTab === 'experiences' ? (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-forest/15 bg-[#fffdf8] p-5 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-forest/10 pb-3">
              <h2 className="font-serif text-2xl font-semibold text-forest-deep">Resort Experiences</h2>
              <button type="button" onClick={newExp} className="btn btn-primary !min-h-9 !px-3.5 text-xs">
                <Plus className="h-3.5 w-3.5" /> Add
              </button>
            </div>
            <ul className="mt-3 grid gap-2">
              {experiences.map((e) => (
                <li key={e.id}>
                  <button
                    type="button"
                    onClick={() => pickExp(e)}
                    className={`flex w-full items-center justify-between rounded-xl border p-3 text-left ${
                      !expNew && expSel?.id === e.id ? 'border-forest bg-mist' : 'border-forest/10 bg-paper'
                    }`}
                  >
                    <div>
                      <span className="block font-semibold text-forest-deep">{e.title}</span>
                      <span className="text-xs text-ink/60">
                        {e.kicker} {e.featured ? '· Featured' : ''}
                      </span>
                    </div>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                        e.active ? 'bg-forest/15 text-forest' : 'bg-stone/15 text-stone'
                      }`}
                    >
                      {e.active ? 'Active' : 'Hidden'}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={saveExp} className="rounded-2xl border border-forest/15 bg-[#fffdf8] p-6 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-forest/10 pb-3">
              <h3 className="font-serif text-2xl font-semibold text-forest-deep">
                {expNew ? 'New Experience' : `Edit: ${expSel?.title ?? ''}`}
              </h3>
              {!expNew && expSel && (
                <button type="button" onClick={deleteExp} className="text-xs font-semibold text-[#a33a2b] hover:underline">
                  <Trash2 className="mr-1 inline h-3.5 w-3.5" /> Delete
                </button>
              )}
            </div>
            <div className="mt-4 grid gap-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Title *</label>
                  <input className="field" value={expTitle} onChange={(e) => setExpTitle(e.target.value)} required />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Kicker</label>
                  <input className="field" value={expKicker} onChange={(e) => setExpKicker(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Icon</label>
                <select
                  className="field"
                  value={expIcon}
                  onChange={(e) => setExpIcon(e.target.value as ExperienceIconName)}
                >
                  {EXP_ICONS.map((ic) => (
                    <option key={ic} value={ic}>
                      {ic}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Description</label>
                <textarea rows={3} className="field" value={expText} onChange={(e) => setExpText(e.target.value)} />
              </div>
              <ImagePickerField
                label="Optional Feature Photo"
                value={expPhotoSrc}
                alt={expPhotoAlt}
                onChange={(n) => {
                  setExpPhotoSrc(n.src);
                  setExpPhotoAlt(n.alt);
                }}
              />
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-forest/10 pt-4">
                <div className="flex flex-wrap gap-5 text-sm font-semibold text-forest-deep">
                  <label className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={expFeatured}
                      onChange={(e) => setExpFeatured(e.target.checked)}
                      className="h-4 w-4 accent-forest"
                    />
                    Featured on Home
                  </label>
                  <label className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={expActive}
                      onChange={(e) => setExpActive(e.target.checked)}
                      className="h-4 w-4 accent-forest"
                    />
                    Visible
                  </label>
                </div>
                <button type="submit" disabled={saving} className="btn btn-primary">
                  <Save className="h-4 w-4" />
                  {saving ? 'Saving…' : 'Save Experience'}
                </button>
              </div>
            </div>
          </form>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-forest/15 bg-[#fffdf8] p-5 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-forest/10 pb-3">
              <h2 className="font-serif text-2xl font-semibold text-forest-deep">Facilities Showcase</h2>
              <button type="button" onClick={newFac} className="btn btn-primary !min-h-9 !px-3.5 text-xs">
                <Plus className="h-3.5 w-3.5" /> Add
              </button>
            </div>
            <ul className="mt-3 grid gap-2">
              {facilities.map((f) => (
                <li key={f.id}>
                  <button
                    type="button"
                    onClick={() => pickFac(f)}
                    className={`flex w-full items-center justify-between rounded-xl border p-3 text-left ${
                      !facNew && facSel?.id === f.id ? 'border-forest bg-mist' : 'border-forest/10 bg-paper'
                    }`}
                  >
                    <div>
                      <span className="block font-semibold text-forest-deep">{f.label}</span>
                      <span className="text-xs text-ink/60">{f.kicker}</span>
                    </div>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                        f.active ? 'bg-forest/15 text-forest' : 'bg-stone/15 text-stone'
                      }`}
                    >
                      {f.active ? 'Active' : 'Hidden'}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={saveFac} className="rounded-2xl border border-forest/15 bg-[#fffdf8] p-6 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-forest/10 pb-3">
              <h3 className="font-serif text-2xl font-semibold text-forest-deep">
                {facNew ? 'New Facility' : `Edit: ${facSel?.label ?? ''}`}
              </h3>
              {!facNew && facSel && (
                <button type="button" onClick={deleteFac} className="text-xs font-semibold text-[#a33a2b] hover:underline">
                  <Trash2 className="mr-1 inline h-3.5 w-3.5" /> Delete
                </button>
              )}
            </div>
            <div className="mt-4 grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Tab Label *</label>
                  <input className="field" value={facLabel} onChange={(e) => setFacLabel(e.target.value)} required />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Headline *</label>
                  <input className="field" value={facTitle} onChange={(e) => setFacTitle(e.target.value)} required />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Kicker</label>
                  <input className="field" value={facKicker} onChange={(e) => setFacKicker(e.target.value)} />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Icon</label>
                  <select
                    className="field"
                    value={facIcon}
                    onChange={(e) => setFacIcon(e.target.value as FacilityIconName)}
                  >
                    {FAC_ICONS.map((ic) => (
                      <option key={ic} value={ic}>
                        {ic}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Plan No.</label>
                  <input className="field" type="number" value={facMapNo} onChange={(e) => setFacMapNo(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Description</label>
                <textarea rows={3} className="field" value={facText} onChange={(e) => setFacText(e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">
                  Highlights (one per line)
                </label>
                <textarea rows={3} className="field" value={facHighlights} onChange={(e) => setFacHighlights(e.target.value)} />
              </div>
              <ImagePickerField
                label="Facility Photo"
                value={facPhotoSrc}
                alt={facPhotoAlt}
                onChange={(n) => {
                  setFacPhotoSrc(n.src);
                  setFacPhotoAlt(n.alt);
                }}
              />
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-forest/10 pt-4">
                <label className="inline-flex items-center gap-2 text-sm font-semibold text-forest-deep">
                  <input
                    type="checkbox"
                    checked={facActive}
                    onChange={(e) => setFacActive(e.target.checked)}
                    className="h-4 w-4 accent-forest"
                  />
                  Visible in showcase
                </label>
                <button type="submit" disabled={saving} className="btn btn-primary">
                  <Save className="h-4 w-4" />
                  {saving ? 'Saving…' : 'Save Facility'}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
