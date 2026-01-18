'use client'; 
import { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

// মেইন লজিক কম্পোনেন্ট
function ProductList() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('search') || ''; // URL থেকে সার্চ কিওয়ার্ড নেওয়া

  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // ১. API থেকে ডাটা আনা
  useEffect(() => {
    fetch('/api/items')
      .then((res) => res.json())
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // ২. ফিল্টারিং লজিক (Search Query চেঞ্জ হলে কল হবে)
  useEffect(() => {
    if (items.length > 0) {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        
        const filtered = items.filter((item) => {
          // নাম চেক
          const nameMatch = item.name.toLowerCase().includes(query);
          // ডেসক্রিপশন চেক
          const descMatch = item.description?.toLowerCase().includes(query);
          // ক্যাটাগরি চেক (✅ New Logic)
          const catMatch = item.category?.toLowerCase().includes(query);

          // যেকোনো একটার সাথে মিললেই হবে
          return nameMatch || descMatch || catMatch; 
        });
        setFilteredItems(filtered);
      } else {
        // সার্চ না থাকলে সব আইটেম দেখাবে
        setFilteredItems(items);
      }
    }
  }, [searchQuery, items]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-6">
        
        {/* Page Header */}
        <div className="text-center mb-12">
          {searchQuery ? (
             <h1 className="text-3xl font-bold text-slate-900 mb-4">
               Search Results for: <span className="text-blue-600">"{searchQuery}"</span>
             </h1>
          ) : (
            <h1 className="text-4xl font-extrabold text-slate-900 mb-4">
              Our <span className="text-blue-600">Products</span>
            </h1>
          )}
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            {filteredItems.length} product(s) found. Explore our exclusive collection.
          </p>
        </div>

        {/* Product Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div 
                key={item.id} 
                className="group bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col"
              >
                {/* Image Section */}
                <div className="relative h-64 overflow-hidden bg-gray-100 p-4 flex items-center justify-center">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="h-full w-auto object-contain transform group-hover:scale-110 transition-transform duration-500 mix-blend-multiply" 
                  />
                  {/* Category Badge */}
                  {item.category && (
                    <div className="absolute top-4 right-4 bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                      {item.category}
                    </div>
                  )}
                </div>

                {/* Content Section */}
                <div className="p-6 flex flex-col flex-grow">
                  <h2 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
                    {item.name}
                  </h2>
                  <p className="text-slate-500 text-sm mb-6 flex-grow leading-relaxed">
                    {item.description.length > 80 
                      ? item.description.substring(0, 80) + '...' 
                      : item.description}
                  </p>
                  
                  {/* Price & Action */}
                  <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-100">
                    <div>
                      <span className="text-xs text-slate-400 font-medium uppercase">Price</span>
                      <div className="text-2xl font-bold text-blue-600">${item.price}</div>
                    </div>
                    <Link 
                      href={`/items/${item.id}`} 
                      className="bg-slate-900 hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-md flex items-center gap-2"
                    >
                      View Details 
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty Search State */
          <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-100 max-w-2xl mx-auto">
             <div className="text-6xl mb-4">🔍</div>
             <h3 className="text-2xl font-bold text-slate-800 mb-2">No Products Found</h3>
             <p className="text-gray-500 mb-6">
               We couldn't find any products matching <strong>"{searchQuery}"</strong>.
             </p>
             <Link href="/items" className="text-blue-600 font-bold hover:underline bg-blue-50 px-6 py-2 rounded-full">
               Clear Search & Show All
             </Link>
          </div>
        )}
      </div>
    </div>
  );
}

// Suspense Wrapper (Next.js client search requirement)
export default function ItemsPage() {
  return (
    <Suspense fallback={<div className="text-center py-20">Loading products...</div>}>
      <ProductList />
    </Suspense>
  );
}