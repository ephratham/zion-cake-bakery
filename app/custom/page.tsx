'use client';
import { useState } from 'react';
import { Cake, Palette, MessageSquare, Calendar, Users, Upload } from 'lucide-react';

export default function CustomPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    eventDate: '',
    guests: '10-20',
    cakeSize: 'medium',
    flavor: 'chocolate',
    design: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Custom cake request sent! We will contact you within 24 hours.');
  };

  const cakeSizes = [
    { id: 'small', name: 'Small (6-8 servings)', price: '500-800 ETB' },
    { id: 'medium', name: 'Medium (12-16 servings)', price: '900-1200 ETB' },
    { id: 'large', name: 'Large (20-25 servings)', price: '1500-2000 ETB' },
    { id: 'xlarge', name: 'Extra Large (30+ servings)', price: '2500+ ETB' },
  ];

  const flavors = [
    'Chocolate', 'Vanilla', 'Red Velvet', 'Carrot', 'Lemon', 'Coffee', 'Strawberry'
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <Cake className="h-16 w-16 text-pink-600 mx-auto mb-6" />
        <h1 className="text-4xl font-bold mb-4">Design Your Dream Cake</h1>
        <p className="text-gray-600 text-lg max-w-3xl mx-auto">
          Create a custom cake for your special occasion. Tell us your vision and we'll bring it to life!
        </p>
      </div>

      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Column - Customer Details */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow p-8">
              <h2 className="text-2xl font-bold mb-6">Your Details</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block mb-2 font-medium">Full Name *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({...form, name: e.target.value})}
                    className="w-full p-3 border rounded-lg"
                    required
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">Email *</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({...form, email: e.target.value})}
                    className="w-full p-3 border rounded-lg"
                    required
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">Phone Number *</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({...form, phone: e.target.value})}
                    className="w-full p-3 border rounded-lg"
                    required
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">Event Date *</label>
                  <input
                    type="date"
                    value={form.eventDate}
                    onChange={(e) => setForm({...form, eventDate: e.target.value})}
                    className="w-full p-3 border rounded-lg"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow p-8">
              <h2 className="text-2xl font-bold mb-6">Cake Specifications</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block mb-2 font-medium">Number of Guests</label>
                  <select
                    value={form.guests}
                    onChange={(e) => setForm({...form, guests: e.target.value})}
                    className="w-full p-3 border rounded-lg"
                  >
                    <option value="10-20">10-20 people</option>
                    <option value="20-30">20-30 people</option>
                    <option value="30-50">30-50 people</option>
                    <option value="50+">50+ people</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-2 font-medium">Cake Size</label>
                  <div className="grid grid-cols-2 gap-4">
                    {cakeSizes.map((size) => (
                      <label
                        key={size.id}
                        className={`p-4 border-2 rounded-lg cursor-pointer ${
                          form.cakeSize === size.id ? 'border-pink-500 bg-pink-50' : 'border-gray-200'
                        }`}
                      >
                        <input
                          type="radio"
                          name="cakeSize"
                          value={size.id}
                          checked={form.cakeSize === size.id}
                          onChange={(e) => setForm({...form, cakeSize: e.target.value})}
                          className="hidden"
                        />
                        <p className="font-semibold">{size.name}</p>
                        <p className="text-pink-600 text-sm">{size.price}</p>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block mb-2 font-medium">Flavor</label>
                  <select
                    value={form.flavor}
                    onChange={(e) => setForm({...form, flavor: e.target.value})}
                    className="w-full p-3 border rounded-lg"
                  >
                    {flavors.map((flavor) => (
                      <option key={flavor} value={flavor.toLowerCase()}>
                        {flavor}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Design Details */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <Palette className="h-6 w-6 mr-3 text-pink-600" />
                Design Details
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block mb-2 font-medium">
                    Describe Your Design Idea *
                  </label>
                  <textarea
                    value={form.design}
                    onChange={(e) => setForm({...form, design: e.target.value})}
                    className="w-full p-3 border rounded-lg"
                    rows={4}
                    placeholder="Describe colors, theme, decorations, text to write on cake..."
                    required
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">Reference Images</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                    <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">Upload photos for reference</p>
                    <p className="text-gray-400 text-sm mt-2">Max 5 images, 5MB each</p>
                    <input
                      type="file"
                      multiple
                      className="hidden"
                      id="imageUpload"
                    />
                    <label
                      htmlFor="imageUpload"
                      className="inline-block mt-4 bg-pink-600 text-white px-6 py-2 rounded-lg cursor-pointer"
                    >
                      Choose Files
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block mb-2 font-medium flex items-center">
                    <MessageSquare className="h-5 w-5 mr-2 text-pink-600" />
                    Additional Message
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({...form, message: e.target.value})}
                    className="w-full p-3 border rounded-lg"
                    rows={3}
                    placeholder="Any special dietary requirements, allergies, or other details..."
                  />
                </div>
              </div>
            </div>

            <div className="bg-pink-50 rounded-2xl p-8">
              <h3 className="font-bold text-pink-800 mb-4">What Happens Next?</h3>
              <ol className="space-y-4 text-pink-700">
                <li className="flex items-start">
                  <div className="bg-pink-100 px-3 py-1 rounded-full mr-4 font-bold">1</div>
                  <div>
                    <p className="font-semibold">Submit Request</p>
                    <p className="text-sm">We review your design within 24 hours</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-pink-100 px-3 py-1 rounded-full mr-4 font-bold">2</div>
                  <div>
                    <p className="font-semibold">Design Consultation</p>
                    <p className="text-sm">We call to discuss details and pricing</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-pink-100 px-3 py-1 rounded-full mr-4 font-bold">3</div>
                  <div>
                    <p className="font-semibold">Cake Creation</p>
                    <p className="text-sm">Our bakers create your custom cake</p>
                  </div>
                </li>
              </ol>
            </div>

            <button
              type="submit"
              className="bg-pink-600 text-white w-full py-4 rounded-xl font-bold text-lg hover:bg-pink-700 transition"
            >
              Submit Custom Cake Request
            </button>

            <p className="text-gray-500 text-sm text-center">
              Need immediate help? Call us: <strong>+251 912 345 678</strong>
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}