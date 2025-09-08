import React, { createContext, useContext, useState, useEffect } from 'react';
import { Order, OrderItem, MenuItem, OrderContextType } from '../types';
import { useAuth } from './AuthContext';

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [currentOrder, setCurrentOrder] = useState<OrderItem[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    const savedOrders = localStorage.getItem('cafeNoirOrders');
    if (savedOrders) {
      const parsedOrders = JSON.parse(savedOrders).map((order: Order) => ({
        ...order,
        createdAt: new Date(order.createdAt),
        updatedAt: new Date(order.updatedAt),
      }));
      setOrders(parsedOrders);
    }
  }, []);

  const saveOrders = (updatedOrders: Order[]) => {
    setOrders(updatedOrders);
    localStorage.setItem('cafeNoirOrders', JSON.stringify(updatedOrders));
  };

  const addToOrder = (item: MenuItem, quantity: number, notes?: string) => {
    const existingItemIndex = currentOrder.findIndex(orderItem => orderItem.menuItem.id === item.id);
    
    if (existingItemIndex >= 0) {
      const updatedOrder = [...currentOrder];
      updatedOrder[existingItemIndex].quantity += quantity;
      if (notes) updatedOrder[existingItemIndex].notes = notes;
      setCurrentOrder(updatedOrder);
    } else {
      setCurrentOrder([...currentOrder, { menuItem: item, quantity, notes }]);
    }
  };

  const removeFromOrder = (itemId: string) => {
    setCurrentOrder(currentOrder.filter(item => item.menuItem.id !== itemId));
  };

  const clearOrder = () => {
    setCurrentOrder([]);
  };

  const placeOrder = async (paymentMethod: string, tableNumber?: string): Promise<string> => {
    if (!user || currentOrder.length === 0) {
      throw new Error('Cannot place order');
    }

    const total = currentOrder.reduce((sum, item) => sum + (item.menuItem.price * item.quantity), 0);
    
    const newOrder: Order = {
      id: Date.now().toString(),
      customerId: user.id,
      customerName: user.name,
      items: [...currentOrder],
      status: 'pending',
      total,
      createdAt: new Date(),
      updatedAt: new Date(),
      paymentMethod: paymentMethod as Order['paymentMethod'],
      tableNumber,
    };

    const updatedOrders = [...orders, newOrder];
    saveOrders(updatedOrders);
    clearOrder();
    
    return newOrder.id;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    const updatedOrders = orders.map(order => 
      order.id === orderId 
        ? { ...order, status, updatedAt: new Date() }
        : order
    );
    saveOrders(updatedOrders);
  };

  const getOrdersByRole = (role: string, userId?: string): Order[] => {
    switch (role) {
      case 'customer':
        return orders.filter(order => order.customerId === userId);
      case 'waiter':
        return orders.filter(order => ['pending', 'ready'].includes(order.status));
      case 'chef':
        return orders.filter(order => ['pending', 'preparing'].includes(order.status));
      case 'admin':
        return orders;
      default:
        return [];
    }
  };

  return (
    <OrderContext.Provider value={{
      orders,
      currentOrder,
      addToOrder,
      removeFromOrder,
      clearOrder,
      placeOrder,
      updateOrderStatus,
      getOrdersByRole,
    }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
};