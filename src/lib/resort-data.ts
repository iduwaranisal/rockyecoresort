import { getDb } from './mongodb';
import {
  DEFAULT_EXPERIENCES_SEED,
  DEFAULT_FACILITIES_SEED,
  DEFAULT_GALLERY_SEED,
  DEFAULT_ROOMS_SEED,
  DEFAULT_SITE_CONFIG_SEED,
  ensureSeeded,
} from './seed';
import type { ExperienceDoc, FacilityDoc, GalleryDoc, RoomDoc, SiteConfigDoc } from './types';

function stripMongoId<T extends { _id?: unknown }>(doc: T): Omit<T, '_id'> {
  const { _id, ...rest } = doc;
  void _id;
  return rest;
}

async function withDbRetry<T>(fn: () => Promise<T>, fallback: () => T): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    await new Promise((r) => setTimeout(r, 350));
    try {
      return await fn();
    } catch (retryErr) {
      console.error('MongoDB read failed after retry, using fallback data:', retryErr ?? err);
      return fallback();
    }
  }
}

export async function getSiteConfig(): Promise<SiteConfigDoc> {
  return withDbRetry(
    async () => {
      await ensureSeeded();
      const db = await getDb();
      const doc = await db.collection<SiteConfigDoc>('site_config').findOne({ _id: 'main' as never });
      if (!doc) return DEFAULT_SITE_CONFIG_SEED;
      return { ...doc, _id: 'main' };
    },
    () => DEFAULT_SITE_CONFIG_SEED
  );
}

export async function getRooms(options: { includeInactive?: boolean } = {}): Promise<RoomDoc[]> {
  return withDbRetry(
    async () => {
      await ensureSeeded();
      const db = await getDb();
      const filter = options.includeInactive ? {} : { active: true };
      const rows = await db.collection<RoomDoc>('rooms').find(filter).sort({ order: 1, mapNo: 1 }).toArray();
      return rows.map((r) => stripMongoId(r));
    },
    () => DEFAULT_ROOMS_SEED
  );
}

export async function getRoomById(id: string): Promise<RoomDoc | null> {
  await ensureSeeded();
  const db = await getDb();
  const doc = await db.collection<RoomDoc>('rooms').findOne({ id });
  return doc ? stripMongoId(doc) : null;
}

export async function getExperiences(options: { includeInactive?: boolean } = {}): Promise<ExperienceDoc[]> {
  return withDbRetry(
    async () => {
      await ensureSeeded();
      const db = await getDb();
      const filter = options.includeInactive ? {} : { active: true };
      const rows = await db.collection<ExperienceDoc>('experiences').find(filter).sort({ order: 1 }).toArray();
      return rows.map((r) => stripMongoId(r));
    },
    () => DEFAULT_EXPERIENCES_SEED
  );
}

export async function getFacilities(options: { includeInactive?: boolean } = {}): Promise<FacilityDoc[]> {
  return withDbRetry(
    async () => {
      await ensureSeeded();
      const db = await getDb();
      const filter = options.includeInactive ? {} : { active: true };
      const rows = await db.collection<FacilityDoc>('facilities').find(filter).sort({ order: 1 }).toArray();
      return rows.map((r) => stripMongoId(r));
    },
    () => DEFAULT_FACILITIES_SEED
  );
}

export async function getGallery(options: { includeInactive?: boolean } = {}): Promise<GalleryDoc[]> {
  return withDbRetry(
    async () => {
      await ensureSeeded();
      const db = await getDb();
      const filter = options.includeInactive ? {} : { active: true };
      const rows = await db.collection<GalleryDoc>('gallery').find(filter).sort({ order: 1 }).toArray();
      return rows.map((r) => stripMongoId(r));
    },
    () => DEFAULT_GALLERY_SEED
  );
}
