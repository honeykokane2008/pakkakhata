export function cleanPhone(v:string) { return String(v||"").replace(/\D/g,"").slice(-10); }
export function validEntry(x:any) {
  const name=String(x.customerName||"").trim(), phone=cleanPhone(x.phone), item=String(x.item||"").trim(), amount=Number(x.amount);
  if (!name || name.length>80) throw new Error("Enter a valid customer name.");
  if (!/^[6-9]\d{9}$/.test(phone)) throw new Error("Enter a valid 10-digit Indian mobile number.");
  if (!item || item.length>120) throw new Error("Enter an item name.");
  if (!Number.isFinite(amount) || amount<1 || amount>1000000) throw new Error("Enter an amount between ₹1 and ₹10,00,000.");
  return {customerName:name,phone,item,amount:Math.round(amount*100)/100};
}