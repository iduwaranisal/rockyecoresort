import { MongoClient, type Db } from 'mongodb';

const globalForMongo = globalThis as unknown as {
  __mongoClientPromise?: Promise<MongoClient>;
  __mongoIndexesEnsured?: boolean;
};

function getUri(): string {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI environment variable is not set.');
  }
  return uri;
}

function getDbName(): string {
  return process.env.MONGODB_DB || 'rocky_eco_resort';
}

export async function getMongoClient(): Promise<MongoClient> {
  if (!globalForMongo.__mongoClientPromise) {
    const client = new MongoClient(getUri(), {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
    });
    globalForMongo.__mongoClientPromise = client.connect().catch((err) => {
      globalForMongo.__mongoClientPromise = undefined;
      throw err;
    });
  }
  return globalForMongo.__mongoClientPromise;
}

export async function getDb(): Promise<Db> {
  const client = await getMongoClient();
  const db = client.db(getDbName());
  if (!globalForMongo.__mongoIndexesEnsured) {
    globalForMongo.__mongoIndexesEnsured = true;
    await ensureIndexes(db).catch((err) => {
      globalForMongo.__mongoIndexesEnsured = false;
      console.error('Failed to ensure MongoDB indexes:', err);
    });
  }
  return db;
}

async function ensureIndexes(db: Db): Promise<void> {
  await Promise.all([
    db.collection('rooms').createIndex({ id: 1 }, { unique: true }),
    db.collection('bookings').createIndex({ bookingRef: 1 }, { unique: true }),
    db.collection('bookings').createIndex({ roomId: 1, checkIn: 1, checkOut: 1, status: 1 }),
    db.collection('booking_nights').createIndex({ roomId: 1, date: 1 }, { unique: true }),
    db.collection('booking_nights').createIndex({ bookingId: 1 }),
    db.collection('experiences').createIndex({ id: 1 }, { unique: true }),
    db.collection('facilities').createIndex({ id: 1 }, { unique: true }),
    db.collection('gallery').createIndex({ id: 1 }, { unique: true }),
  ]);
}
