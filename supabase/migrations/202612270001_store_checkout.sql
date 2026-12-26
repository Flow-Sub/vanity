create table if not exists public.orders (
  id text primary key,
  order_number text not null unique,
  customer_name text not null,
  customer_phone text not null,
  customer_email text not null default '',
  city text not null,
  address text not null,
  discreet_packaging boolean not null default true,
  payment_method text not null,
  payment_status text not null,
  cash_receiving_status text,
  order_status text not null,
  total_amount numeric not null,
  items jsonb not null,
  notes text,
  courier text,
  tracking_number text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.orders enable row level security;
revoke all on public.orders from anon, authenticated;
grant select, update on public.orders to authenticated;
create policy "Vanity admins can view orders" on public.orders for select to authenticated
  using (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');
create policy "Vanity admins can update orders" on public.orders for update to authenticated
  using (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin')
  with check (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');

alter table public.products enable row level security;
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;
create policy "Storefront can read catalog" on public.products for select to anon, authenticated using (true);
create policy "Vanity admins can manage catalog" on public.products for all to authenticated
  using (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin')
  with check (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');

create policy "Vanity admins can upload catalog images" on storage.objects for insert to authenticated
  with check (bucket_id = 'Vanity' and auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');

create or replace function public.place_web_order(
  request_id uuid,
  customer_name text,
  customer_phone text,
  customer_email text,
  delivery_city text,
  delivery_address text,
  fulfillment text,
  expected_total numeric,
  order_items jsonb
) returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  saved_order public.orders%rowtype;
  line record;
  inventory public.products%rowtype;
  ordered_quantity integer;
  subtotal numeric := 0;
  final_total numeric;
  receipt_items jsonb := '[]'::jsonb;
  product_id text;
begin
  if request_id is null or fulfillment is null or fulfillment not in ('shipping', 'pickup')
    or coalesce(length(btrim(customer_name)), 0) not between 1 and 120
    or coalesce(length(regexp_replace(customer_phone, '[^0-9]', '', 'g')), 0) not between 10 and 15
    or coalesce(length(customer_email), 0) > 254
    or (fulfillment = 'shipping' and (
      coalesce(length(btrim(delivery_city)), 0) not between 1 and 100
      or coalesce(length(btrim(delivery_address)), 0) not between 1 and 600
    ))
    or jsonb_typeof(order_items) is distinct from 'array' then
    raise exception 'Invalid order details';
  end if;
  if jsonb_array_length(order_items) = 0 then
    raise exception 'Invalid order items';
  end if;

  -- Serialize retries of this request, then lock inventory in catalog ID order.
  perform pg_advisory_xact_lock(hashtextextended(request_id::text, 0));
  select * into saved_order from public.orders where id = 'ord-' || request_id::text;
  if found then
    return jsonb_build_object('orderNumber', saved_order.order_number, 'totalAmount', saved_order.total_amount, 'createdAt', saved_order.created_at);
  end if;

  for product_id in
    select distinct entry ->> 'productId' from jsonb_array_elements(order_items) as entries(entry) order by 1
  loop
    select * into inventory from public.products where id = product_id for update;
    if not found or inventory."inStock" is distinct from true then
      raise exception 'An item in your bag is out of stock';
    end if;
    ordered_quantity := 0;

    for line in
      select * from jsonb_to_recordset(order_items) as entry("productId" text, size text, color text, quantity integer)
      where entry."productId" = product_id
    loop
      if line.quantity is null or line.quantity < 1
        or not exists (
          select from jsonb_array_elements_text(inventory."availableSizes") as sizes(size)
          where regexp_replace(upper(btrim(sizes.size)), '^(\d+)\s*[-/]?\s*([A-Z]+)$', '\1\2') = line.size
        )
        or not exists (
          select from jsonb_array_elements(inventory.colors) as options(color)
          where options.color ->> 'name' = line.color and (
            coalesce(jsonb_typeof(options.color -> 'sizes'), 'null') = 'null' or exists (
              select from jsonb_array_elements_text(options.color -> 'sizes') as sizes(size)
              where regexp_replace(upper(btrim(sizes.size)), '^(\d+)\s*[-/]?\s*([A-Z]+)$', '\1\2') = line.size
            )
          )
        ) then
        raise exception 'A size or colour in your bag is no longer available';
      end if;
      ordered_quantity := ordered_quantity + line.quantity;
      subtotal := subtotal + inventory.price * line.quantity;
      receipt_items := receipt_items || jsonb_build_array(jsonb_build_object(
        'productId', product_id, 'productName', inventory.name, 'size', line.size,
        'color', line.color, 'quantity', line.quantity, 'price', inventory.price, 'image', inventory."whiteBgImage"
      ));
    end loop;

    if inventory.stock < ordered_quantity then
      raise exception 'There is not enough stock for your bag';
    end if;
    update public.products set stock = stock - ordered_quantity, "inStock" = stock > ordered_quantity
      where id = product_id;
  end loop;

  -- Keep the delivery rate and threshold in sync with src/lib/fulfillment.ts.
  final_total := subtotal + case when fulfillment = 'shipping' and subtotal > 0 and subtotal < 3000 then 200 else 0 end;
  if expected_total is distinct from final_total then
    raise exception 'Your order total changed. Review your bag and try again';
  end if;

  insert into public.orders (
    id, order_number, customer_name, customer_phone, customer_email, city, address,
    payment_method, payment_status, order_status, total_amount, items, notes, courier
  ) values (
    'ord-' || request_id::text, 'VAN-' || upper(left(replace(request_id::text, '-', ''), 12)),
    btrim(customer_name), btrim(customer_phone), coalesce(btrim(customer_email), ''),
    case when fulfillment = 'pickup' then 'Karachi' else btrim(delivery_city) end,
    case when fulfillment = 'pickup' then 'Karachi pickup (details to be arranged)' else btrim(delivery_address) end,
    'COD', case when fulfillment = 'pickup' then 'Unpaid' else 'COD Pending' end,
    'Processing', final_total, receipt_items,
    case when fulfillment = 'pickup' then 'Fulfilment: Free Karachi pickup' else 'Fulfilment: Ship to customer' end,
    case when fulfillment = 'pickup' then null when delivery_city = 'Karachi' then 'TCS'
      when delivery_city = 'Lahore' then 'Trax' else 'Leopard' end
  ) returning * into saved_order;

  return jsonb_build_object('orderNumber', saved_order.order_number, 'totalAmount', saved_order.total_amount, 'createdAt', saved_order.created_at);
end;
$$;

revoke execute on function public.place_web_order(uuid, text, text, text, text, text, text, numeric, jsonb) from public;
grant execute on function public.place_web_order(uuid, text, text, text, text, text, text, numeric, jsonb) to anon, authenticated;
