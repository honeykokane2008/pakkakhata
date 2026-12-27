import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
const secret = new TextEncoder().encode(process.env.JWT_SECRET || "development-secret-change-this-please-123456");
export async function createSession() {
  const token = await new SignJWT({role:"shopkeeper"}).setProtectedHeader({alg:"HS256"}).setIssuedAt().setExpirationTime("7d").sign(secret);
  (await cookies()).set("pk_session", token, {httpOnly:true, secure:process.env.NODE_ENV==="production", sameSite:"lax", path:"/", maxAge:60*60*24*7});
}
export async function isShopkeeper() {
  const token = (await cookies()).get("pk_session")?.value;
  if (!token) return false;
  try { const {payload}=await jwtVerify(token,secret); return payload.role==="shopkeeper"; } catch { return false; }
}
export async function destroySession() { (await cookies()).delete("pk_session"); }