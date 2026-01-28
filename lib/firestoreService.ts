import { db } from './firebase';

// Mock data if Firebase not available
const mockProducts = [
  {
    id: '1',
    name: 'Chocolate Fudge Cake',
    price: 850,
    image: '/images/iiii.jpg',
    category: 'Chocolate',
    description: 'Rich chocolate cake with fudge frosting'
  },
  {
    id: '2',
    name: 'Vanilla Dream Cake',
    price: 750,
    image: '/images/iiii.jpg',
    category: 'Vanilla',
    description: 'Classic vanilla cake with buttercream'
  },
  {
    id: '3',
    name: 'Red Velvet Special',
    price: 950,
    image: '/images/iiii.jpg',
    category: 'Special',
    description: 'Luxurious red velvet with cream cheese'
  },
];

export const getProducts = async () => {
  // Return mock data for now
  return mockProducts;
};

// Other functions return empty for now
export const getProduct = async () => null;
export const createOrder = async () => 'mock-order-id';
export const getUserOrders = async () => [];
export const addProduct = async () => 'mock-id';
export const updateProduct = async () => {};
export const deleteProduct = async () => {};