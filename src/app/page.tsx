import Dashboard from "@/components/Dashboard";
export const dynamic = "force-dynamic";
export default function Home(){ return <Dashboard shopName={process.env.SHOP_NAME || "Sharma General Store"} />; }