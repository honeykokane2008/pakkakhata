import dns from "node:dns";
import mongoose from "mongoose";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

if (process.env.NODE_ENV !== "production") dns.setServers(["8.8.8.8", "1.1.1.1"]);

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI is not configured");

declare global { var mongooseCache: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } | undefined; }
const cache = global.mongooseCache ?? (global.mongooseCache = { conn: null, promise: null });

export async function connectDB() {
  if (cache.conn) return cache.conn;
  if (!cache.promise) cache.promise = mongoose.connect(uri!).catch((e) => { cache.promise = null; throw e; });
  cache.conn = await cache.promise;
  return cache.conn;
}