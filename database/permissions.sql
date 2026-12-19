grant usage on schema public to anon, authenticated;
grant select on table public.category, public.products to anon, authenticated;

revoke insert, update, delete on table public.category, public.products
from anon, authenticated;

drop policy if exists "Public can read categories" on public.category;
create policy "Public can read categories"
on public.category for select
to anon, authenticated
using (true);

drop policy if exists "Public can read products" on public.products;
create policy "Public can read products"
on public.products for select
to anon, authenticated
using (true);
