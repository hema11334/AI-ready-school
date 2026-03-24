import { useState, useEffect, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const signInHref = 'https://app.aireadyschool.com/sign-in';
  const demoHref = 'https://www.aireadyschool.com/demo';

  const handleNavClick = (href: string, external?: boolean) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (external || !href.startsWith('#')) {
      setMobileMenuOpen(false);
      return;
    }

    event.preventDefault();
    const target = document.querySelector(href);

    if (!target) {
      setMobileMenuOpen(false);
      return;
    }

    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', href);
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Ecosystem', href: '#ecosystem' },
    { name: 'Philosophy', href: '#philosophy' },
    { name: 'Our AI Platform', href: '#platform' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Blog', href: 'https://www.aireadyschool.com/blog', external: true },
  ];

  return (
    <nav className={clsx(
      'fixed top-0 w-full z-50 transition-all duration-300 border-transparent',
      isScrolled ? 'py-4' : 'py-6'
    )}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group flex-shrink-0">
            <div className="relative flex items-center justify-center h-12 w-auto transition-all duration-300 group-hover:scale-105">
               <img src="https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/698c31a6b5cb37dc80e2cfbc_logo-tm.png" alt="AI Ready School Logo" className="h-full w-auto object-contain" />
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8 flex-shrink-1" style={{ perspective: '1000px' }}>
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noreferrer' : undefined}
                onClick={handleNavClick(link.href, link.external)}
                whileHover={{
                  scale: 1.1,
                  rotateY: 10,
                  rotateX: -5,
                  z: 10
                }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="text-sm font-medium text-gray-300 hover:text-primary transition-colors block whitespace-nowrap"
              >
                {link.name}
              </motion.a>
            ))}
            <div className="flex items-center space-x-3 pl-4 border-l border-white/10 ml-2">
              <motion.a
                href={signInHref}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.1, rotateY: 15 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="text-sm font-medium text-gray-300 hover:text-primary transition-all px-4 py-2 rounded-full border border-transparent hover:border-white/10 whitespace-nowrap"
              >
                Sign In
              </motion.a>
              <motion.a
                href={demoHref}
                target="_blank"
                rel="noreferrer"
                whileHover={{
                  scale: 1.05,
                  rotateX: 10,
                  rotateY: -10,
                  z: 20
                }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="relative group overflow-hidden bg-primary/10 text-primary border border-primary/30 px-6 py-2.5 rounded-full text-sm font-medium transition-all hover:bg-primary hover:text-white hover:border-primary hover:shadow-[0_0_25px_rgba(0,240,255,0.6)] whitespace-nowrap"
              >
                <span className="relative z-10">Book a Free Demo</span>
                <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-blue-500/0 via-white/20 to-blue-500/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              </motion.a>
            </div>
          </div>

          {/* Mobile Menu Toggle (now from lg instead of md) */}
          <div className="lg:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-300 hover:text-white">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-lg border-b border-white/10 py-4 px-6 flex flex-col space-y-4 shadow-xl shadow-black/50">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noreferrer' : undefined}
              className="text-base text-gray-300 hover:text-white transition-colors"
              onClick={handleNavClick(link.href, link.external)}
            >
              {link.name}
            </a>
          ))}
          <div className="h-px bg-white/10 w-full my-2"></div>
          <a
            href={signInHref}
            target="_blank"
            rel="noreferrer"
            className="text-gray-300 hover:text-white text-base font-medium text-left transition-colors px-2 py-1"
          >
            Sign In
          </a>
          <a
            href={demoHref}
            target="_blank"
            rel="noreferrer"
            className="bg-primary/90 hover:bg-primary w-full text-white px-5 py-3 rounded-lg text-base font-medium shadow-[0_0_15px_rgba(59,130,246,0.4)] transition-all active:scale-95 flex justify-center"
          >
            Book a Free Demo
          </a>
        </div>
      )}
    </nav>
  );
}
