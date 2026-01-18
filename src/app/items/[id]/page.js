'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation'; // Server Component এর params এর বদলে এটি ব্যবহার করুন
import Link from 'next/link';

export default function ItemDetails() {
  const params = useParams(); // URL থেকে ID নেওয়া
  const { id } = params;

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // API থেকে সব ডাটা আনছি যাতে লেটেস্ট আপডেট পাই
    fetch('/api/items')
      .then((res) => res.json())
      .then((data) => {
        // ID দিয়ে নির্দিষ্ট প্রোডাক্ট খোঁজা হচ্ছে
        const foundItem = data.find((i) => i.id == id);
        setItem(foundItem);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  // ১. লোডিং স্টেট
  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // ২. যদি প্রোডাক্ট না পাওয়া যায় (Error State)
  if (!item) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 text-center px-4">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Product Not Found</h2>
        <p className="text-gray-500 mb-8">The product you are looking for might have been removed or is unavailable.</p>
        <Link href="/items" className="bg-blue-600 text-white px-6 py-3 rounded-full font-bold hover:bg-blue-700 transition">
          Browse Other Products
        </Link>
      </div>
    );
  }

  // ৩. প্রোডাক্ট পাওয়া গেলে (Main UI)
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-6">
        
        {/* Breadcrumb Navigation */}
        <nav className="text-sm text-gray-500 mb-8 flex items-center gap-2">
          <Link href="/" className="hover:text-blue-600 transition">Home</Link>
          <span>/</span>
          <Link href="/items" className="hover:text-blue-600 transition">Shop</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">{item.name}</span>
        </nav>

        {/* Main Product Section - Two Column Grid */}
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0 md:gap-12">
            
            {/* Left Column: Product Image */}
            <div className="bg-gray-100 p-8 flex items-center justify-center relative group">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-auto max-h-[500px] object-contain mix-blend-multiply transform group-hover:scale-105 transition duration-500" 
              />
              <span className="absolute top-6 left-6 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                In Stock
              </span>
            </div>

            {/* Right Column: Product Details */}
            <div className="p-8 md:p-12 flex flex-col justify-center">
              
              {/* Category & Rating */}
              <div className="flex items-center gap-4 mb-4">
                {/* ক্যাটাগরি ডাইনামিক করা হলো */}
                <span className="text-blue-600 text-sm font-bold uppercase tracking-wider">
                    {item.category || 'Official Tech'}
                </span>
                <div className="flex text-yellow-400 text-sm">
                  {'★'.repeat(5)} <span className="text-gray-400 ml-2">(4.9/5 Reviews)</span>
                </div>
              </div>

              {/* Title & Description */}
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
                {item.name}
              </h1>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                {item.description}
              </p>

              {/* Price Section */}
              <div className="mb-8 p-4 bg-slate-50 rounded-xl border border-slate-100 inline-block w-full">
                <p className="text-gray-500 text-sm mb-1">Total Price (Incl. VAT)</p>
                <div className="flex items-end gap-3">
                  <span className="text-4xl font-bold text-blue-600">${item.price}</span>
                  <span className="text-lg text-gray-400 line-through mb-1">${(item.price * 1.2).toFixed(2)}</span>
                  <span className="text-green-600 text-sm font-bold mb-2 ml-auto">20% OFF Today</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition shadow-lg shadow-blue-200 flex justify-center items-center gap-2">
                  <span>🛒</span> Add to Cart
                </button>
                <Link href="/items" className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 px-8 py-4 rounded-xl font-bold text-lg transition flex justify-center items-center">
                  Back to Shop
                </Link>
              </div>

              {/* Extra Info (Delivery/Warranty) */}
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-500 border-t pt-6">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🚚</span> Free Delivery
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xl">🛡️</span> 1 Year Warranty
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xl">🔄</span> 7 Days Return
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xl">💳</span> Secure Payment
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}