export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'coffee' | 'pastry' | 'sandwich' | 'dessert';
  image: string;
  available: boolean;
}
