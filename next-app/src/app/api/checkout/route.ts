import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.json({ error: "Supabase is not configured" }, { status: 503 });
  try {
    const body = await request.json();
    const supabase = createClient(url.replace(/\/rest\/v1\/$/, ""), key, { auth: { persistSession: false } });
    const items = Array.isArray(body.items) ? body.items.map((item: { id:string; size:string|null; quantity:number }) => ({ product_id:item.id, size:item.size, quantity:item.quantity })) : [];
    const { data, error } = await supabase.rpc("checkout_order", {
      p_customer_name: body.name,
      p_phone_number: body.phone,
      p_address: body.address,
      p_notes: body.notes ?? "",
      p_items: items,
    });
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    const row = Array.isArray(data) ? data[0] : data;
    if (!row?.order_number) return NextResponse.json({ error: "Checkout RPC returned no order reference" }, { status: 502 });
    return NextResponse.json({ orderId: row.order_id, orderNumber: row.order_number, totalPence: Number(row.total_pence) });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Checkout failed" }, { status: 400 });
  }
}
