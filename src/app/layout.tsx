import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {title:"PakkaKhata | Trust every khata",description:"A shared, transparent credit ledger for local shops."};
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }

