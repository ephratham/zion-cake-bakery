'use client';
import { useCart } from '@/app/context/CartContext';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function CartPage() {
  const { items, total, removeItem, updateQuantity, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <ShoppingBag className="h-24 w-24 text-gray-300 mx-auto mb-6" />
        <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
        <p className="text-gray-600 mb-8">Add some delicious cakes!</p>
        <Link
          href="/menu"
          className="bg-pink-600 text-white px-8 py-3 rounded-full font-semibold inline-block"
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>
      
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow p-6 mb-4 flex items-center">
              <div className="relative h-24 w-24 rounded-lg overflow-hidden mr-6">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
              
              <div className="flex-grow">
                <h3 className="text-xl font-semibold">{item.name}</h3>
                <p className="text-pink-600 font-bold text-lg">{item.price} ETB</p>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center border rounded-lg">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-2 hover:bg-gray-100"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="px-4">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-2 hover:bg-gray-100"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-500 hover:text-red-700 p-2"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
          
          <button
            onClick={clearCart}
            className="text-red-600 hover:text-red-800 font-medium mt-4"
          >
            Clear Cart
          </button>
        </div>
        
        <div className="bg-white rounded-xl shadow p-6 h-fit">
          <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
          
          <div className="space-y-4 mb-6">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{total} ETB</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery</span>
              <span>{total > 500 ? 'Free' : '50 ETB'}</span>
            </div>
            <div className="border-t pt-4 flex justify-between text-xl font-bold">
              <span>Total</span>
              <span>{total > 500 ? total : total + 50} ETB</span>
            </div>
          </div>
          
          <Link
            href="/checkout"
            className="bg-pink-600 text-white w-full py-3 rounded-lg font-semibold text-center block hover:bg-pink-700 transition"
          >
            Proceed to Checkout
          </Link>
          
          <p className="text-gray-500 text-sm mt-4">
            Free delivery on orders over 500 ETB
          </p>
        </div>
      </div>
    </div>
  );
}