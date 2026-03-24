import { motion } from 'framer-motion';

const pillars = [
  {
    title: "It's Time to Reset Education",
    content: "There is a moment in every system's life when incremental improvement is no longer enough. The system is failing, not the people inside it. It's a failure of purpose — a fundamental misalignment between what education was designed to do and what human beings, in this moment in history, actually need.",
    icon: "01",
    href: "https://www.aireadyschool.com/philosophy-its-time-to-reset-education"
  },
  {
    title: "Holistic Education with AI",
    content: "For two centuries, education has focused on 'What should children know?'. But there is a prior question, older and more important: 'Who is this child becoming?'. AI can answer any 'what' instantly, but it cannot address the 'who'. That is the heart of holistic education.",
    icon: "02",
    href: "https://www.aireadyschool.com/philosophy-holistic-education-with-ai"
  },
  {
    title: "What is an Ideal School?",
    content: "A school is not a building. It is not a curriculum. It is not a set of examinations. It is a living commitment to the flourishing of every child who enters it. It is where ancient wisdom meets modern science to nurture the complete human.",
    icon: "03",
    href: "https://www.aireadyschool.com/philosophy-an-ideal-school"
  }
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="py-24 relative overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            A Mindset Shift for the AI Era
          </motion.h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Every School Uses AI. The Question is Whether it's Decorative or Transformative.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-10 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all flex flex-col h-full group"
            >
              <div className="text-5xl font-black text-primary/40 mb-6 group-hover:text-primary/90 transition-all duration-300 uppercase tracking-tighter drop-shadow-[0_0_15px_rgba(0,240,255,0.4)] group-hover:drop-shadow-[0_0_25px_rgba(0,240,255,0.6)]">
                {pillar.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-6 leading-tight">{pillar.title}</h3>
              <p className="text-gray-400 leading-relaxed mb-8 flex-grow">
                {pillar.content}
              </p>
              <a 
                href={pillar.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-bold inline-flex items-center gap-2 group/btn cursor-pointer"
              >
                Read More
                <div className="w-6 h-px bg-primary/30 group-hover/btn:w-10 transition-all"></div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
