-- Run this whole file once in the Supabase SQL Editor (Dashboard -> SQL Editor -> New query -> paste -> Run).
-- It creates the two tables our chatbot reads from, fills them with demo
-- data, and opens read-only public access so the chatbot can query them
-- using the publishable (anon) API key.

create table if not exists products (
  id text primary key,
  name text not null,
  category text not null,
  price integer not null,
  stock integer not null
);

create table if not exists orders (
  order_id text primary key,
  product text not null,
  status text not null,
  expected_delivery date not null
);

-- Public read access: the chatbot only needs to look products/orders up,
-- never write, so we allow anyone with the publishable key to SELECT.
alter table products enable row level security;
alter table orders enable row level security;

drop policy if exists "Public read access" on products;
create policy "Public read access" on products for select using (true);

drop policy if exists "Public read access" on orders;
create policy "Public read access" on orders for select using (true);

-- Demo catalog data (same as the original products.json)
insert into products (id, name, category, price, stock) values
  ('P001', 'Running Shoes', 'Footwear', 2499, 12),
  ('P002', 'Wireless Earbuds', 'Electronics', 1999, 0),
  ('P003', 'Cotton T-Shirt', 'Clothing', 599, 45),
  ('P004', 'Smart Watch', 'Electronics', 4999, 7),
  ('P005', 'Yoga Mat', 'Fitness', 899, 20),
  ('P006', 'Backpack', 'Accessories', 1299, 3),
  ('P007', 'Sunglasses', 'Accessories', 799, 0),
  ('P008', 'Formal Shirt', 'Clothing', 1099, 18)
on conflict (id) do update set
  name = excluded.name,
  category = excluded.category,
  price = excluded.price,
  stock = excluded.stock;

insert into orders (order_id, product, status, expected_delivery) values
  ('ORD1001', 'Running Shoes', 'Shipped', '2026-08-30'),
  ('ORD1002', 'Smart Watch', 'Out for Delivery', '2026-08-28'),
  ('ORD1003', 'Yoga Mat', 'Delivered', '2026-08-25')
on conflict (order_id) do update set
  product = excluded.product,
  status = excluded.status,
  expected_delivery = excluded.expected_delivery;
