const N: Record<string, number> = {};
const add = (v: number, w: string) => w.split(" ").forEach(k => (N[k] = v));
add(1,"ek एक"); add(2,"do दो"); add(3,"teen तीन"); add(4,"char chaar चार"); add(5,"panch paanch पांच पाँच");
add(6,"che chhe छह छः"); add(7,"saat सात"); add(8,"aath आठ"); add(9,"nau नौ"); add(10,"das दस");
add(15,"pandrah पंद्रह"); add(20,"bees बीस"); add(25,"pachees pachis पच्चीस"); add(30,"tees तीस"); add(35,"paintis पैंतीस");
add(40,"chalis chaalis चालीस"); add(45,"paintalis पैंतालीस"); add(50,"pachas pachaas पचास"); add(60,"saath साठ");
add(70,"sattar सत्तर"); add(75,"pachattar पचहत्तर"); add(80,"assi अस्सी"); add(90,"nabbe नब्बे");
add(1.5,"dedh डेढ़"); add(2.5,"dhai adhai ढाई");
const MULT: Record<string, number> = { sau:100, सौ:100, hazar:1000, hazaar:1000, hajar:1000, हजार:1000, हज़ार:1000 };
const RUPEE = ["rupaye","rupees","rupay","rs","रुपये","रुपए","रुपया"];
const FILLER = [...RUPEE,"ka","ki","ke","का","की","के"];
const isNum = (w: string) => /^\d+(\.\d+)?$/.test(w) || w in N || w in MULT;

export function parseHindi(raw: string) {
  const words = raw.toLowerCase().replace(/(\d),(?=\d)/g, "$1").replace(/[₹,।]/g, " ").split(/\s+/).filter(Boolean);
  let best = { start: -1, end: -1, value: 0, score: 0 };
  for (let i = 0; i < words.length; i++) {
    if (!isNum(words[i])) continue;
    let j = i, total = 0, cur = 0, strong = false;
    for (; j < words.length && isNum(words[j]); j++) {
      const w = words[j];
      if (w in MULT) { total += (cur || 1) * MULT[w]; cur = 0; strong = true; }
      else if (w in N) cur += N[w];
      else { cur += Number(w); strong = true; }
    }
    const score = 1 + (strong ? 1 : 0) + (RUPEE.includes(words[j]) ? 2 : 0);
    if (score > best.score) best = { start: i, end: j, value: total + cur, score };
    i = j - 1;
  }
  const rest = words.filter((w, i) => (i < best.start || i >= best.end) && !FILLER.includes(w));
  return {
    customerName: rest[0] ? rest[0][0].toUpperCase() + rest[0].slice(1) : "",
    amount: best.value || "",
    item: rest.slice(1).join(" "),
  };
}
