'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

// --- Animation Variants ---
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const scaleUp = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { duration: 0.5 } }
};

export default function Home() {
  const [featuredItems, setFeaturedItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Featured Products Fetching Logic
  useEffect(() => {
    fetch('/api/items')
      .then((res) => res.json())
      .then((data) => {
        setFeaturedItems(data.slice(0, 4)); 
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-slate-900 overflow-hidden">
      
      {/* 1. Hero Section */}
      <section className="relative bg-slate-900 text-white pt-32 pb-24 overflow-hidden rounded-b-[4rem] shadow-2xl">
        {/* Background Blobs Animation */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none"
        >
           <div className="absolute right-0 top-0 bg-blue-500 w-96 h-96 rounded-full blur-3xl mix-blend-overlay"></div>
           <div className="absolute left-10 bottom-10 bg-purple-500 w-72 h-72 rounded-full blur-3xl mix-blend-overlay"></div>
        </motion.div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            <motion.span variants={fadeInUp} className="bg-blue-600/20 text-blue-300 border border-blue-500/30 px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide uppercase mb-6 inline-block backdrop-blur-md">
              The Future is Here
            </motion.span>
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight tracking-tight">
              Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">NexTech</span> Innovation.
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Experience the latest in premium gadgets. From flagship smartphones to high-performance gear, we define the next generation of tech.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/items" className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-bold text-lg transition shadow-lg shadow-blue-900/50 hover:scale-105 active:scale-95 duration-300">
                Shop Now
              </Link>
              <Link href="/login" className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-full font-bold text-lg transition border border-slate-700 hover:scale-105 active:scale-95 duration-300">
                Join NexTech
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. Trusted Brands (Logos) - Staggered Fade In */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-6">
          <p className="text-center text-slate-400 text-xs font-bold uppercase tracking-[0.2em] mb-8">Trusted by Global Leaders</p>
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }} 
            variants={staggerContainer}
            className="flex flex-wrap justify-center items-center gap-8 md:gap-16"
          >
             {['SONY', 'SAMSUNG', 'APPLE', 'DELL', 'ASUS'].map((brand, i) => (
                <motion.span 
                  key={i} 
                  variants={fadeInUp}
                  className="text-2xl font-bold text-slate-300 hover:text-slate-600 cursor-pointer transition duration-300"
                >
                  {brand}
                </motion.span>
             ))}
          </motion.div>
        </div>
      </section>

      {/* 3. Featured Categories - Zoom & Slide Effect */}
      <section className="py-20 container mx-auto px-6">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="flex justify-between items-end mb-10">
           <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Shop by Category</h2>
        </motion.div>
        
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
            {['Laptops', 'Smartphones', 'Headphones', 'Accessories'].map((cat, idx) => (
                <motion.div key={cat} variants={scaleUp}>
                  <Link href={`/items?search=${encodeURIComponent(cat)}`} className="group block">
                    <div className={`h-40 rounded-2xl flex items-center justify-center text-center p-6 transition transform group-hover:-translate-y-2 shadow-sm group-hover:shadow-2xl border border-gray-100 relative overflow-hidden ${
                      idx === 0 ? 'bg-blue-50' : idx === 1 ? 'bg-purple-50' : idx === 2 ? 'bg-orange-50' : 'bg-green-50'
                    }`}>
                      {/* Hover Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
                      <h3 className="font-bold text-xl text-slate-800 z-10 group-hover:scale-110 transition duration-300">{cat}</h3>
                    </div>
                  </Link>
                </motion.div>
            ))}
        </motion.div>
      </section>

      {/* 4. Featured Products - Grid Animation */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Featured Products</h2>
            <p className="text-slate-500">Handpicked selections just for you.</p>
          </motion.div>

          {loading ? (
             <div className="flex justify-center"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div></div>
          ) : (
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {featuredItems.map((item) => (
                <motion.div variants={fadeInUp} key={item.id} className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-2xl transition-all duration-300 group border border-gray-100 flex flex-col relative top-0 hover:-top-2">
                  <div className="h-48 bg-gray-100 rounded-xl mb-4 overflow-hidden relative flex items-center justify-center">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain p-2 group-hover:scale-110 transition duration-500 mix-blend-multiply" />
                    <span className="absolute top-2 right-2 bg-white text-xs font-bold px-2 py-1 rounded shadow-sm">New</span>
                  </div>
                  <h3 className="font-bold text-lg text-slate-800 mb-1 truncate">{item.name}</h3>
                  {item.category && <p className="text-xs text-slate-500 mb-2">{item.category}</p>}
                  
                  <div className="flex justify-between items-center mt-auto">
                    <span className="text-blue-600 font-bold text-lg">${item.price}</span>
                    <Link href={`/items/${item.id}`} className="p-2 bg-slate-50 rounded-full hover:bg-blue-600 hover:text-white transition duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-center mt-12">
            <Link href="/items" className="inline-block border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white px-8 py-3 rounded-full font-bold transition duration-300">
              View More
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 5. Special Offer - Slide In Effect */}
      <section className="py-20 container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-slate-900 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 text-white shadow-2xl relative overflow-hidden"
          >
              <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-blue-600 rounded-full blur-3xl opacity-20"></div>

              <div className="md:w-1/2 z-10">
                  <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">Limited Time Deal</span>
                  <h2 className="text-4xl md:text-5xl font-bold mb-6">Upgrade Your Audio Experience</h2>
                  <p className="text-slate-300 mb-8 text-lg">Get the latest noise-cancelling headphones with 30% discount. Offer ends this weekend.</p>
                  <Link href="/items?search=Headphones" className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition transform hover:scale-105 inline-block">
                    Grab the Deal
                  </Link>
              </div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="md:w-1/2 flex justify-center z-10"
              >
                  <img 
                    src="https://i.ibb.co.com/nsYxSQd0/best-noise-cancelling-headphones-nov-2025-691ef7f8e1b87.avif" 
                    alt="Noise Cancelling Headphones" 
                    className="w-full rounded-2xl max-w-md object-contain drop-shadow-2xl transform hover:scale-105 transition duration-500"
                  />
              </motion.div>
          </motion.div>
      </section>

      {/* 6. Why Choose Us - Pop Up Effect */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-3xl font-bold text-slate-900 mb-16">Why Choose NexTech?</motion.h2>
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={staggerContainer}
              className="grid md:grid-cols-3 gap-10"
            >
            {[
                { icon: '🚀', title: 'Fast Delivery', desc: 'Get your gadgets delivered within 24 hours nationwide.' },
                { icon: '🛡️', title: 'Official Warranty', desc: '100% authentic products with brand warranty coverage.' },
                { icon: '🎧', title: '24/7 Support', desc: 'Our expert tech team is always ready to assist you.' }
            ].map((feature, i) => (
                <motion.div 
                  key={i} 
                  variants={scaleUp}
                  whileHover={{ y: -10 }}
                  className="p-8 rounded-2xl bg-white hover:bg-gray-50 transition border border-transparent hover:border-blue-100 shadow-sm hover:shadow-xl"
                >
                    <div className="text-5xl mb-6 transform transition hover:scale-110 duration-300 inline-block">{feature.icon}</div>
                    <h3 className="text-xl font-bold text-slate-800 mb-3">{feature.title}</h3>
                    <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
                </motion.div>
            ))}
            </motion.div>
        </div>
      </section>

      {/* 7. Customer Reviews / Testimonials - UPDATED SECTION */}
      <section className="py-24 bg-slate-50 border-t border-slate-200 overflow-hidden">
        <div className="container mx-auto px-6">
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={fadeInUp}
              className="text-center mb-16"
            >
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Loved by Tech Enthusiasts</h2>
            </motion.div>
            
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={staggerContainer}
              className="grid md:grid-cols-3 gap-8"
            >
                {/* Updated Review Data with direct color classes */}
                {[
                  { 
                    name: "Zabir Khan", 
                    role: "Verified Buyer", 
                    initial: "ZK", 
                    colorClass: "bg-blue-500", // Fixed: Direct class
                    text: "The delivery was super fast! I got my MacBook Pro within 24 hours in perfect condition. Highly recommended." 
                  },
                  { 
                    name: "Zalish", 
                    role: "Gamer & Designer", 
                    initial: "Z", 
                    colorClass: "bg-purple-500", // Fixed: Direct class
                    text: "Authentic products and great customer support. They helped me choose the right gaming laptop for my budget." 
                  },
                  { 
                    name: "Rahim Khan", 
                    role: "Tech Reviewer", 
                    initial: "RK", 
                    colorClass: "bg-yellow-500", // Fixed: Direct class (Solves the issue)
                    text: "Best prices in the market. I compared with other shops, but NexTech offered the best deal with warranty." 
                  }
                ].map((review, i) => (
                  <motion.div 
                    key={i}
                    variants={fadeInUp}
                    whileHover={{ 
                      y: -15, 
                      transition: { duration: 0.3 } 
                    }}
                    className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-2xl border border-gray-100 relative group transition-all duration-300 ease-out"
                  >
                    {/* Decorative Quotation Mark */}
                    <span className="absolute top-4 right-8 text-9xl text-gray-100 font-serif opacity-50 group-hover:text-blue-50 transition-colors duration-300 leading-none h-16 overflow-visible pointer-events-none">”</span>
                    
                    <div className="flex text-yellow-400 mb-4 space-x-1 relative z-10">
                      {[1,2,3,4,5].map(star => <span key={star}>★</span>)}
                    </div>
                    
                    <p className="text-slate-600 mb-6 italic relative z-10 leading-relaxed group-hover:text-slate-800 transition-colors">
                      "{review.text}"
                    </p>
                    
                    <div className="flex items-center gap-4 border-t border-gray-100 pt-6 relative z-10">
                        {/* Fixed: Using colorClass directly */}
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold shadow-md transform group-hover:scale-110 transition duration-300 ${review.colorClass}`}>
                          {review.initial}
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-900 text-base group-hover:text-blue-600 transition-colors">{review.name}</h4>
                            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wide">{review.role}</p>
                        </div>
                    </div>

                    {/* Bottom Gradient Line on Hover */}
                    <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500 group-hover:w-full rounded-b-2xl"></div>
                  </motion.div>
                ))}
            </motion.div>
        </div>
      </section>

    </div>
  );
}