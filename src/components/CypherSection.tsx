import { motion } from 'framer-motion';
import { Brain, Target, MessageCircle, BarChart3 } from 'lucide-react';

const features = [
  {
    title: "Not a Generic Chatbot",
    description: "Designed to help children discover knowledge through guided thinking rather than instant spoon-fed answers.",
    icon: Brain
  },
  {
    title: "360° Student View",
    description: "Analyzes student actions to reveal learning patterns, cognitive behavior, and personalized skill levels.",
    icon: BarChart3
  },
  {
    title: "Expressive Learning",
    description: "Helps children present ideas, practice speaking, and storytelling with instant feedback to improve.",
    icon: MessageCircle
  },
  {
    title: "Personalized Paths",
    description: "Continuously observes learning signals to turn insights into meaningful for every unique student.",
    icon: Target
  }
];

export default function CypherSection() {
  return (
    <section id="cypher" className="py-24 relative overflow-hidden bg-[#050510]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            A Personal Learning Companion
          </motion.h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Cypher is more than just an AI. It's a guide that helps K-12 students think critically, ask the right questions, and learn with confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-1 bg-gradient-to-r from-primary/30 via-accent/30 to-primary/30 rounded-[2.5rem]">
          <div className="bg-[#0a0a1f] rounded-[2.4rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 italic">"Cypher makes sure students ask honest, brave, and thoughtful questions."</h3>
              <p className="text-gray-400">Join the schools committed to responsible AI use and student growth.</p>
            </div>
            <a 
              href="https://app.aireadyschool.com/sign-up-cypher" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-primary text-black font-bold hover:scale-105 transition-transform"
            >
              Experience Cypher
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
