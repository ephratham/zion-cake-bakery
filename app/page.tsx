'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Star, Truck, Shield, Gift } from 'lucide-react';
import ProductCard from '@/app/components/products/ProductCard';

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data for now
    const mockProducts = [
      {
        id: '1',
        name: 'Chocolate Fudge Cake',
        price: 850,
        image: '/images/image/cak.jpg',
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
        name: 'Red Velvet Cake',
        price: 900,
        image: '/images/image/iimm.jpg',
        category: 'Special'
      },
    ];
    
    setTimeout(() => {
      setFeaturedProducts(mockProducts);
      setLoading(false);
    }, 1000);
  }, []);

  const features = [
    {
      icon: <Truck className="h-8 w-8" />,
      title: 'Free Delivery',
      description: 'Within Addis Ababa',
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Quality Guarantee',
      description: 'Fresh ingredients',
    },
    {
      icon: <Gift className="h-8 w-8" />,
      title: 'Custom Cakes',
      description: 'Personalized designs',
    },
    {
      icon: <Star className="h-8 w-8" />,
      title: '5-Star Reviews',
      description: 'Loved by customers',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-pink-50 to-orange-50 py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Sweet Moments
                <span className="block text-pink-600">Baked with Love</span>
              </h1>
              <p className="text-gray-600 mb-8">
                Addis Ababa's favorite bakery for custom cakes and pastries.
              </p>
              <div className="flex gap-4">
                <Link
                  href="/menu"
                  className="bg-pink-600 text-white px-8 py-3 rounded-full font-semibold"
                >
                  Order Now
                </Link>
                <Link
                  href="/custom"
                  className="bg-white text-pink-600 px-8 py-3 rounded-full font-semibold border-2 border-pink-600"
                >
                  Custom Cake
                </Link>
              </div>
            </div>
            <div className="relative h-96">
              <div className="bg-gray-200 rounded-3xl w-full h-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
<section className="py-16 bg-gray-50">
  <div className="container mx-auto px-4">
    <div className="flex justify-between items-center mb-12">
      <h2 className="text-3xl font-bold">Featured Cakes</h2>
      <Link href="/menu" className="text-pink-600 font-semibold">
        View All
      </Link>
    </div>

    {loading ? (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-2xl shadow-lg p-4">
            <div className="h-48 bg-gray-200 rounded-xl animate-pulse mb-4" />
            <div className="h-4 bg-gray-200 rounded animate-pulse mb-2" />
            <div className="h-4 bg-gray-200 rounded animate-pulse w-2/3" />
          </div>
        ))}
      </div>
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredProducts.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
          />
        ))}
      </div>
    )}
  </div>
</section>

      {/* CTA */}
      <section className="py-16 bg-pink-600 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Order Your Cake?
          </h2>
          <Link
            href="/menu"
            className="bg-white text-pink-600 px-8 py-3 rounded-full font-semibold inline-block"
          >
            Browse Menu
          </Link>
        </div>
      </section>
    </>
  );
}