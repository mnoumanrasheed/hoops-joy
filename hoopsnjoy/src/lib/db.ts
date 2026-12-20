import mongoose from 'mongoose';
const state = globalThis as typeof globalThis & { __mongo?: Promise<typeof mongoose> };
export async function db() {
  if (!process.env.MONGODB_URI) throw new Error('MongoDB is not configured. Set MONGODB_URI in .env.local.');
  return (state.__mongo ??= mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 }));
}
