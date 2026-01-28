'use client';
import { useState } from 'react';
import { useCart } from '@/app/context/CartContext';
import { ArrowLeft, CreditCard, Wallet, Banknote, Phone, QrCode } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    note: '',
    paymentMethod: 'cash',
  });

  const deliveryFee = total > 500 ? 0 : 50;
  const finalTotal = total + deliveryFee;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate API call
    setTimeout(() => {
      toast.success(`Order placed successfully! We'll call you at ${form.phone}`);
      clearCart();
      setIsProcessing(false);
      window.location.href = '/order-confirmation';
    }, 1500);
  };

  const paymentMethods = [
    {
      id: 'cash',
      name: 'Cash on Delivery',
      icon: <Wallet className="h-5 w-5" />,
      description: 'Pay when you receive'
    },
    {
      id: 'telebirr',
      name: 'Telebirr',
      icon: <Phone className="h-5 w-5" />,
      description: 'Mobile money payment'
    },
    {
      id: 'cbe',
      name: 'CBE Birr',
      icon: <Banknote className="h-5 w-5" />,
      description: 'CBE mobile banking'
    },
    {
      id: 'bank',
      name: 'Bank Transfer',
      icon: <CreditCard className="h-5 w-5" />,
      description: 'Direct bank transfer'
    },
  ];

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
        <Link href="/menu" className="text-pink-600 hover:underline">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <Link href="/cart" className="text-pink-600 flex items-center mb-8">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Back to Cart
      </Link>

      <h1 className="text-4xl font-bold mb-8">Checkout & Payment</h1>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Order Summary */}
        <div>
          <div className="bg-white rounded-2xl shadow p-6 mb-6">
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-bold">{item.price * item.quantity} ETB</p>
                </div>
              ))}
            </div>
            <div className="border-t pt-4 space-y-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{total} ETB</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span>{deliveryFee === 0 ? 'FREE' : `${deliveryFee} ETB`}</span>
              </div>
              <div className="flex justify-between text-xl font-bold border-t pt-4">
                <span>Total</span>
                <span>{finalTotal} ETB</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
            <h3 className="font-bold text-blue-800 mb-4">Payment Instructions</h3>
            <ul className="space-y-3 text-blue-700">
              <li className="flex items-start">
                <div className="bg-blue-100 p-1 rounded mr-3 mt-1">1</div>
                <span>Select payment method</span>
              </li>
              <li className="flex items-start">
                <div className="bg-blue-100 p-1 rounded mr-3 mt-1">2</div>
                <span>Fill delivery details</span>
              </li>
              <li className="flex items-start">
                <div className="bg-blue-100 p-1 rounded mr-3 mt-1">3</div>
                <span>Place order</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Payment Form */}
        <div>
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Delivery Details */}
            <div className="bg-white rounded-2xl shadow p-8">
              <h2 className="text-2xl font-bold mb-6">Delivery Details</h2>
              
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
                  <label className="block mb-2 font-medium">Phone Number *</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({...form, phone: e.target.value})}
                    className="w-full p-3 border rounded-lg"
                    required
                    placeholder="+251"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">Delivery Address *</label>
                  <textarea
                    value={form.address}
                    onChange={(e) => setForm({...form, address: e.target.value})}
                    className="w-full p-3 border rounded-lg"
                    rows={3}
                    required
                    placeholder="Street, Area, City"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">Order Notes (Optional)</label>
                  <textarea
                    value={form.note}
                    onChange={(e) => setForm({...form, note: e.target.value})}
                    className="w-full p-3 border rounded-lg"
                    rows={2}
                    placeholder="Special instructions"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-2xl shadow p-8">
              <h2 className="text-2xl font-bold mb-6">Select Payment Method</h2>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                {paymentMethods.map((method) => (
                  <label
                    key={method.id}
                    className={`flex flex-col items-center p-4 border-2 rounded-xl cursor-pointer ${
                      form.paymentMethod === method.id
                        ? 'border-pink-500 bg-pink-50'
                        : 'border-gray-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.id}
                      checked={form.paymentMethod === method.id}
                      onChange={(e) => setForm({...form, paymentMethod: e.target.value})}
                      className="hidden"
                    />
                    <div className="text-pink-600 mb-3">
                      {method.icon}
                    </div>
                    <span className="font-semibold text-center">{method.name}</span>
                    <span className="text-sm text-gray-500 text-center mt-2">
                      {method.description}
                    </span>
                  </label>
                ))}
              </div>

              {/* Payment Details */}
              {form.paymentMethod === 'telebirr' && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                  <p className="font-bold text-yellow-800 mb-2">Telebirr Payment:</p>
                  <p className="text-yellow-700">Send to: <strong>251912345678</strong></p>
                </div>
              )}

              {form.paymentMethod === 'cbe' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                  <p className="font-bold text-green-800 mb-2">CBE Birr Payment:</p>
                  <p className="text-green-700">Account: <strong>10003456789</strong></p>
                </div>
              )}

              {form.paymentMethod === 'bank' && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <p className="font-bold text-blue-800 mb-2">Bank Transfer:</p>
                  <p className="text-blue-700">Bank: CBE</p>
                  <p className="text-blue-700">Account: 1000123456789</p>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isProcessing}
              className="bg-pink-600 text-white w-full py-4 rounded-xl font-bold text-lg hover:bg-pink-700 transition disabled:opacity-50"
            >
              {isProcessing ? 'Processing...' : `Place Order - ${finalTotal} ETB`}
            </button>

            <p className="text-gray-500 text-sm text-center">
              By placing order, you agree to our terms
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}