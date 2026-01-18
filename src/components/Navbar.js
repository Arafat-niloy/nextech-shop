"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function Navbar() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // --- লজিক (অপরিবর্তিত) ---
  useEffect(() => {
    const checkLogin = () => {
      const session = document.cookie.includes("user_session=true");
      setIsLoggedIn(session);
    };
    checkLogin();
    const interval = setInterval(checkLogin, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    document.cookie = "auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
    document.cookie = "user_session=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
    setIsLoggedIn(false);
    toast.success("Logged out successfully");
    router.push("/login");
    router.refresh();
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/items?search=${encodeURIComponent(searchQuery)}`);
      setIsMobileMenuOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <nav className="bg-slate-900/90 backdrop-blur-md text-white shadow-lg sticky top-0 z-50 border-b border-slate-800">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center gap-4">
        
        {/* 1. Brand Logo & Name */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-500"></div>
            <img 
              src="https://i.ibb.co.com/xtVc0zpc/Screenshot-2026-01-18-014726.png" 
              alt="NexTech Logo" 
              className="relative h-10 w-auto object-contain"
            />
          </div>
          <span className="text-2xl font-bold tracking-wide hidden sm:block bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">NexTech</span>
        </Link>

        {/* 2. Modern Search Bar (Desktop) */}
        <div className="hidden md:flex flex-1 max-w-lg mx-8">
          <form onSubmit={handleSearch} className="relative w-full group">
            
            {/* Search Icon (Left) */}
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-500 group-focus-within:text-blue-500 transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Input Field */}
            <input 
              type="text" 
              placeholder="Search for gadgets, laptops..." 
              className="block w-full pl-12 pr-12 py-3 bg-slate-800/50 border border-slate-700 rounded-full leading-5 placeholder-slate-500 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 focus:bg-slate-800 transition-all duration-300 shadow-inner sm:text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            {/* Action Button (Right Arrow) */}
            <button 
              type="submit" 
              className="absolute inset-y-0 right-1.5 my-1.5 px-3 bg-slate-700 hover:bg-blue-600 text-slate-300 hover:text-white rounded-full flex items-center justify-center transition-all duration-300 transform active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </form>
        </div>

        {/* 3. Desktop Menu Links */}
        <div className="hidden md:flex items-center space-x-8 flex-shrink-0 text-sm font-medium tracking-wide">
          <Link href="/" className="hover:text-blue-400 transition-colors relative group">
            Home
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full"></span>
          </Link>
          <Link href="/items" className="hover:text-blue-400 transition-colors relative group">
            Shop
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full"></span>
          </Link>
          <Link href="/dashboard/add" className="hover:text-blue-400 transition-colors relative group">
            Add Products
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full"></span>
          </Link>

          {isLoggedIn ? (
            <button onClick={handleLogout} className="bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500 hover:text-white px-5 py-2.5 rounded-full transition-all duration-300">
              Logout
            </button>
          ) : (
            <Link href="/login" className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-full transition-all duration-300 shadow-lg shadow-blue-900/20">
              Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 rounded-lg text-slate-300 hover:bg-slate-800 transition focus:outline-none" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
             <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
             <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          )}
        </button>
      </div>

      {/* 4. Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-900/95 backdrop-blur-xl border-t border-slate-800 absolute w-full left-0 animate-fadeIn shadow-2xl">
          <div className="p-4 space-y-4">
            
            {/* Mobile Search Bar */}
            <form onSubmit={handleSearch} className="relative">
              <input 
                type="text" 
                placeholder="Search products..." 
                className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <span className="absolute left-3 top-3.5 text-slate-400">🔍</span>
            </form>

            <div className="flex flex-col space-y-2">
              <Link href="/" className="block px-4 py-2 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white transition">Home</Link>
              <Link href="/items" className="block px-4 py-2 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white transition">Shop</Link>
              <Link href="/dashboard/add" className="block px-4 py-2 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white transition">Add Products</Link>
            </div>
            
            <div className="pt-2 border-t border-slate-800">
              {isLoggedIn ? (
                  <button onClick={handleLogout} className="w-full text-center bg-red-500/10 text-red-400 py-3 rounded-lg font-bold hover:bg-red-500 hover:text-white transition">Logout</button>
              ) : (
                  <Link href="/login" className="block w-full text-center bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-500 transition">Login</Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}