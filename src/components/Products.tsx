import { motion } from 'motion/react';
import { Download, ShoppingCart } from 'lucide-react';

const products = [
  { id: 1, title: "Premium Social Media Pack", type: "Canva Templates", price: "$19", img: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=500&h=400&fit=crop" },
  { id: 2, title: "Modern Pitch Deck", type: "Presentation", price: "$29", img: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=500&h=400&fit=crop" },
  { id: 3, title: "Minimalist Resume Bundle", type: "PSD + AI", price: "$15", img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=500&h=400&fit=crop" },
  { id: 4, title: "Cyberpunk Poster Pack", type: "PSD Files", price: "$25", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500&h=400&fit=crop" },
];

export default function Products() {
  return (
    <section id="products" className="py-24 relative z-10 bg-[#050508]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-6 tracking-tight"
            >
              Digital <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Products</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-gray-400"
            >
              Ready-to-use premium templates, source files, and design assets to accelerate your workflow.
            </motion.p>
          </div>
          <motion.a 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            href="#contact" 
            className="shrink-0 px-6 py-3 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 transition-colors text-white font-medium"
          >
            View All Products
          </motion.a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-colors"
            >
              <div className="aspect-[5/4] overflow-hidden relative">
                <div className="absolute inset-0 bg-white/5 animate-pulse" />
                <img src={product.img} alt={product.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                <div className="absolute top-3 right-3 bg-[#050508]/80 backdrop-blur-md px-3 py-1 rounded-full text-sm font-semibold text-white border border-white/10">
                  {product.price}
                </div>
              </div>
              <div className="p-5">
                <span className="text-xs text-purple-400 font-medium uppercase tracking-wider">{product.type}</span>
                <h3 className="text-lg font-semibold text-white mt-1 mb-4 truncate">{product.title}</h3>
                <div className="flex gap-2">
                  <button className="flex-1 bg-indigo-600 text-white py-2 rounded-lg text-sm font-bold shadow-lg shadow-indigo-600/20 border border-white/10 hover:translate-y-[-2px] transition-transform flex items-center justify-center gap-2">
                    <ShoppingCart size={16} /> Buy Now
                  </button>
                  <button className="p-2 border border-white/20 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors" aria-label="Download sample">
                    <Download size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
