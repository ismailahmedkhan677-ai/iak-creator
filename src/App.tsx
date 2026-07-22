/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Products from './components/Products';
import WhyChooseMe from './components/WhyChooseMe';
import Testimonials from './components/Testimonials';
import Stats from './components/Stats';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import CustomCursor from './components/CustomCursor';
import ParticleBackground from './components/ParticleBackground';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050508] text-white relative selection:bg-indigo-500/30 font-sans overflow-hidden">
      <CustomCursor />
      <ParticleBackground />
      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Products />
        <WhyChooseMe />
        <Testimonials />
        <Stats />
        <Pricing />
        <FAQ />
        <Contact />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
