import './globals.css';
import { Toaster } from 'react-hot-toast';
import Navbar from '@/components/Navbar';
import Link from 'next/link';

// 1. Social Icons Imports (X আইকনটি fa6 থেকে আনা হয়েছে)
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6'; 

export const metadata = {
  title: 'NexTech | Premium Gadget Shop',
  description: 'Best online tech shop for gadgets and accessories.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-gray-50 font-sans text-slate-900">
        <Toaster position="top-center" />
        
        {/* Navbar */}
        <Navbar />

        {/* Main Content */}
        <main className="flex-grow">
          {children}
        </main>

        {/* Modern Footer */}
        <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800 mt-auto">
          <div className="container mx-auto px-6">
            
            {/* Top Section: Newsletter & Brand */}
            <div className="flex flex-col md:flex-row justify-between items-center border-b border-slate-800 pb-12 mb-12 gap-6">
              <div className="text-center md:text-left">
                <h2 className="text-2xl font-bold text-white">Join the <span className="text-blue-500">NexTech</span> Revolution</h2>
                <p className="text-sm text-slate-400 mt-2">Subscribe to get special offers, free giveaways, and deals.</p>
              </div>
              <div className="flex w-full md:w-auto gap-2">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-slate-900 border border-slate-700 text-white px-4 py-3 rounded-lg w-full md:w-80 focus:outline-none focus:border-blue-500 transition"
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold transition shadow-lg shadow-blue-900/20">
                  Join
                </button>
              </div>
            </div>

            {/* Middle Section: Links Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
              
              {/* Col 1: Brand Info */}
              <div className="space-y-4">
                <Link href="/" className="text-3xl font-extrabold text-white tracking-tight">
                  Nex<span className="text-blue-500">Tech</span>
                </Link>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Your premium destination for cutting-edge electronics. We bring the future of technology directly to your doorstep with authentic products and warranty.
                </p>
                
                {/* 2. Social Icons Updated with X Icon */}
                <div className="flex gap-4 pt-2">
                  {/* Facebook */}
                  <a href="#" className="bg-slate-900 w-10 h-10 flex items-center justify-center rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 border border-slate-800 group">
                    <FaFacebookF className="text-lg group-hover:scale-110 transition-transform" />
                  </a>
                  
                  {/* X (Formerly Twitter) */}
                  <a href="#" className="bg-slate-900 w-10 h-10 flex items-center justify-center rounded-full hover:bg-black hover:text-white hover:border-slate-600 transition-all duration-300 border border-slate-800 group">
                    <FaXTwitter className="text-lg group-hover:scale-110 transition-transform" />
                  </a>
                  
                  {/* Instagram */}
                  <a href="#" className="bg-slate-900 w-10 h-10 flex items-center justify-center rounded-full hover:bg-pink-600 hover:text-white transition-all duration-300 border border-slate-800 group">
                    <FaInstagram className="text-lg group-hover:scale-110 transition-transform" />
                  </a>
                  
                  {/* LinkedIn */}
                  <a href="#" className="bg-slate-900 w-10 h-10 flex items-center justify-center rounded-full hover:bg-blue-700 hover:text-white transition-all duration-300 border border-slate-800 group">
                    <FaLinkedinIn className="text-lg group-hover:scale-110 transition-transform" />
                  </a>
                </div>
              </div>

              {/* Col 2: Shop */}
              <div>
                <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Shop</h3>
                <ul className="space-y-3 text-sm">
                  <li><Link href="/items" className="hover:text-blue-400 transition">All Products</Link></li>
                  <li><Link href="/items" className="hover:text-blue-400 transition">New Arrivals</Link></li>
                  <li><Link href="/items" className="hover:text-blue-400 transition">Best Sellers</Link></li>
                  <li><Link href="/items" className="hover:text-blue-400 transition">Discounts</Link></li>
                </ul>
              </div>

              {/* Col 3: Support */}
              <div>
                <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Support</h3>
                <ul className="space-y-3 text-sm">
                  <li><Link href="/login" className="hover:text-blue-400 transition">My Account</Link></li>
                  <li><a href="#" className="hover:text-blue-400 transition">Order Tracking</a></li>
                  <li><a href="#" className="hover:text-blue-400 transition">Terms & Conditions</a></li>
                  <li><a href="#" className="hover:text-blue-400 transition">Privacy Policy</a></li>
                </ul>
              </div>

              {/* Col 4: Contact */}
              <div>
                <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact Us</h3>
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <span className="text-blue-500 mt-1">📍</span>
                    <p>Level 4, Tech Plaza, <br/>Gulshan-1, Dhaka-1212</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-blue-500">✉️</span>
                    <p>support@nextech.com</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-blue-500">📞</span>
                    <p>+880 1700 000 000</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Section: Copyright */}
            <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
              <p>&copy; {new Date().getFullYear()} NexTech. All rights reserved.</p>
              <div className="flex gap-4 mt-4 md:mt-0">
                <span>Secure Payments:</span>
                <span className="text-white font-semibold">VISA</span>
                <span className="text-white font-semibold">MasterCard</span>
                <span className="text-white font-semibold">bKash</span>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}