'use client';
import { useEffect, useState } from 'react';
import { CheckCircle, Printer, Download, Home } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function OrderConfirmationPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('id') || 'ORD-123456';
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    // Mock order data
    setOrder({
      id: orderId,
      customerName: 'John Doe',
      phone: '+251 912 345 678',
      address: 'Bole, Addis Ababa',
      total: 1250,
      items: [
        { name: 'Chocolate Cake', quantity: 1, price: 850 },
        { name: 'Cupcakes', quantity: 6, price: 400 },
      ],
      paymentMethod: 'cash',
      estimatedDelivery: '2-3 hours',
    });
  }, [orderId]);

  const printReceipt = () => {
    window.print();
  };

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <div className="h-8 w-8 border-2 border-pink-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p>Loading order details...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      {/* Success Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full text-green-600 mb-6">
          <CheckCircle className="h-10 w-10" />
        </div>
        <h1 className="text-4xl font-bold mb-4">Order Confirmed!</h1>
        <p className="text-gray-600 text-lg">
          Thank you for your order. We'll contact you soon.
        </p>
        <p className="text-gray-500">Order ID: {order.id}</p>
      </div>

      {/* Order Summary */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <h2 className="text-2xl font-bold mb-6">Order Details</h2>
        
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-gray-500 text-sm">Customer Name</p>
              <p className="font-semibold">{order.customerName}</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Phone Number</p>
              <p className="font-semibold">{order.phone}</p>
            </div>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Delivery Address</p>
            <p className="font-semibold">{order.address}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-gray-500 text-sm">Payment Method</p>
              <p className="font-semibold capitalize">{order.paymentMethod}</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Estimated Delivery</p>
              <p className="font-semibold">{order.estimatedDelivery}</p>
            </div>
          </div>

          {/* Order Items */}
          <div className="border-t pt-6">
            <h3 className="font-bold mb-4">Order Items</h3>
            <div className="space-y-3">
              {order.items.map((item: any, index: number) => (
                <div key={index} className="flex justify-between">
                  <span>{item.name} × {item.quantity}</span>
                  <span>{item.price} ETB</span>
                </div>
              ))}
            </div>
            <div className="border-t pt-4 flex justify-between text-xl font-bold">
              <span>Total Amount</span>
              <span>{order.total} ETB</span>
            </div>
          </div>
        </div>
      </div>

      {/* Next Steps */}
      <div className="bg-blue-50 rounded-2xl p-8 mb-8">
        <h3 className="font-bold text-blue-800 mb-4">What Happens Next?</h3>
        <ol className="space-y-4 text-blue-700">
          <li className="flex items-start">
            <div className="bg-blue-100 px-3 py-1 rounded-full mr-4 font-bold">1</div>
            <div>
              <p className="font-semibold">Order Confirmation</p>
              <p className="text-sm">We'll call you within 15 minutes to confirm details</p>
            </div>
          </li>
          <li className="flex items-start">
            <div className="bg-blue-100 px-3 py-1 rounded-full mr-4 font-bold">2</div>
            <div>
              <p className="font-semibold">Cake Preparation</p>
              <p className="text-sm">Our bakers start preparing your order immediately</p>
            </div>
          </li>
          <li className="flex items-start">
            <div className="bg-blue-100 px-3 py-1 rounded-full mr-4 font-bold">3</div>
            <div>
              <p className="font-semibold">Delivery</p>
              <p className="text-sm">Your order will be delivered in {order.estimatedDelivery}</p>
            </div>
          </li>
        </ol>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={printReceipt}
          className="bg-white border-2 border-pink-600 text-pink-600 px-8 py-3 rounded-full font-semibold flex items-center justify-center hover:bg-pink-50 transition"
        >
          <Printer className="h-5 w-5 mr-2" />
          Print Receipt
        </button>
        <button className="bg-white border-2 border-gray-600 text-gray-600 px-8 py-3 rounded-full font-semibold flex items-center justify-center hover:bg-gray-50 transition">
          <Download className="h-5 w-5 mr-2" />
          Save PDF
        </button>
        <Link
          href="/"
          className="bg-pink-600 text-white px-8 py-3 rounded-full font-semibold flex items-center justify-center hover:bg-pink-700 transition"
        >
          <Home className="h-5 w-5 mr-2" />
          Back to Home
        </Link>
      </div>

      <p className="text-center text-gray-500 mt-8">
        Need help? Call us at <strong>+251 912 345 678</strong>
      </p>
    </div>
  );
}