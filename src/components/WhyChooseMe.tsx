import { motion } from 'motion/react';
import { ShieldCheck, Clock, DollarSign, Lightbulb, TrendingUp, Users, Globe2 } from 'lucide-react';

const reasons = [
  { icon: ShieldCheck, title: "Premium Quality", desc: "Top-tier designs that reflect your brand's excellence." },
  { icon: Clock, title: "Fast Delivery", desc: "Quick turnaround times without compromising on quality." },
  { icon: DollarSign, title: "Affordable Price", desc: "Competitive rates tailored for startups and businesses." },
  { icon: Lightbulb, title: "Unlimited Creativity", desc: "Unique concepts bringing your vision to life." },
  { icon: TrendingUp, title: "Modern Design", desc: "Keeping up with the latest trends and techniques." },
  { icon: Users, title: "Customer Satisfaction", desc: "Dedicated support and unlimited revisions policy." },
  { icon: Globe2, title: "Worldwide Service", desc: "Collaborating with clients across the globe smoothly." },
];

export default function WhyChooseMe() {
  return (
    <section className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 tracking-tight"
          >
            Why Choose <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Me</span>
          </motion.h2>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-indigo-500/50 to-transparent transform -translate-x-1/2" />

          <div className="space-y-12">
            {reasons.map((reason, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className={`flex-1 w-full md:w-auto ${i % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                  <div className="bg-white/5 border border-white/10 backdrop-blur-md p-6 rounded-2xl hover:bg-white/10 transition-colors shadow-xl">
                    <h3 className="text-xl font-bold text-white mb-2 tracking-tight">{reason.title}</h3>
                    <p className="text-gray-400">{reason.desc}</p>
                  </div>
                </div>
                
                <div className="relative z-10 flex-shrink-0 w-16 h-16 rounded-full bg-[#050508] border border-indigo-500/50 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.3)]">
                  <reason.icon className="w-8 h-8 text-indigo-400" />
                </div>
                
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
