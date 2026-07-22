import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { ExternalLink, X } from 'lucide-react';

const categories = ["All", "Posters", "Logos", "Social Media", "Websites"];

const portfolioData = [
  { id: 1, title: "Cyberpunk Event Poster", category: "Posters", img: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&h=800&fit=crop" },
  { id: 2, title: "Tech Startup Logo", category: "Logos", img: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=600&h=600&fit=crop" },
  { id: 3, title: "Instagram Brand Kit", category: "Social Media", img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=600&fit=crop" },
  { id: 4, title: "SaaS Landing Page", category: "Websites", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop" },
  { id: 5, title: "Minimalist Typography Poster", category: "Posters", img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=800&fit=crop" },
  { id: 6, title: "Luxury Brand Identity", category: "Logos", img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=600&fit=crop" },
];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredData = filter === "All" ? portfolioData : portfolioData.filter(item => item.category === filter);

  return (
    <section id="portfolio" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 tracking-tight"
          >
            Creative <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Portfolio</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-400"
          >
            Explore a selection of my latest design projects and successful collaborations.
          </motion.p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat, i) => (
            <motion.button
              key={cat}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat 
                  ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20 border border-white/10' 
                  : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Gallery */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredData.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer border border-white/10"
                onClick={() => setSelectedImage(item.img)}
              >
                <div className="absolute inset-0 bg-white/5 animate-pulse" /> {/* Loading skeleton behind */}
                <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050508]/90 via-[#050508]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-purple-400 text-sm font-medium mb-1">{item.category}</span>
                  <h3 className="text-xl font-semibold text-white flex items-center justify-between">
                    {item.title}
                    <ExternalLink className="w-5 h-5 text-gray-400" />
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#050508]/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-6 right-6 p-2 bg-white/10 rounded-full text-white hover:bg-white/20 transition-colors">
              <X size={24} />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage}
              alt="Preview"
              className="max-w-full max-h-[90vh] rounded-xl shadow-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
