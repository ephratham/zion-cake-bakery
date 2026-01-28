'use client';
import { createContext, useContext, useState, ReactNode } from 'react';
import { useCart } from './CartContext';

interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  items: any[];
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'delivered';
  paymentMethod: 'cash' | 'bank';
  createdAt: Date;
}

interface OrderContextType {
  orders: Order[];
  createOrder: (orderData: any) => Promise<string>;
  getOrder: (id: string) => Order | undefined;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const { clearCart } = useCart();

  const createOrder = async (orderData: any): Promise<string> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newOrder: Order = {
          id: `ORD-${Date.now()}`,
          customerName: orderData.name,
          phone: orderData.phone,
          address: orderData.address,
          items: orderData.items,
          total: orderData.total,
          status: 'pending',
          paymentMethod: orderData.paymentMethod,
          createdAt: new Date(),
        };
        
        setOrders(prev => [newOrder, ...prev]);
        clearCart();
        resolve(newOrder.id);
      }, 1000);
    });
  };

  const getOrder = (id: string) => {
    return orders.find(order => order.id === id);
  };

  return (
    <OrderContext.Provider value={{ orders, createOrder, getOrder }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const context = useContext(OrderContext);
  if (!context) throw new Error('useOrder must be used within OrderProvider');
  return context;
}