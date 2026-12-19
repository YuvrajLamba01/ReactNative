insert into public.category (name, image) values
  ('Stationery', 'https://images.unsplash.com/photo-1455390582262-044cdead277a'),
  ('Snacks', 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60'),
  ('Study Gear', 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3'),
  ('Bottles', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8'),
  ('Room Essentials', 'https://images.unsplash.com/photo-1484101403633-562f891dc697')
on conflict (name) do nothing;

insert into public.products (name, image, quantity, price, category_id)
select seed.name, seed.image, seed.quantity, seed.price, c.id
from (
  values
    ('Campus Notebook', 'https://images.unsplash.com/photo-1531346878377-a5be20888e57', 'A4 · 160 pages', 149.00, 'Stationery'),
    ('Fine-tip Pen Set', 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe', 'Pack of 5', 89.00, 'Stationery'),
    ('Pocket Sticky Notes', 'https://images.unsplash.com/photo-1586769852836-bc069f19e1b6', 'Pack of 80', 49.00, 'Stationery'),
    ('Trail Mix Pouch', 'https://images.unsplash.com/photo-1599599810694-b5ac4dd648b8', '250 g', 129.00, 'Snacks'),
    ('Chocolate Energy Bar', 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60', '4 x 35 g', 59.00, 'Snacks'),
    ('Study Desk Lamp', 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c', 'LED · USB', 799.00, 'Study Gear'),
    ('Index Card Pack', 'https://images.unsplash.com/photo-1586769852836-bc069f19e1b6', '100 cards', 99.00, 'Study Gear'),
    ('Insulated Bottle', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8', '750 ml', 649.00, 'Bottles'),
    ('Foldable Water Bottle', 'https://images.unsplash.com/photo-1523362628745-0c100150b504', '600 ml', 399.00, 'Bottles'),
    ('Bedside Organizer', 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc', 'Small', 349.00, 'Room Essentials'),
    ('LED String Lights', 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15', '3 metres', 299.00, 'Room Essentials')
) as seed(name, image, quantity, price, category_name)
join public.category c on c.name = seed.category_name
where not exists (
  select 1 from public.products p
  where p.name = seed.name and p.category_id = c.id
);
