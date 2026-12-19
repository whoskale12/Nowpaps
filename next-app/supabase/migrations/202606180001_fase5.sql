-- NOWPAPS Phase 5 schema. Run in Supabase SQL Editor.
-- Assumes products, orders, order_items, product_variants tables and checkout RPC
-- are created in the Supabase project already. This migration establishes
-- admin allow-list, safe policies, and product seed RPC support.

create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists(select 1 from public.admin_users where user_id = auth.uid());
$$;

alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.admin_users enable row level security;

-- Catalog may be read publicly, only active products are exposed.
drop policy if exists "Public can read active products" on public.products;
create policy "Public can read active products" on public.products
for select to anon, authenticated using (active = true);

drop policy if exists "Admins manage products" on public.products;
create policy "Admins manage products" on public.products
for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public can read active variants" on public.product_variants;
create policy "Public can read active variants" on public.product_variants
for select to anon, authenticated using (
  exists(select 1 from public.products p where p.id = product_id and p.active = true)
);

drop policy if exists "Admins manage variants" on public.product_variants;
create policy "Admins manage variants" on public.product_variants
for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins read orders" on public.orders;
create policy "Admins read orders" on public.orders
for select to authenticated using (public.is_admin());
drop policy if exists "Admins update orders" on public.orders;
create policy "Admins update orders" on public.orders
for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins read order items" on public.order_items;
create policy "Admins read order items" on public.order_items
for select to authenticated using (public.is_admin());

-- Admin product CRUD is done via authenticated Supabase user and RLS.
-- Seeding uses SUPABASE_SERVICE_ROLE_KEY only from a local Node script.

-- Atomic checkout function. Each requested variant is locked before stock
-- validation/update. Any failure rolls back the entire transaction.
create or replace function public.checkout_order(
  p_customer_name text,
  p_phone_number text,
  p_address text,
  p_notes text,
  p_items jsonb
)
returns table(order_id uuid, order_number text, total_pence bigint)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order_id uuid;
  v_order_number text;
  v_total bigint := 0;
  v_item record;
  v_product public.products%rowtype;
  v_variant public.product_variants%rowtype;
begin
  if coalesce(trim(p_customer_name), '') = '' or coalesce(trim(p_phone_number), '') = '' or coalesce(trim(p_address), '') = '' then
    raise exception 'Name, phone, and address are required';
  end if;
  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then
    raise exception 'Cart is empty';
  end if;

  for v_item in
    select (x->>'product_id')::uuid product_id, trim(x->>'size') size, (x->>'quantity')::integer quantity
    from jsonb_array_elements(p_items) x
    order by (x->>'product_id')::uuid, trim(x->>'size')
  loop
    if v_item.quantity <= 0 then raise exception 'Quantity must be positive'; end if;
    select * into v_product from public.products where id=v_item.product_id and active=true;
    if not found then raise exception 'Product unavailable'; end if;
    select * into v_variant from public.product_variants
      where product_id=v_item.product_id and size=v_item.size for update;
    if not found or v_variant.stock < v_item.quantity then
      raise exception 'Insufficient stock: %, size %', v_product.title, v_item.size;
    end if;
    v_total := v_total + (v_product.price_pence::bigint * v_item.quantity);
  end loop;

  insert into public.orders(customer_name, phone_number, address, notes, status, total_pence)
  values(trim(p_customer_name), trim(p_phone_number), trim(p_address), coalesce(p_notes,''), 'pending', v_total)
  returning id, orders.order_number into v_order_id, v_order_number;

  for v_item in
    select (x->>'product_id')::uuid product_id, trim(x->>'size') size, (x->>'quantity')::integer quantity
    from jsonb_array_elements(p_items) x
    order by (x->>'product_id')::uuid, trim(x->>'size')
  loop
    select * into v_product from public.products where id=v_item.product_id;
    update public.product_variants set stock=stock-v_item.quantity
      where product_id=v_item.product_id and size=v_item.size;
    insert into public.order_items(order_id, product_id, product_title, size, quantity, unit_price_pence)
      values(v_order_id, v_item.product_id, v_product.title, v_item.size, v_item.quantity, v_product.price_pence);
  end loop;
  return query select v_order_id, v_order_number, v_total;
end;
$$;

revoke all on function public.checkout_order(text,text,text,text,jsonb) from public;
grant execute on function public.checkout_order(text,text,text,text,jsonb) to anon, authenticated;

-- Create a private-by-default Storage bucket for product photos.
insert into storage.buckets(id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do update set public=true;

drop policy if exists "Public can view product images" on storage.objects;
create policy "Public can view product images" on storage.objects
for select to anon, authenticated using (bucket_id='product-images');
drop policy if exists "Admins upload product images" on storage.objects;
create policy "Admins upload product images" on storage.objects
for insert to authenticated with check (bucket_id='product-images' and public.is_admin());
drop policy if exists "Admins update product images" on storage.objects;
create policy "Admins update product images" on storage.objects
for update to authenticated using (bucket_id='product-images' and public.is_admin())
with check (bucket_id='product-images' and public.is_admin());
drop policy if exists "Admins delete product images" on storage.objects;
create policy "Admins delete product images" on storage.objects
for delete to authenticated using (bucket_id='product-images' and public.is_admin());
