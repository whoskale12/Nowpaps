import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import OrdersTable from "./OrdersTable";

export default async function AdminOrdersPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: admin } = await supabase.from("admin_users").select("user_id").eq("user_id", user.id).maybeSingle();
  if (!admin) redirect("/admin/login?error=not-admin");
  const { data: orders, error } = await supabase.from("orders").select("*,order_items(*)").order("created_at", { ascending: false });
  return <main className="mx-auto max-w-6xl px-5 py-24"><div className="mb-8 flex justify-between"><h1 className="capsize text-2xl font-bold">Orders</h1><Link href="/admin">Products</Link></div>{error?<p role="alert">{error.message}</p>:<OrdersTable initialOrders={orders??[]} />}</main>;
}
