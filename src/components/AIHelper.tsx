import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Mail, MessageCircle, Phone, Send, X } from 'lucide-react';

export default function AIHelper() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  const demoHref = 'https://www.aireadyschool.com/demo';
  const contactHref = 'https://www.aireadyschool.com/contact-us';
  const email = 'hey@aireadyschool.com';
  const phoneDisplay = '(91) 9100013885';
  const phoneHref = 'tel:+919100013885';

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent('AI Ready School enquiry');
    const body = encodeURIComponent(
      message.trim()
        ? message.trim()
        : 'Hi AI Ready School, I would like to know more about your platform for schools.'
    );

    return `mailto:${email}?subject=${subject}&body=${body}`;
  }, [message]);

  return (
    <div className="fixed right-6 bottom-6 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 flex h-[30rem] w-80 flex-col overflow-hidden rounded-3xl border border-white/20 bg-black/65 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-primary/20 to-accent/20 p-4">
              <div>
                <h3 className="text-sm font-bold text-white">AI Ready School Help</h3>
                <p className="text-[10px] font-bold uppercase tracking-wider text-primary">Live contact options</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 transition-colors hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto bg-black/20 p-4">
              <div className="rounded-2xl rounded-tl-none border border-white/10 bg-white/5 p-3">
                <p className="text-sm text-gray-300">
                  Need a walkthrough? Use the same contact options shown on AI Ready School to schedule a demo,
                  email the team, or call directly.
                </p>
              </div>

              <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <a
                  href={demoHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-primary/20 bg-primary/10 px-4 py-3 text-white transition-colors hover:bg-primary/20"
                >
                  <span className="flex items-center gap-3 text-sm font-medium">
                    <ExternalLink className="h-4 w-4 text-primary" />
                    Schedule a Call
                  </span>
                  <span className="text-xs text-primary">Open</span>
                </a>

                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 px-4 py-3 text-sm text-gray-300 transition-colors hover:border-white/20 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  {email}
                </a>

                <a
                  href={phoneHref}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 px-4 py-3 text-sm text-gray-300 transition-colors hover:border-white/20 hover:text-white"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  {phoneDisplay}
                </a>

                <a
                  href={contactHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-white/10 px-4 py-3 text-sm text-gray-300 transition-colors hover:border-white/20 hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-primary" />
                  Contact form
                </a>
              </div>

              <div className="rounded-2xl border border-white/10 bg-primary/10 p-3">
                <p className="text-xs uppercase tracking-[0.2em] text-primary">Quick message</p>
                <p className="mt-2 text-sm text-gray-300">
                  Type your message and the send button will open your mail app with the enquiry prefilled.
                </p>
              </div>
            </div>

            <div className="border-t border-white/10 bg-white/5 p-4">
              <div className="relative">
                <input
                  type="text"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Ask about pricing, demos, or onboarding..."
                  className="w-full rounded-full border border-white/10 bg-black/40 py-2 pr-12 pl-4 text-sm text-white transition-colors placeholder:text-gray-500 focus:border-primary/50 focus:outline-none"
                />
                <a
                  href={mailtoHref}
                  className="absolute top-1/2 right-2 -translate-y-1/2 text-primary"
                  aria-label="Send message via email"
                >
                  <Send className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close AI Ready School contact panel' : 'Open AI Ready School contact panel'}
        className="group relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-gradient-to-tr from-primary to-accent text-white shadow-lg shadow-primary/20"
      >
        <div className="absolute inset-0 translate-x-full bg-white/20 transition-transform duration-500 group-hover:translate-x-0" />
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </motion.button>
    </div>
  );
}
