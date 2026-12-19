select * from public.category order by name;
select * from public.products order by name;

select p.* from public.products p
join public.category c on c.id = p.category_id
where c.name = 'Stationery';

select * from public.products where name ilike '%lamp%' order by name;

select * from public.products where price < 100 order by price asc;

select p.*, c.name as category_name
from public.products p
join public.category c on c.id = p.category_id
order by c.name, p.name;

select c.name, count(p.id) as product_count
from public.category c
left join public.products p on p.category_id = c.id
group by c.id, c.name
order by c.name;

update public.products
set image = 'https://images.unsplash.com/photo-1531346878377-a5be20888e57'
where name = 'Campus Notebook';
select * from public.products where name = 'Campus Notebook';
