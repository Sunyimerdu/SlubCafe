export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 
    | 'Classic Coffee' 
    | 'Coffee Latte' 
    | 'Coffee Mocktail' 
    | 'Mocktail' 
    | 'Non Coffee' 
    | 'Tea' 
    | 'Main Course' 
    | 'Snack\'s' 
    | 'Additional';
}

export interface Merchandise {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  details: string[];
}

export interface CartItem extends Merchandise {
  quantity: number;
}
