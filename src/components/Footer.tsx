import { Globe, MessageSquare, Send, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { platformHubs } from '../data/platformHubs';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const homeHref = 'https://www.aireadyschool.com';
  const signInHref = 'https://app.aireadyschool.com/sign-in';
  const demoHref = 'https://www.aireadyschool.com/demo';

  const footerLinks = [
    {
      title: 'AI Ready School',
      links: [
        { name: 'AI for Schools', href: 'https://www.aireadyschool.com' },
        { name: 'Our AI Platform', href: 'https://www.aireadyschool.com/ai-platform-for-schools' },
        { name: 'AI Projects', href: 'https://www.aireadyschool.com/ai-projects' },
        { name: 'Why AI Ready School?', href: 'https://www.aireadyschool.com/why-ai-ready-school' },
        { name: 'AIRAS', href: 'https://www.aireadyschool.com/airas' },
        { name: 'Teacher Workshop', href: 'https://www.aireadyschool.com/teacher-workshop' },
        { name: 'FAQs', href: 'https://www.aireadyschool.com/#faqs' },
      ],
    },
    {
      title: 'Our AI Platform',
      links: platformHubs.map((hub) => ({ name: hub.title, href: hub.href })),
    },
    {
      title: 'Other Links',
      links: [
        { name: 'About Us', href: 'https://www.aireadyschool.com/about-us' },
        { name: 'Testimonials', href: 'https://www.aireadyschool.com/#testimonials' },
        { name: 'Contact Us', href: 'https://www.aireadyschool.com/contact-us' },
        { name: 'Our Clients', href: 'https://www.aireadyschool.com/our-clients' },
        { name: 'Blog', href: 'https://www.aireadyschool.com/blog' },
        { name: 'Pricing', href: 'https://www.aireadyschool.com/pricing' },
      ],
    },
    {
      title: 'Quick Access',
      links: [
        { name: 'Sign In', href: signInHref },
        { name: 'Book a Free Demo', href: demoHref },
        { name: 'Privacy Policy', href: 'https://www.aireadyschool.com/privacy-policy' },
      ],
    },
  ];

  const socialIcons = [
    { icon: Zap, href: demoHref, label: 'Book a demo' },
    { icon: Globe, href: homeHref, label: 'Visit AI Ready School' },
    { icon: MessageSquare, href: 'https://www.aireadyschool.com/contact-us', label: 'Contact AI Ready School' },
    { icon: Send, href: signInHref, label: 'Sign in to AI Ready School' },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/5 pt-24 pb-12">
      <div className="absolute bottom-0 left-1/2 h-px w-full max-w-7xl -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col items-start gap-6 lg:col-span-4">
            <a href={homeHref} target="_blank" rel="noreferrer" className="group cursor-pointer">
              <div className="relative flex h-14 w-auto items-center justify-center transition-all duration-300 group-hover:scale-105">
                <img
                  src="https://cdn.prod.website-files.com/68c2a3af705b8af2b80faa97/698c31a6b5cb37dc80e2cfbc_logo-tm.png"
                  alt="AI Ready School Logo"
                  className="h-full w-auto object-contain"
                />
              </div>
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-gray-400">
              Empowering the next generation of minds with ethical, creative, and powerful AI companions.
              The future of learning is shared.
            </p>

            <div className="mt-2 flex items-center gap-4">
              {socialIcons.map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  whileHover={{ y: -4, scale: 1.1 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
              {footerLinks.map((section) => (
                <div key={section.title} className="flex flex-col gap-5">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
                    {section.title}
                  </h3>
                  <ul className="flex flex-col gap-3">
                    {section.links.map((link) => (
                      <li key={link.name}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="block py-0.5 text-sm text-gray-400 transition-colors hover:text-white"
                        >
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 md:flex-row">
          <p className="text-xs text-gray-500">
            &copy; {currentYear} AI Ready School. Built for the future of education.
          </p>
          <div className="flex items-center gap-8">
            <a
              href="https://www.aireadyschool.com/contact-us"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-gray-500 transition-colors hover:text-gray-300"
            >
              Contact Us
            </a>
            <a
              href="https://www.aireadyschool.com/privacy-policy"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-gray-500 transition-colors hover:text-gray-300"
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
