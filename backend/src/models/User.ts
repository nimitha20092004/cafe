export interface User {
  id: string;
  email: string;
  name: string;
  password: string;
  role: 'customer' | 'waiter' | 'chef' | 'admin';
}
