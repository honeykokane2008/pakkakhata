import { NextResponse } from "next/server";
import { isShopkeeper } from "@/lib/auth";
import { parseHindi } from "@/lib/parse";

export async function POST(req: Request) {
  if (!(await isShopkeeper())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const text = String(body.text || "").slice(0, 300);
  const key = process.env.GEMINI_API_KEY;
  if (key) {
    try {
      const model = process.env.GEMINI_MODEL || "gemini-flash-latest";
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        signal: AbortSignal.timeout(6000),
        body: JSON.stringify({
          contents: [{ parts: [{ text: `Extract a shop credit entry from this Hindi/Marathi/Hinglish speech. Return JSON {"customerName":string,"amount":number,"item":string}. Use "" for anything missing.\nSpeech: ${text}` }] }],
          generationConfig: { responseMimeType: "application/json" },
        }),
      });
      const d = await r.json();
      const p = JSON.parse(d.candidates[0].content.parts[0].text);
      return NextResponse.json({ customerName: String(p.customerName || ""), amount: Number(p.amount) || "", item: String(p.item || "") });
    } catch {}
  }
  return NextResponse.json(parseHindi(text));
}
