import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import AdminProducts from "./products/AdminProducts";

export default async function AdminPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: admin } = await supabase.from("admin_users").select("user_id").eq("user_id", user.id).maybeSingle();
  if (!admin) redirect("/admin/login?error=not-admin");
  const { data: products, error } = await supabase.from("products").select("*,product_variants(size,stock)").order("created_at", { ascending: false });
  return <main className="mx-auto max-w-6xl px-5 py-24">
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4"><div><h1 className="capsize text-2xl font-bold">NOWPAPS Admin</h1><p className="mt-2">Signed in as {user.email}</p></div><nav className="flex gap-5"><Link href="/admin/orders">Orders</Link><form action="/auth/signout" method="post"><button className="underline">Sign out</button></form></nav></div>
    <h2 className="capsize text-lg font-bold mb-4">Products</h2>
    {error ? <p role="alert">Could not load products: {error.message}</p> : <AdminProducts initialProducts={products ?? []} />}
  </main>;
}
