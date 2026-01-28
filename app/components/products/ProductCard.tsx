'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/app/context/CartContext';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
    category: string;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
      <Link href={`/product/${product.id}`}>
        <div className="relative h-64 w-full">
          <Image
             src={product.image || '/images/image/iii.jpg'}
             alt={product.name}
             fill
            className="object-cover"
          />
        </div>
      </Link>
      <div className="p-6">
        <h3 className="text-xl font-semibold">{product.name}</h3>
        <div className="flex items-center justify-between mt-4">
          <span className="text-2xl font-bold text-pink-600">
            {product.price} ETB
          </span>
          <button
            onClick={handleAddToCart}
            className="bg-pink-600 text-white p-3 rounded-full hover:bg-pink-700 transition"
          >
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
