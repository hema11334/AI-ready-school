import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  const demoHref = 'https://www.aireadyschool.com/demo';

  const scrollToEcosystem = () => {
    const section = document.querySelector('#ecosystem');
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToPlatform = () => {
    const section = document.querySelector('#platform');
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-[128px] animate-blob"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-accent/20 rounded-full mix-blend-screen filter blur-[128px] animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-screen filter blur-[128px] animate-blob animation-delay-4000"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 flex flex-col items-center text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8"
        >
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-gray-300">Unlock Your AI Study Superpowers</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-white max-w-4xl leading-[1.1]"
        >
          Master Every Subject. <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-500 to-accent drop-shadow-[0_0_20px_rgba(0,240,255,0.3)]">
            Master the Future.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 text-lg md:text-xl text-gray-400 max-w-2xl leading-relaxed"
        >
          Your personal AI companion for homework, creative projects, and the skills that matter. Not just a tool — it's your unfair advantage to stay ahead of the curve.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href={demoHref}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-10 py-4 rounded-full bg-primary text-black font-bold hover:scale-105 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(0,240,255,0.6)]"
          >
            Get Started Now
            <ArrowRight className="w-5 h-5" />
          </a>
          <button
            onClick={scrollToPlatform}
            className="w-full sm:w-auto px-10 py-4 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white font-medium transition-all backdrop-blur-sm hover:-translate-y-1"
          >
            Explore Your Tools
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer group"
          onClick={scrollToEcosystem}
        >
          <span className="text-[10px] uppercase tracking-widest text-gray-500 group-hover:text-primary transition-colors">Scroll to explore</span>
          <div className="w-5 h-8 border-2 border-white/10 rounded-full flex justify-center p-1 group-hover:border-primary/40 transition-all">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1 h-1 bg-primary rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
