import mongoose from "mongoose";
const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI is not configured");
declare global { var mongooseCache: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } | undefined; }
const cache = global.mongooseCache ?? (global.mongooseCache = { conn: null, promise: null });
export async function connectDB() {
  if (cache.conn) return cache.conn;
  if (!cache.promise) cache.promise = mongoose.connect(uri!).then(m => m);
  cache.conn = await cache.promise;
  return cache.conn;
}