export interface User {
  id: string;
  email: string;
  name: string;
  role: 'customer' | 'waiter' | 'chef' | 'admin';
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'coffee' | 'pastry' | 'sandwich' | 'dessert';
  image: string;
  available: boolean;
}

export interface OrderItem {
  menuItem: MenuItem;
  quantity: number;
  notes?: string;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  items: OrderItem[];
  status: 'pending' | 'preparing' | 'ready' | 'served' | 'cancelled';
  total: number;
  createdAt: Date;
  updatedAt: Date;
  paymentMethod?: 'cash' | 'card' | 'digital';
  tableNumber?: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string, role: User['role']) => Promise<boolean>;
  logout: () => void;
}

export interface OrderContextType {
  orders: Order[];
  currentOrder: OrderItem[];
  addToOrder: (item: MenuItem, quantity: number, notes?: string) => void;
  removeFromOrder: (itemId: string) => void;
  clearOrder: () => void;
  placeOrder: (paymentMethod: string, tableNumber?: string) => Promise<string>;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  getOrdersByRole: (role: string, userId?: string) => Order[];
}