import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import CursorGlow from './components/CursorGlow';
import AIHelper from './components/AIHelper';
import { ArrowUpRight } from 'lucide-react';

import Philosophy from './components/Philosophy';
import CypherSection from './components/CypherSection';
import AIPlatform from './components/AIPlatform';

function App() {
  const demoHref = 'https://www.aireadyschool.com/demo';

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/30 selection:text-white relative overflow-x-hidden">
      <CursorGlow />
      <Navbar />
      <Hero />
      <Products />
      <AIPlatform />
      <Philosophy />
      <CypherSection />
      <Testimonials />
      <AIHelper />

      {/* Mega CTA */}
      <section id="demo" className="py-32 relative overflow-hidden bg-gradient-to-br from-primary/20 via-background to-accent/20 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center z-10 relative">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to lead the AI era?</h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Join the 10,000+ top schools already using AI Ready School to rethink education.
          </p>
          <a
            href={demoHref}
            target="_blank"
            rel="noreferrer"
            className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:scale-105 transition-transform inline-flex items-center gap-2 shadow-xl"
          >
            Schedule a Strategy Call
            <ArrowUpRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;
