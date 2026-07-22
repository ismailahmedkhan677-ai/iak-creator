import { motion } from 'motion/react';
import { User, Palette, Globe, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image/Visual Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden relative group border border-white/10 bg-[#050508]/50 backdrop-blur-md">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              {/* Using a placeholder visual that represents creativity */}
              <div className="w-full h-full flex flex-col items-center justify-center text-gray-500">
                <Sparkles className="w-24 h-24 mb-6 text-purple-400/50" />
                <p className="text-xl font-bold tracking-tight">Ismail Ahmed Khan</p>
                <p className="text-sm">Founder, IAK Creative Studio</p>
              </div>
            </div>
            
            {/* Floating Badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 bg-[#050508]/80 backdrop-blur-lg border border-white/10 p-4 rounded-2xl shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div className="bg-indigo-500/20 p-2 rounded-full">
                  <Palette className="w-6 h-6 text-indigo-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Experience</p>
                  <p className="font-bold">5+ Years</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              Who <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Am I?</span>
            </h2>
            <p className="text-lg text-gray-400 mb-6 leading-relaxed">
              I am Ismail Ahmed Khan, a Professional Content Creator, Graphic Designer, Digital Creator, Social Media Designer, AI Designer, and Website Creator.
            </p>
            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              I help individuals, startups, businesses, YouTubers, influencers, and companies build their online presence through high-quality creative designs. My goal is to help businesses look professional and attract more customers worldwide.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: <User className="w-6 h-6 text-purple-400" />, title: "Freelance Designer", desc: "Available for global projects" },
                { icon: <Globe className="w-6 h-6 text-indigo-400" />, title: "Worldwide Clients", desc: "Serving businesses globally" }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors">
                  <div className="mt-1">{item.icon}</div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
