'use client';

import { useState, type FormEvent } from 'react';
import { BedDouble, CalendarPlus, Plus, Save, Trash2 } from 'lucide-react';
import type { PhotoAsset, RoomDoc } from '@/lib/types';
import { formatMoney } from '@/lib/money';
import SmartImage from '../SmartImage';
import ImagePickerField from './ImagePickerField';

interface RoomsPanelProps {
  rooms: RoomDoc[];
  onRefresh: () => Promise<void>;
  onToast: (msg: string, type?: 'ok' | 'err') => void;
  onManualBook?: () => void;
}

export default function RoomsPanel({ rooms, onRefresh, onToast, onManualBook }: RoomsPanelProps) {
  const [editing, setEditing] = useState<RoomDoc | null>(rooms[0] ?? null);
  const [creatingNew, setCreatingNew] = useState(false);
  const [saving, setSaving] = useState(false);

  const [name, setName] = useState(editing?.name ?? '');
  const [summary, setSummary] = useState(editing?.summary ?? '');
  const [description, setDescription] = useState(editing?.description ?? '');
  const [featuresText, setFeaturesText] = useState((editing?.features ?? []).join('\n'));
  const [pricePerNight, setPricePerNight] = useState(String(editing?.pricePerNight ?? 0));
  const [weekdayRate, setWeekdayRate] = useState(String(editing?.weekdayRate ?? 0));
  const [weekendRate, setWeekendRate] = useState(String(editing?.weekendRate ?? 0));
  const [extraGuestRate, setExtraGuestRate] = useState(String(editing?.extraGuestRate ?? 0));
  const [baseGuests, setBaseGuests] = useState(String(editing?.baseGuests ?? 2));
  const [currency, setCurrency] = useState<'USD' | 'LKR'>(editing?.currency ?? 'USD');
  const [maxGuests, setMaxGuests] = useState(String(editing?.maxGuests ?? 2));
  const [mapNo, setMapNo] = useState(String(editing?.mapNo ?? 1));
  const [order, setOrder] = useState(String(editing?.order ?? 1));
  const [active, setActive] = useState(editing?.active ?? true);
  const [temporarilyUnavailable, setTemporarilyUnavailable] = useState(Boolean(editing?.temporarilyUnavailable));

  // Room specs
  const [bedrooms, setBedrooms] = useState(String(editing?.specs?.bedrooms ?? 1));
  const [beds, setBeds] = useState(editing?.specs?.beds ?? '1 Double Bed');
  const [bathroom, setBathroom] = useState(editing?.specs?.bathroom ?? 'Private en-suite bathroom');
  const [hasAC, setHasAC] = useState(editing?.specs?.hasAC ?? false);
  const [hasHotWater, setHasHotWater] = useState(editing?.specs?.hasHotWater ?? true);
  const [hasWifi, setHasWifi] = useState(editing?.specs?.hasWifi ?? true);
  const [hasBalcony, setHasBalcony] = useState(editing?.specs?.hasBalcony ?? false);
  const [breakfastIncluded, setBreakfastIncluded] = useState(editing?.specs?.breakfastIncluded ?? false);

  // Cover & Gallery photos
  const [photoSrc, setPhotoSrc] = useState(editing?.photo.src ?? '/images/hero/villa-pool-day.jpg');
  const [photoAlt, setPhotoAlt] = useState(editing?.photo.alt ?? '');
  const [roomGallery, setRoomGallery] = useState<PhotoAsset[]>(editing?.gallery ?? []);

  function selectRoom(r: RoomDoc) {
    setCreatingNew(false);
    setEditing(r);
    setName(r.name);
    setSummary(r.summary);
    setDescription(r.description);
    setFeaturesText(r.features.join('\n'));
    setPricePerNight(String(r.pricePerNight ?? 0));
    setWeekdayRate(String(r.weekdayRate ?? 0));
    setWeekendRate(String(r.weekendRate ?? 0));
    setExtraGuestRate(String(r.extraGuestRate ?? 0));
    setBaseGuests(String(r.baseGuests ?? 2));
    setCurrency(r.currency);
    setMaxGuests(String(r.maxGuests));
    setMapNo(String(r.mapNo));
    setOrder(String(r.order));
    setActive(r.active);
    setTemporarilyUnavailable(Boolean(r.temporarilyUnavailable));
    setBedrooms(String(r.specs?.bedrooms ?? 1));
    setBeds(r.specs?.beds ?? '1 Double Bed');
    setBathroom(r.specs?.bathroom ?? 'Private en-suite bathroom');
    setHasAC(r.specs?.hasAC ?? false);
    setHasHotWater(r.specs?.hasHotWater ?? true);
    setHasWifi(r.specs?.hasWifi ?? true);
    setHasBalcony(r.specs?.hasBalcony ?? false);
    setBreakfastIncluded(r.specs?.breakfastIncluded ?? false);
    setPhotoSrc(r.photo.src);
    setPhotoAlt(r.photo.alt);
    setRoomGallery(r.gallery ?? [r.photo]);
  }

  function startNewRoom() {
    setCreatingNew(true);
    setEditing(null);
    setName('');
    setSummary('');
    setDescription('');
    setFeaturesText('Timber finish\nPrivate verandah');
    setPricePerNight('0');
    setWeekdayRate('0');
    setWeekendRate('0');
    setExtraGuestRate('0');
    setBaseGuests('2');
    setCurrency('USD');
    setMaxGuests('2');
    setMapNo('14');
    setOrder(String(rooms.length + 1));
    setActive(true);
    setTemporarilyUnavailable(false);
    setBedrooms('1');
    setBeds('1 Double Bed');
    setBathroom('Private en-suite bathroom');
    setHasAC(false);
    setHasHotWater(true);
    setHasWifi(true);
    setHasBalcony(true);
    setBreakfastIncluded(false);
    setPhotoSrc('/images/hero/villa-pool-day.jpg');
    setPhotoAlt('');
    setRoomGallery([
      { src: '/images/hero/villa-pool-day.jpg', w: 1280, h: 960, alt: 'Exterior View', label: 'Exterior View' },
    ]);
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      onToast('Stay name is required.', 'err');
      return;
    }
    setSaving(true);
    const cover = {
      src: photoSrc.trim(),
      alt: photoAlt.trim() || name.trim(),
      w: 1280,
      h: 960,
      label: 'Exterior View',
    };
    const payload = {
      name: name.trim(),
      summary: summary.trim(),
      description: description.trim(),
      features: featuresText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      pricePerNight: Math.max(0, Number(pricePerNight) || 0),
      weekdayRate: Math.max(0, Number(weekdayRate) || 0),
      weekendRate: Math.max(0, Number(weekendRate) || 0),
      extraGuestRate: Math.max(0, Number(extraGuestRate) || 0),
      baseGuests: Math.max(1, Number(baseGuests) || 2),
      currency,
      maxGuests: Math.max(1, Number(maxGuests) || 2),
      mapNo: Number(mapNo) || 1,
      order: Number(order) || 1,
      active,
      temporarilyUnavailable,
      specs: {
        bedrooms: Math.max(1, Number(bedrooms) || 1),
        beds: beds.trim() || '1 Double Bed',
        bathroom: bathroom.trim() || 'Private en-suite bathroom',
        hasAC,
        hasHotWater,
        hasWifi,
        hasBalcony,
        breakfastIncluded,
      },
      photo: cover,
      gallery: roomGallery.length > 0 ? roomGallery : [cover],
    };

    try {
      const res = creatingNew
        ? await fetch('/api/admin/rooms', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          })
        : await fetch(`/api/admin/rooms/${editing?.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
      const data = await res.json();
      if (!res.ok) {
        onToast(data.error || 'Unable to save stay.', 'err');
        return;
      }
      onToast(creatingNew ? `Added "${data.room.name}".` : `Saved "${data.room.name}".`, 'ok');
      setCreatingNew(false);
      setEditing(data.room);
      await onRefresh();
    } catch {
      onToast('Network error while saving stay.', 'err');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!editing) return;
    if (!window.confirm(`Delete "${editing.name}"?`)) return;
    try {
      const res = await fetch(`/api/admin/rooms/${editing.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) {
        onToast(data.error || 'Could not delete stay.', 'err');
        return;
      }
      onToast(`Deleted "${editing.name}".`, 'ok');
      setEditing(null);
      await onRefresh();
    } catch {
      onToast('Network error while deleting stay.', 'err');
    }
  }

  async function togglePropertyUnavailable(r: RoomDoc) {
    const nextVal = !r.temporarilyUnavailable;
    try {
      const res = await fetch(`/api/admin/rooms/${r.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ temporarilyUnavailable: nextVal }),
      });
      if (!res.ok) {
        onToast('Unable to update property availability.', 'err');
        return;
      }
      if (editing?.id === r.id) setTemporarilyUnavailable(nextVal);
      onToast(
        nextVal ? `${r.name} marked temporarily unavailable.` : `${r.name} is now available for booking.`,
        'ok'
      );
      await onRefresh();
    } catch {
      onToast('Network error.', 'err');
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Room list */}
      <div className="h-fit rounded-2xl border border-forest/15 bg-[#fffdf8] p-5 lg:col-span-4">
        <div className="flex items-center justify-between border-b border-forest/10 pb-3">
          <h2 className="font-serif text-2xl font-semibold text-forest-deep">Properties</h2>
          <div className="flex gap-2">
            {onManualBook && (
              <button type="button" onClick={onManualBook} className="btn btn-ghost !min-h-9 !px-3 text-xs">
                <CalendarPlus className="h-3.5 w-3.5" />
                Book
              </button>
            )}
            <button type="button" onClick={startNewRoom} className="btn btn-primary !min-h-9 !px-3 text-xs">
              <Plus className="h-3.5 w-3.5" />
              Add
            </button>
          </div>
        </div>

        <ul className="mt-4 grid gap-3">
          {rooms.map((r) => {
            const selected = !creatingNew && editing?.id === r.id;
            const rateDisplay =
              (r.weekdayRate ?? 0) > 0 || (r.weekendRate ?? 0) > 0
                ? `${formatMoney(r.weekdayRate || r.pricePerNight, r.currency)} · weekend ${formatMoney(r.weekendRate || r.pricePerNight, r.currency)}`
                : r.pricePerNight > 0
                  ? `${formatMoney(r.pricePerNight, r.currency)} / night`
                  : 'Request rates';
            return (
              <li
                key={r.id}
                className={`rounded-xl border p-3 transition-all ${
                  selected ? 'border-forest bg-mist shadow-sm' : 'border-forest/12 bg-paper'
                }`}
              >
                <button
                  type="button"
                  onClick={() => selectRoom(r)}
                  className="flex w-full items-center gap-3.5 text-left"
                >
                  <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-sand">
                    <SmartImage src={r.photo.src} alt={r.photo.alt} fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block truncate font-serif text-xl font-semibold text-forest-deep">{r.name}</span>
                    <p className="truncate text-xs text-ink/65">
                      {rateDisplay} · {r.maxGuests} guests
                    </p>
                  </div>
                </button>
                <div className="mt-2.5 flex items-center justify-between border-t border-forest/10 pt-2">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                      r.temporarilyUnavailable
                        ? 'bg-[#f7e9e6] text-[#8d2c1e]'
                        : r.active
                          ? 'bg-forest/15 text-forest'
                          : 'bg-stone/15 text-stone'
                    }`}
                  >
                    {r.temporarilyUnavailable ? 'Temp. Unavailable' : r.active ? 'Available' : 'Hidden'}
                  </span>
                  <button
                    type="button"
                    onClick={() => togglePropertyUnavailable(r)}
                    className="rounded-full border border-forest/20 bg-white px-2.5 py-1 text-[11px] font-semibold text-forest-deep hover:bg-mist"
                  >
                    {r.temporarilyUnavailable ? 'Make Available' : 'Set Unavailable'}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Room editor */}
      <form onSubmit={handleSave} className="rounded-2xl border border-forest/15 bg-[#fffdf8] p-6 lg:col-span-8">
        <div className="flex items-center justify-between border-b border-forest/10 pb-3">
          <div className="flex items-center gap-2">
            <BedDouble className="h-5 w-5 text-forest" />
            <h3 className="font-serif text-2xl font-semibold text-forest-deep">
              {creatingNew ? 'Add New Stay' : `Edit ${editing?.name ?? 'Stay'}`}
            </h3>
          </div>
          {!creatingNew && editing && (
            <button
              type="button"
              onClick={handleDelete}
              className="inline-flex items-center gap-1 rounded-full border border-[#a33a2b]/30 px-3 py-1 text-xs font-semibold text-[#a33a2b] hover:bg-[#fdf1ef]"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
          )}
        </div>

        <div className="mt-4 grid gap-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Stay Name *</label>
              <input className="field" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Short Summary</label>
              <input className="field" value={summary} onChange={(e) => setSummary(e.target.value)} />
            </div>
          </div>

          {/* Pricing block */}
          <div className="rounded-xl border border-forest/12 bg-paper p-4">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-forest">Price per night (0 shows "Request Rates")</p>
            <div className="grid gap-3 sm:grid-cols-5">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-moss">Base / Night</label>
                <input
                  type="number"
                  min={0}
                  className="field !min-h-10 !py-1.5 text-sm"
                  value={pricePerNight}
                  onChange={(e) => setPricePerNight(e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-moss">Weekday Rate</label>
                <input
                  type="number"
                  min={0}
                  className="field !min-h-10 !py-1.5 text-sm"
                  value={weekdayRate}
                  onChange={(e) => setWeekdayRate(e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-moss">Weekend Rate</label>
                <input
                  type="number"
                  min={0}
                  className="field !min-h-10 !py-1.5 text-sm"
                  value={weekendRate}
                  onChange={(e) => setWeekendRate(e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-moss">Extra Guest / Nt</label>
                <input
                  type="number"
                  min={0}
                  className="field !min-h-10 !py-1.5 text-sm"
                  value={extraGuestRate}
                  onChange={(e) => setExtraGuestRate(e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-moss">Currency</label>
                <select
                  className="field !min-h-10 !py-1.5 text-sm"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value === 'LKR' ? 'LKR' : 'USD')}
                >
                  <option value="USD">USD</option>
                  <option value="LKR">LKR</option>
                </select>
              </div>
            </div>
          </div>

          {/* Room Specifications */}
          <div className="rounded-xl border border-forest/12 bg-paper p-4">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-forest">Room Details &amp; Amenities</p>
            <div className="grid gap-3 sm:grid-cols-4">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-moss">Max Guests</label>
                <input type="number" min={1} max={30} className="field !min-h-10 !py-1.5 text-sm" value={maxGuests} onChange={(e) => setMaxGuests(e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-moss">Included Guests</label>
                <input type="number" min={1} max={30} className="field !min-h-10 !py-1.5 text-sm" value={baseGuests} onChange={(e) => setBaseGuests(e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-moss">Bedrooms</label>
                <input type="number" min={1} max={10} className="field !min-h-10 !py-1.5 text-sm" value={bedrooms} onChange={(e) => setBedrooms(e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-moss">Plan No.</label>
                <input type="number" min={1} className="field !min-h-10 !py-1.5 text-sm" value={mapNo} onChange={(e) => setMapNo(e.target.value)} />
              </div>
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-moss">Beds Configuration</label>
                <input className="field !min-h-10 !py-1.5 text-sm" value={beds} onChange={(e) => setBeds(e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-moss">Bathroom Facilities</label>
                <input className="field !min-h-10 !py-1.5 text-sm" value={bathroom} onChange={(e) => setBathroom(e.target.value)} />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-forest-deep">
              <label className="inline-flex items-center gap-1.5">
                <input type="checkbox" checked={hasAC} onChange={(e) => setHasAC(e.target.checked)} className="h-4 w-4 accent-forest" />
                Air Conditioning
              </label>
              <label className="inline-flex items-center gap-1.5">
                <input type="checkbox" checked={hasHotWater} onChange={(e) => setHasHotWater(e.target.checked)} className="h-4 w-4 accent-forest" />
                Hot Water
              </label>
              <label className="inline-flex items-center gap-1.5">
                <input type="checkbox" checked={hasWifi} onChange={(e) => setHasWifi(e.target.checked)} className="h-4 w-4 accent-forest" />
                Wi-Fi
              </label>
              <label className="inline-flex items-center gap-1.5">
                <input type="checkbox" checked={hasBalcony} onChange={(e) => setHasBalcony(e.target.checked)} className="h-4 w-4 accent-forest" />
                Private Balcony
              </label>
              <label className="inline-flex items-center gap-1.5">
                <input type="checkbox" checked={breakfastIncluded} onChange={(e) => setBreakfastIncluded(e.target.checked)} className="h-4 w-4 accent-forest" />
                Breakfast Included
              </label>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Description</label>
            <textarea rows={3} className="field" value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">
              Highlights (one per line)
            </label>
            <textarea rows={3} className="field" value={featuresText} onChange={(e) => setFeaturesText(e.target.value)} />
          </div>

          <ImagePickerField
            label="Primary Cover Photograph"
            value={photoSrc}
            alt={photoAlt}
            onChange={(next) => {
              setPhotoSrc(next.src);
              setPhotoAlt(next.alt);
            }}
          />

          {/* Room Gallery Manager */}
          <details className="rounded-xl border border-forest/12 bg-paper p-4">
            <summary className="cursor-pointer text-sm font-semibold">More photos ({roomGallery.length})</summary>
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={() =>
                  setRoomGallery((prev) => [
                    ...prev,
                    { src: '/images/stay/loft-bed-swan.jpg', w: 1280, h: 960, alt: name || 'Room photo', label: 'Bedroom' },
                  ])
                }
                className="btn btn-ghost !min-h-8 !px-3 text-xs"
              >
                <Plus className="h-3.5 w-3.5" /> Add Photo
              </button>
            </div>
            <div className="mt-3 grid gap-3">
              {roomGallery.map((gp, idx) => (
                <div key={idx} className="rounded-xl border border-forest/10 bg-[#fffdf8] p-3">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <select
                      className="field !min-h-9 !w-auto !py-1 text-xs font-semibold"
                      value={gp.label || 'Exterior View'}
                      onChange={(e) =>
                        setRoomGallery((prev) =>
                          prev.map((x, i) => (i === idx ? { ...x, label: e.target.value } : x))
                        )
                      }
                    >
                      <option value="Exterior View">Exterior View</option>
                      <option value="Bedroom">Bedroom</option>
                      <option value="Bathroom">Bathroom</option>
                      <option value="Interior Design">Interior Design</option>
                      <option value="Surrounding Nature">Surrounding Nature</option>
                      <option value="Poolside View">Poolside View</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => setRoomGallery((prev) => prev.filter((_, i) => i !== idx))}
                      className="text-xs font-semibold text-[#a33a2b] hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                  <ImagePickerField
                    label={`Gallery Image #${idx + 1}`}
                    value={gp.src}
                    alt={gp.alt}
                    onChange={(next) =>
                      setRoomGallery((prev) =>
                        prev.map((x, i) =>
                          i === idx ? { ...x, src: next.src, alt: next.alt, w: next.w, h: next.h } : x
                        )
                      )
                    }
                  />
                </div>
              ))}
            </div>
          </details>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-forest/10 pt-4">
            <div className="flex flex-wrap gap-5">
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-forest-deep">
                <input
                  type="checkbox"
                  checked={active}
                  onChange={(e) => setActive(e.target.checked)}
                  className="h-4 w-4 accent-forest"
                />
                Visible on site
              </label>
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#8d2c1e]">
                <input
                  type="checkbox"
                  checked={temporarilyUnavailable}
                  onChange={(e) => setTemporarilyUnavailable(e.target.checked)}
                  className="h-4 w-4 accent-[#8d2c1e]"
                />
                Temporarily unavailable
              </label>
            </div>

            <button type="submit" disabled={saving} className="btn btn-primary">
              <Save className="h-4 w-4" />
              {saving ? 'Saving…' : creatingNew ? 'Create Stay' : 'Save Changes'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
