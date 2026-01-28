'use client';
import { useState } from 'react';
import ProductCard from '@/app/components/products/ProductCard';

export default function MenuPage() {
  const [products] = useState([
    {
      id: '1',
      name: 'Chocolate Fudge Cake',
      price: 850,
      image: '/images/image/iiii.jpg',
      category: 'Chocolate'
    },
    {
      id: '2',
      name: 'Vanilla Dream Cake',
      price: 750,
      image: '/images/image/iii.jpg',
      category: 'Vanilla'
    },
    {
      id: '3',
      name: 'Red Velvet Special',
      price: 950,
      image: '/images/image/cak.jpg',
      category: 'Special'
    },
    {
      id: '4',
      name: 'Birthday Celebration',
      price: 1200,
      image: '/images/image/iim.jpg',
      category: 'Birthday'
    },
    {
      id: '5',
      name: 'Wedding Cake',
      price: 2500,
      image: '/images/image/iimm.jpg',
      category: 'Wedding'
    },
    {
      id: '6',
      name: 'Cupcake Box',
      price: 450,
      image: '/images/image/im.jpg',
      category: 'Cupcakes'
    },

      {
      id: '7',
      name: 'Cupcake Box',
      price: 450,
      image: '/images/image/mii.jpg',
      category: 'Cupcakes'
    },
      {
      id: '8',
      name: 'Cupcake Box',
      price: 450,
      image: '/images/image/imm.jpg',
      category: 'Cupcakes'
    },
      {
      id: '9',
      name: 'Cupcake Box',
      price: 450,
      image: '/images/image/miil.jpg',
      category: 'Cupcakes'
    },
      {
      id: '10',
      name: 'Cupcake Box',
      price: 450,
      image: '/images/image/OIP.jpg',
      category: 'Cupcakes'
    },
      {
      id: '11',
      name: 'Cupcake Box',
      price: 450,
      image: '/images/image/mili.jpg',
      category: 'Cupcakes'
    },
      {
      id: '12',
      name: 'Cupcake Box',
      price: 450,
      image: '/images/image/cak.jpg',
      category: 'Cupcakes'
    },
      {
      id: '13',
      name: 'Cupcake Box',
      price: 450,
      image: '/images/image/iimm.jpg',
      category: 'Cupcakes'
    },
      {
      id: '14',
      name: 'Cupcake Box',
      price: 450,
      image: '/images/image/OIP.jpg',
      category: 'Cupcakes'
    },
      {
      id: '15',
      name: 'Cupcake Box',
      price: 450,
      image: '/images/image/mili.jpg',
      category: 'Cupcakes'
    },
  ]);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Our Menu</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}