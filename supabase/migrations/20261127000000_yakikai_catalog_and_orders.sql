create table if not exists public.items (
  id text primary key,
  name text not null,
  price integer not null check (price >= 0),
  description text not null,
  category text not null check (category in ('Buffet seats', 'Drinks', 'Ice cream')),
  image_url text,
  image_position text,
  promo_price integer check (promo_price is null or promo_price >= 0),
  options jsonb not null default '[]'::jsonb check (jsonb_typeof(options) = 'array'),
  per_person boolean not null default false,
  visual_type text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  items jsonb not null check (jsonb_typeof(items) = 'array' and jsonb_array_length(items) between 1 and 32),
  subtotal integer not null check (subtotal >= 0),
  currency text not null default 'PHP' check (currency = 'PHP'),
  status text not null default 'pending' check (status = 'pending'),
  created_at timestamptz not null default now()
);

alter table public.items enable row level security;
alter table public.orders enable row level security;

grant usage on schema public to anon, authenticated;
revoke all on table public.items from anon, authenticated;
grant select on table public.items to anon, authenticated;
revoke all on table public.orders from anon, authenticated;
grant insert on table public.orders to anon, authenticated;

drop policy if exists "Public can read active Yakikai menu items" on public.items;
create policy "Public can read active Yakikai menu items"
  on public.items
  for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Checkout can create pending Yakikai orders" on public.orders;
create policy "Checkout can create pending Yakikai orders"
  on public.orders
  for insert
  to anon, authenticated
  with check (
    status = 'pending'
    and currency = 'PHP'
    and subtotal >= 0
    and jsonb_typeof(items) = 'array'
    and jsonb_array_length(items) between 1 and 32
  );

insert into public.items
  (id, name, price, description, category, image_url, image_position, promo_price, options, per_person, visual_type, sort_order, is_active)
values
  ('noble', 'Noble buffet seat', 799, 'Unlimited Noble tier items for one diner.', 'Buffet seats', '/images/grill-table.jpg', '50% 55%', 699, '[]'::jsonb, true, null, 10, true),
  ('crown', 'Crown buffet seat', 899, 'Noble items plus Crown tier selections for one diner.', 'Buffet seats', '/images/fresh-grill.jpg', '50% 50%', 799, '[]'::jsonb, true, null, 20, true),
  ('cajun', 'Kai’s Cajun buffet seat', 999, 'Crown items plus Kai’s Cajun selections for one diner.', 'Buffet seats', '/images/octopus.jpg', '50% 50%', 899, '[]'::jsonb, true, null, 30, true),
  ('softdrink-can', 'Soft drink in can', 60, 'Choose Coke, Coke Zero, Sprite, or Royal.', 'Drinks', null, null, null, '["Coke", "Coke Zero", "Sprite", "Royal"]'::jsonb, false, 'can', 40, true),
  ('softdrink-pitcher', '1.5L soft drink', 175, 'Choose Coke or Sprite.', 'Drinks', null, null, null, '["Coke", "Sprite"]'::jsonb, false, 'bottle', 50, true),
  ('pineapple-juice', 'Del Monte pineapple juice', 65, 'Pineapple juice.', 'Drinks', null, null, null, '[]'::jsonb, false, 'bottle', 60, true),
  ('bottomless-iced-tea', 'Bottomless iced tea', 50, 'Bottomless iced tea, priced per diner.', 'Drinks', null, null, null, '[]'::jsonb, true, 'tea', 70, true),
  ('iced-tea-pitcher', 'Iced tea pitcher', 80, 'Iced tea pitcher.', 'Drinks', null, null, null, '[]'::jsonb, false, 'tea', 80, true),
  ('san-miguel-beer', 'San Miguel beer', 75, 'Choose Pale Pilsen, Light, or Apple. Available until 10pm only.', 'Drinks', null, null, null, '["Pale Pilsen", "Light", "Apple"]'::jsonb, false, 'beer', 90, true),
  ('soju', 'Soju', 220, 'Choose a flavor from the menu.', 'Drinks', null, null, null, '["Original", "Blueberry", "Strawberry", "Green Apple", "Peach", "Grape", "Yogurt"]'::jsonb, false, 'soju', 100, true),
  ('melona', 'Melona', 50, 'Melona ice cream.', 'Ice cream', null, null, null, '[]'::jsonb, false, 'icecream', 110, true),
  ('greek-yogurt', 'Greek Yogurt', 70, 'Greek yogurt ice cream.', 'Ice cream', null, null, null, '[]'::jsonb, false, 'icecream', 120, true),
  ('metacon', 'Metacon', 80, 'Metacon ice cream.', 'Ice cream', null, null, null, '[]'::jsonb, false, 'icecream', 130, true),
  ('pangpare', 'Pangpare', 80, 'Pangpare ice cream.', 'Ice cream', null, null, null, '[]'::jsonb, false, 'icecream', 140, true),
  ('samanco', 'Samanco', 70, 'Samanco ice cream.', 'Ice cream', null, null, null, '[]'::jsonb, false, 'icecream', 150, true),
  ('encho', 'Encho', 60, 'Encho ice cream.', 'Ice cream', null, null, null, '[]'::jsonb, false, 'icecream', 160, true)
on conflict (id) do update set
  name = excluded.name,
  price = excluded.price,
  description = excluded.description,
  category = excluded.category,
  image_url = excluded.image_url,
  image_position = excluded.image_position,
  promo_price = excluded.promo_price,
  options = excluded.options,
  per_person = excluded.per_person,
  visual_type = excluded.visual_type,
  sort_order = excluded.sort_order,
  is_active = excluded.is_active;
