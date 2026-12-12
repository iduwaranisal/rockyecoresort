'use client';

import { useState } from 'react';
import { ImagePlus, Upload } from 'lucide-react';
import { photos } from '@/data/images';
import SmartImage from '../SmartImage';

const LIBRARY_OPTIONS = Object.entries(photos).map(([key, p]) => ({
  key,
  src: p.src,
  alt: p.alt,
  w: p.w,
  h: p.h,
}));

interface ImagePickerFieldProps {
  label?: string;
  value: string;
  alt?: string;
  onChange: (next: { src: string; alt: string; w: number; h: number }) => void;
}

export default function ImagePickerField({ label = 'Photo', value, alt = '', onChange }: ImagePickerFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setUploading(true);
    setUploadError('');
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/admin/media', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) {
        setUploadError(data.error || 'Upload failed.');
        return;
      }
      onChange({ src: data.url, alt: alt || file.name.replace(/\.[^.]+$/, ''), w: 1280, h: 960 });
    } catch {
      setUploadError('Network error during upload.');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="grid gap-2">
      <label className="text-xs font-bold uppercase tracking-wider text-moss">{label}</label>
      <div className="flex flex-wrap items-center gap-3">
        {value ? (
          <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-forest/15 bg-sand">
            <SmartImage src={value} alt={alt || 'Preview'} fill sizes="96px" className="object-cover" />
          </div>
        ) : (
          <div className="grid h-16 w-24 shrink-0 place-items-center rounded-xl border border-dashed border-forest/25 bg-mist text-ink/40">
            <ImagePlus className="h-5 w-5" />
          </div>
        )}

        <div className="grid flex-1 gap-2 sm:grid-cols-2">
          <select
            className="field !min-h-10 !py-1.5 text-xs"
            value={LIBRARY_OPTIONS.some((o) => o.src === value) ? value : ''}
            onChange={(e) => {
              const found = LIBRARY_OPTIONS.find((o) => o.src === e.target.value);
              if (found) onChange({ src: found.src, alt: found.alt, w: found.w, h: found.h });
            }}
          >
            <option value="">Choose from resort library…</option>
            {LIBRARY_OPTIONS.map((o) => (
              <option key={o.key} value={o.src}>
                {o.src.replace('/images/', '')}
              </option>
            ))}
          </select>

          <label className="btn btn-ghost !min-h-10 cursor-pointer !px-3 text-xs">
            <Upload className="h-3.5 w-3.5" />
            {uploading ? 'Uploading…' : 'Upload new photo'}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              className="sr-only"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
          </label>
        </div>
      </div>

      <input
        className="field !min-h-10 !py-1.5 text-xs"
        placeholder="Or paste /images/... or https://... URL"
        value={value}
        onChange={(e) => onChange({ src: e.target.value, alt, w: 1280, h: 960 })}
      />
      {uploadError && <p className="text-xs text-[#a33a2b]">{uploadError}</p>}
    </div>
  );
}
