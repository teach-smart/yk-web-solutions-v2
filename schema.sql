-- YK WEB SOLUTIONS backend. Safe to run more than once (idempotent).
-- ============ Helpers ============
create or replace function public.set_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

-- ============ Admins ============
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;
drop policy if exists "Admins read own row" on public.admins;
create policy "Admins read own row" on public.admins for select to authenticated using (user_id = auth.uid());
-- No insert/update/delete policies: admins can only be added from the SQL Editor.

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- ============ Enquiries ============
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  service text,
  message text not null,
  created_at timestamptz not null default now()
);
alter table public.contact_messages add column if not exists status text not null default 'New';
alter table public.contact_messages add column if not exists updated_at timestamptz not null default now();
alter table public.contact_messages drop constraint if exists cm_valid;
alter table public.contact_messages add constraint cm_valid check (
  status in ('New','Pending','Completed')
  and char_length(btrim(name)) between 2 and 120
  and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 200
  and (service is null or char_length(service) <= 120)
  and char_length(btrim(message)) between 10 and 4000);
drop trigger if exists cm_updated on public.contact_messages;
create trigger cm_updated before update on public.contact_messages for each row execute function public.set_updated_at();
alter table public.contact_messages enable row level security;
drop policy if exists "Anyone can send a message" on public.contact_messages;
drop policy if exists "Public can send enquiries" on public.contact_messages;
drop policy if exists "Admins read enquiries" on public.contact_messages;
drop policy if exists "Admins update enquiries" on public.contact_messages;
drop policy if exists "Admins delete enquiries" on public.contact_messages;
create policy "Public can send enquiries" on public.contact_messages for insert to anon, authenticated with check (status = 'New');
create policy "Admins read enquiries" on public.contact_messages for select to authenticated using (public.is_admin());
create policy "Admins update enquiries" on public.contact_messages for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admins delete enquiries" on public.contact_messages for delete to authenticated using (public.is_admin());

-- ============ Services ============
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 2 and 120),
  description text not null check (char_length(btrim(description)) between 5 and 500),
  sort_order int not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
-- ============ Projects ============
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 2 and 120),
  category text not null check (char_length(btrim(category)) between 2 and 60),
  description text not null check (char_length(btrim(description)) between 5 and 500),
  gradient text not null default 'emerald' check (gradient in ('emerald','gold','silver','mint')),
  image_url text check (image_url is null or image_url ~* '^https://'),
  live_url text check (live_url is null or live_url ~* '^https://'),
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
-- ============ Pricing plans ============
create table if not exists public.pricing_plans (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 60),
  price text not null check (char_length(btrim(price)) between 1 and 40),
  subtitle text check (subtitle is null or char_length(subtitle) <= 80),
  features text[] not null check (array_length(features,1) between 1 and 12),
  highlighted boolean not null default false,
  sort_order int not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

do $$ declare t text; begin
  foreach t in array array['services','projects','pricing_plans'] loop
    execute format('drop trigger if exists %I_updated on public.%I', t, t);
    execute format('create trigger %I_updated before update on public.%I for each row execute function public.set_updated_at()', t, t);
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "Public reads live rows" on public.%I', t);
    execute format('drop policy if exists "Admins manage" on public.%I', t);
    execute format('create policy "Admins manage" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;
create policy "Public reads live rows" on public.services for select to anon, authenticated using (active);
create policy "Public reads live rows" on public.projects for select to anon, authenticated using (published);
create policy "Public reads live rows" on public.pricing_plans for select to anon, authenticated using (active);

-- ============ Starter content (only when tables are empty) ============
insert into public.services (title, description, sort_order) select * from (values
 ('Business Website Development','Fast, search-friendly company sites that earn trust and bring in enquiries.',1),
 ('School Management Systems','Admissions, attendance, results and parent communication in one secure portal.',2),
 ('E-commerce Development','Online stores with smooth checkout, inventory control and payment integration.',3),
 ('Portfolio Websites','Showcase sites for creatives and professionals that make work impossible to ignore.',4),
 ('Booking Systems','Appointments, reservations and calendars that run themselves around the clock.',5),
 ('Custom Web Applications','Dashboards, portals and internal tools built exactly around how you work.',6)
) v(a,b,c) where not exists (select 1 from public.services);
insert into public.projects (title, category, description, gradient, sort_order) select * from (values
 ('Aurora Academy Portal','School management','Attendance, grades and parent messaging for 1,200 students.','emerald',1),
 ('Lumen Boutique','E-commerce','A fashion store with live stock sync and one-page checkout.','gold',2),
 ('Stay & Sip Bookings','Booking system','Table and room reservations with automatic reminders.','silver',3),
 ('Kaveen Studio','Portfolio','A photographer portfolio with a fast, immersive gallery.','mint',4)
) v(a,b,c,d,e) where not exists (select 1 from public.projects);
insert into public.pricing_plans (name, price, subtitle, features, highlighted, sort_order) select * from (values
 ('Starter','$299','Up to 5 pages',array['Responsive design','Contact form','Basic SEO','1 round of revisions'],false,1),
 ('Business','$799','Most chosen',array['Up to 12 pages','Database and admin panel','Advanced SEO and analytics','3 rounds of revisions','30 days support'],true,2),
 ('Custom','Let''s talk','Tailored scope',array['E-commerce or booking','Custom web application','User accounts and payments','Priority support'],false,3)
) v(a,b,c,d,e,f) where not exists (select 1 from public.pricing_plans);
