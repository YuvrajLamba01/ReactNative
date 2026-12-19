create table if not exists public.category (
  id bigint generated always as identity primary key,
  name text not null unique,
  image text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id bigint generated always as identity primary key,
  name text not null,
  image text not null,
  quantity text not null,
  price numeric(10,2) not null check (price >= 0),
  category_id bigint not null references public.category(id) on delete restrict
);

alter table public.category enable row level security;
alter table public.products enable row level security;
