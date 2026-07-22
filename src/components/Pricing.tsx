import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const plans = [
  {
    name: "Basic",
    price: "$99",
    desc: "Perfect for individuals and small startups.",
    features: ["Logo Design", "2 Social Media Posts", "Business Card Design", "2 Revisions", "3 Days Delivery"],
    recommended: false
  },
  {
    name: "Standard",
    price: "$249",
    desc: "Ideal for growing businesses and creators.",
    features: ["Logo Design (3 Concepts)", "5 Social Media Posts", "Brand Guidelines", "Basic Website Design", "Unlimited Revisions", "Priority Support"],
    recommended: true
  },
  {
    name: "Premium",
    price: "$499",
    desc: "Full comprehensive package for agencies.",
    features: ["Complete Brand Identity", "15 Social Media Posts", "Premium Website Design", "Custom Illustrations", "Unlimited Revisions", "24/7 VIP Support"],
    recommended: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 tracking-tight"
          >
            Transparent <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Pricing</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-400"
          >
            Choose the perfect plan that fits your business needs. No hidden fees.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-3xl p-8 bg-white/5 border backdrop-blur-sm flex flex-col ${
                plan.recommended 
                  ? 'border-indigo-500 shadow-[0_0_30px_rgba(99,102,241,0.15)] md:-translate-y-4' 
                  : 'border-white/10 hover:border-white/20'
              }`}
            >
              {plan.recommended && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-semibold text-white mb-2 tracking-tight">{plan.name}</h3>
              <p className="text-gray-400 text-sm mb-6 min-h-[40px]">{plan.desc}</p>
              <div className="mb-8">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
              </div>
              
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                    <span className="text-gray-400 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <a href="#contact" className={`w-full py-3 rounded-xl font-semibold transition-all text-center ${
                plan.recommended
                  ? 'bg-indigo-600 text-white hover:shadow-[0_0_15px_rgba(99,102,241,0.4)]'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}>
                Get Started
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
