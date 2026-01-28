import { Cake, Heart, Users, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-6">About Zion Cakes</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Since 2015, we've been baking happiness in Addis Ababa. 
          Every cake tells a story of love, tradition, and creativity.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <p className="text-gray-600 mb-4">
            Zion Cakes started in a small kitchen in Addis Ababa with a simple 
            mission: to create cakes that bring people together. What began as 
            a passion project has grown into Addis Ababa's favorite bakery.
          </p>
          <p className="text-gray-600">
            We use traditional Ethiopian baking techniques combined with 
            modern designs to create cakes that are both beautiful and delicious.
          </p>
        </div>
        <div className="bg-gray-200 h-96 rounded-3xl"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="text-center p-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 rounded-full text-pink-600 mb-4">
            <Heart className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Made with Love</h3>
          <p className="text-gray-600">Every cake is baked with passion and attention to detail.</p>
        </div>
        
        <div className="text-center p-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 rounded-full text-pink-600 mb-4">
            <Users className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Family Recipes</h3>
          <p className="text-gray-600">Traditional recipes passed down through generations.</p>
        </div>
        
        <div className="text-center p-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 rounded-full text-pink-600 mb-4">
            <Award className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Award Winning</h3>
          <p className="text-gray-600">Recognized as best bakery in Addis Ababa 2023.</p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-pink-50 to-orange-50 rounded-3xl p-8 text-center">
        <Cake className="h-16 w-16 text-pink-600 mx-auto mb-6" />
        <h2 className="text-3xl font-bold mb-4">Visit Our Bakery</h2>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Come visit us at our bakery in Addis Ababa. Smell the fresh 
          bread, taste our samples, and experience the Zion difference.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/contact" className="bg-pink-600 text-white px-8 py-3 rounded-full font-semibold">
            Get Directions
          </a>
          <a href="/menu" className="bg-white text-pink-600 px-8 py-3 rounded-full font-semibold border-2 border-pink-600">
            Order Online
          </a>
        </div>
      </div>
    </div>
  );
}