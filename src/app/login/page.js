'use client';
import { useState, Suspense } from 'react'; // Suspense ইমপোর্ট করতে হতে পারে Next.js ভার্সন অনুযায়ী
import { useRouter, useSearchParams } from 'next/navigation'; // useSearchParams ইমপোর্ট করুন
import toast from 'react-hot-toast';

// মেইন কম্পোনেন্ট এর ভেতর useSearchParams ব্যবহার করলে সাসপেন্স বাউন্ডারি লাগে
function LoginForm() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const router = useRouter();
  const searchParams = useSearchParams(); // প্যারামিটার পড়ার জন্য হুক
  
  // URL থেকে রিডাইরেক্ট পাথ নেওয়া হচ্ছে। যদি না থাকে তবে ডিফল্ট '/items'
  const redirectUrl = searchParams.get('redirect') || '/';

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      toast.success('Login Successful!');
      
      // 🔴 আগে ছিল: router.push('/items');
      // 🟢 এখন ডাইনামিক হবে:
      router.push(redirectUrl); 
      
      router.refresh();
    } else {
      toast.error('Invalid Credentials');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 bg-white p-8 rounded shadow">
      <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>
      <p className="text-sm text-center bg-yellow-100 p-2 mb-4 rounded">Use: admin@example.com / 123456</p>
      <form onSubmit={handleLogin} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border rounded"
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 border rounded"
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          required
        />
        <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Login</button>
      </form>
    </div>
  );
}

// Next.js এ useSearchParams ব্যবহার করলে Suspense দিয়ে র‍্যাপ করা ভালো প্র্যাকটিস
export default function LoginPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoginForm />
    </Suspense>
  );
}