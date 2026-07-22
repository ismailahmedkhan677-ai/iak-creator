import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: "What is your design process?",
    a: "My process starts with understanding your brand and requirements. I then create initial concepts, gather your feedback, and refine the chosen design until it perfectly aligns with your vision."
  },
  {
    q: "How long does a typical project take?",
    a: "Turnaround times vary by project. A logo design might take 3-5 days, while a complete website design could take 2-4 weeks. I always provide a clear timeline before starting."
  },
  {
    q: "Do you offer revisions?",
    a: "Yes, absolutely! Client satisfaction is my priority. Depending on the package chosen, I offer multiple revisions to ensure the final product is exactly what you want."
  },
  {
    q: "What files will I receive?",
    a: "You will receive all standard high-resolution files required for print and web use, including AI, EPS, PDF, PNG, and JPG. Source files are included in standard and premium packages."
  },
  {
    q: "Can you help with printing?",
    a: "While my core service is digital design, I can provide print-ready files and recommend reputable printing services to ensure your business cards, flyers, and posters look great in the real world."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 relative z-10 bg-[#050508]/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 tracking-tight"
          >
            Frequently Asked <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Questions</span>
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-sm"
            >
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="text-lg font-medium text-white pr-8 tracking-tight">{faq.q}</span>
                <span className="text-indigo-400 shrink-0">
                  {openIndex === i ? <Minus size={20} /> : <Plus size={20} />}
                </span>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-gray-400">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
