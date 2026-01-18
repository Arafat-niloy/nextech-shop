import { NextResponse } from 'next/server';

// এটি আমাদের "Mock Database"
let items = [
  {
    id: 1,
    name: 'Wireless Headphones',
    category: 'Headphones', // ✅ Category Added
    description: 'Premium noise-canceling headphones with 40h battery life.',
    price: 199,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Smart Watch Series 7',
    category: 'Wearables', // ✅ Category Added
    description: 'Track your fitness and notifications on the go.',
    price: 299,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Gaming Laptop',
    category: 'Laptops', // ✅ Category Added
    description: 'High performance laptop for gaming and work.',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1000&auto=format&fit=crop',
  }
];

export async function GET() {
  return NextResponse.json(items);
}

export async function POST(request) {
  const data = await request.json();
  
  const newItem = {
    id: items.length + 1,
    ...data, // ফ্রন্টএন্ড থেকে আসা category সহ সব ডাটা এখানে ঢুকবে
  };

  items.push(newItem);

  return NextResponse.json({ message: 'Item added successfully', item: newItem }, { status: 201 });
}