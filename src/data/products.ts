export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  { id: 'p1', categoryId: 'stationery', name: 'Campus Notebook', price: 149, quantity: 'A4 · 160 pages', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=600&q=80' },
  { id: 'p2', categoryId: 'stationery', name: 'Fine-tip Pen Set', price: 89, quantity: 'Pack of 5', image: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=600&q=80' },
  { id: 'p3', categoryId: 'snacks', name: 'Trail Mix Pouch', price: 129, quantity: '250 g', image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd648b8?auto=format&fit=crop&w=600&q=80' },
  { id: 'p4', categoryId: 'snacks', name: 'Chocolate Energy Bar', price: 59, quantity: '4 x 35 g', image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=600&q=80' },
  { id: 'p5', categoryId: 'study', name: 'Study Desk Lamp', price: 799, quantity: 'LED · USB', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80' },
  { id: 'p6', categoryId: 'study', name: 'Index Card Pack', price: 99, quantity: '100 cards', image: 'https://images.unsplash.com/photo-1586769852836-bc069f19e1b6?auto=format&fit=crop&w=600&q=80' },
  { id: 'p7', categoryId: 'bottles', name: 'Insulated Bottle', price: 649, quantity: '750 ml', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80' },
  { id: 'p8', categoryId: 'bottles', name: 'Foldable Water Bottle', price: 399, quantity: '600 ml', image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=600&q=80' },
  { id: 'p9', categoryId: 'room', name: 'Bedside Organizer', price: 349, quantity: 'Small', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80' },
  { id: 'p10', categoryId: 'room', name: 'LED String Lights', price: 299, quantity: '3 metres', image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=600&q=80' },
];
