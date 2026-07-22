import { motion } from 'motion/react';
import { PenTool, Layout, Monitor, Image as ImageIcon, Video, Youtube, FileText, Presentation, Box, Share2, Sparkles, Wand2 } from 'lucide-react';

const services = [
  { icon: PenTool, title: "Graphic Design", desc: "Premium custom designs for your brand identity." },
  { icon: Monitor, title: "Website Design", desc: "Modern, responsive, glassmorphism websites." },
  { icon: Layout, title: "Social Media Design", desc: "Engaging posts for Instagram, Facebook, etc." },
  { icon: Youtube, title: "YouTube Thumbnail", desc: "Clickable, high-conversion thumbnails." },
  { icon: ImageIcon, title: "Poster & Flyer", desc: "Event, business, and promotional posters." },
  { icon: Box, title: "Logo Design", desc: "Memorable logos that represent your business." },
  { icon: Share2, title: "Pinterest Pin Design", desc: "Viral pin designs for maximum traffic." },
  { icon: Video, title: "Banner Design", desc: "Web banners and social media covers." },
  { icon: FileText, title: "Business Card", desc: "Professional and creative business cards." },
  { icon: Presentation, title: "Presentation Design", desc: "Pitch decks and professional slides." },
  { icon: FileText, title: "Resume Design", desc: "Stand-out resumes to land your dream job." },
  { icon: Wand2, title: "AI Art", desc: "Unique, AI-generated custom artworks." },
  { icon: Sparkles, title: "Brand Identity", desc: "Complete cohesive branding packages." },
  { icon: Layout, title: "Templates", desc: "Custom Canva and PSD templates." },
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative z-10 bg-[#050508]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 tracking-tight"
          >
            My <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Services</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-400"
          >
            I provide a comprehensive range of design services to elevate your brand.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative p-6 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 overflow-hidden"
            >
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-purple-500/50 transition-all duration-300">
                  <service.icon className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2 tracking-tight">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
