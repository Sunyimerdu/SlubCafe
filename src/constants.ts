import { MenuItem, Merchandise } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // Classic Coffee
  { id: 'cc1', name: 'Espresso', description: 'Single shot of pure coffee essence.', price: 22000, category: 'Classic Coffee' },
  { id: 'cc2', name: 'Black Coffee', description: 'Americano, Long Black.', price: 26000, category: 'Classic Coffee' },
  { id: 'cc3', name: 'Affogato Pistachio', price: 25000, category: 'Classic Coffee' },
  { id: 'cc4', name: 'Magic', price: 29000, category: 'Classic Coffee' },
  { id: 'cc5', name: 'White Coffee', description: 'Cappucino, Latte, Flat White', price: 30000, category: 'Classic Coffee' },
  
  // Coffee Latte
  { id: 'cl1', name: 'Slub Rush', price: 25000, category: 'Coffee Latte' },
  { id: 'cl2', name: 'Slub Lush', price: 32000, category: 'Coffee Latte' },
  { id: 'cl3', name: 'Pistachio Bliss Cloud', price: 26000, category: 'Coffee Latte' },
  { id: 'cl4', name: 'White Mocha Bliss', price: 26000, category: 'Coffee Latte' },
  { id: 'cl5', name: 'Butterscotch Cloud', price: 28000, category: 'Coffee Latte' },
  { id: 'cl6', name: 'Caramel Macchiato', price: 32000, category: 'Coffee Latte' },
  
  // Coffee Mocktail
  { id: 'cm1', name: 'Black Passion Fruit', price: 25000, category: 'Coffee Mocktail' },
  { id: 'cm2', name: 'Black Caramel', price: 25000, category: 'Coffee Mocktail' },
  { id: 'cm3', name: 'Black Dusky Peach', price: 27000, category: 'Coffee Mocktail' },
  
  // Mocktail
  { id: 'm1', name: 'Blue Lagoon Peach', price: 28000, category: 'Mocktail' },
  { id: 'm2', name: 'Berry Blush', price: 28000, category: 'Mocktail' },
  { id: 'm3', name: 'Matcha Berry', price: 32000, category: 'Mocktail' },
  
  // Non Coffee
  { id: 'nc1', name: 'Chocolate Pistachio', price: 30000, category: 'Non Coffee' },
  { id: 'nc2', name: 'Salted Choco Bliss', price: 30000, category: 'Non Coffee' },
  { id: 'nc3', name: 'Taro Cloud', price: 30000, category: 'Non Coffee' },
  { id: 'nc4', name: 'Matcha Latte', price: 38000, category: 'Non Coffee' },
  { id: 'nc5', name: 'Gold Dates Milk', price: 32000, category: 'Non Coffee' },
  
  // Tea
  { id: 't1', name: 'Ice Tea', price: 20000, category: 'Tea' },
  { id: 't2', name: 'Peach Tea', price: 25000, category: 'Tea' },
  { id: 't3', name: 'Berry Tea', price: 25000, category: 'Tea' },
  { id: 't4', name: 'Lychee Tea', price: 25000, category: 'Tea' },
  { id: 't5', name: 'Slub Khap', price: 25000, category: 'Tea' },
  
  // Main Course
  { id: 'mc1', name: 'Spaghetti Aglio Olio', price: 35000, category: 'Main Course' },
  { id: 'mc2', name: 'Spaghetti Carbonara', price: 35000, category: 'Main Course' },
  { id: 'mc3', name: 'Spaghetti Sambal Matah', price: 35000, category: 'Main Course' },
  { id: 'mc4', name: 'Mac n Cheese', price: 35000, category: 'Main Course' },
  { id: 'mc5', name: 'SLUB Fried Rice', price: 35000, category: 'Main Course' },
  { id: 'mc6', name: 'Nasi Ayam Gochujang', price: 37000, category: 'Main Course' },
  { id: 'mc7', name: 'Nasi Ayam Cabe Garam', price: 37000, category: 'Main Course' },
  { id: 'mc8', name: 'Nasi Daun Jeruk With Crispy Chicken Sambal Matah', price: 39000, category: 'Main Course' },
  { id: 'mc9', name: 'Nasi Kecombrang With Crispy Chicken Sambal Bawang', price: 39000, category: 'Main Course' },
  { id: 'mc10', name: 'Creamy Noodles', price: 29000, category: 'Main Course' },
  
  // Snack's
  { id: 's1', name: 'French Fries', price: 25000, category: 'Snack\'s' },
  { id: 's2', name: 'Cireng', price: 25000, category: 'Snack\'s' },
  { id: 's3', name: 'Pisang Goreng Wijen', price: 25000, category: 'Snack\'s' },
  { id: 's4', name: 'Golden Puffs', price: 25000, category: 'Snack\'s' },
  { id: 's5', name: 'The Crowd Platter', price: 26000, category: 'Snack\'s' },
  { id: 's6', name: 'Tahu Cabe Garam', price: 28000, category: 'Snack\'s' },
  
  // Additional
  { id: 'a1', name: 'Espresso Full Arabica', price: 10000, category: 'Additional' },
  { id: 'a2', name: 'Espresso Houseblend', price: 8000, category: 'Additional' },
  { id: 'a3', name: 'Cloud', price: 6000, category: 'Additional' }
  { id: 'a4', name: 'Caramel Sauce', price: 8000, category: 'Additional' }
  { id: 'a5', name: 'Palm Sugar', price: 6000, category: 'Additional' }
  { id: 'a6', name: 'Ice Cream', price: 6000, category: 'Additional' }
];

export const MERCHANDISE: Merchandise[] = [
  {
    id: 'm1',
    name: 'SLUB Signature Hoodie',
    description: 'Heavyweight cotton hoodie in charcoal grey.',
    price: 450000,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
    details: [
      '100% Organic Cotton',
      'Oversized Fit',
      'Minimalist SLUB Embroidery',
      'Durable Ribbed Cuffs'
    ]
  },
  {
    id: 'm2',
    name: 'Monochrome Tumbler',
    description: 'Matte black stainless steel thermal tumbler.',
    price: 280000,
    image: 'https://images.unsplash.com/photo-1517254456976-ee8682099819?auto=format&fit=crop&q=80&w=800',
    details: [
      '500ml Capacity',
      'Keeps hot for 12h, cold for 24h',
      'BPA Free',
      'Leak-proof lid'
    ]
  },
  {
    id: 'm3',
    name: 'SLUB Tote Bag',
    description: 'Canvas tote bag for your daily essentials.',
    price: 120000,
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800',
    details: [
      'Heavy Duty Canvas',
      'Internal Pocket',
      'Screen Printed Logo',
      'Eco-friendly'
    ]
  }
];
