import { motion } from 'framer-motion';
import { Bot, User, Wrench, FlaskConical, Server, ArrowRight } from 'lucide-react';
import clsx from 'clsx';

const products = [
  {
    title: 'Cypher',
    subtitle: 'AI Study Companion',
    description: 'A personal AI learning companion that creates a 360° view of student progress, guiding them to think critically rather than spoon-feeding answers.',
    icon: Bot,
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    border: 'border-blue-400/20',
    href: 'https://www.aireadyschool.com/cypher'
  },
  {
    title: 'Morpheus',
    subtitle: 'AI Teaching Agent',
    description: 'Empowering teachers with super-fast lesson planning and content creation, while providing a personalized AI tutor for every student.',
    icon: User,
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
    border: 'border-purple-400/20',
    href: 'https://www.aireadyschool.com/morpheus'
  },
  {
    title: 'Zion',
    subtitle: '30+ AI Toolbox',
    description: 'A comprehensive suite of 30+ AI-powered tools for learning, creative research, and projects, all streamlined into one intuitive platform.',
    icon: Wrench,
    color: 'text-pink-400',
    bg: 'bg-pink-400/10',
    border: 'border-pink-400/20',
    href: 'https://www.aireadyschool.com/zion'
  },
  {
    title: 'NEO',
    subtitle: 'Innovation Centre',
    description: 'Transforming schools into hands-on AI innovation hubs where students build their own AI solutions through hardware and device integration.',
    icon: FlaskConical,
    color: 'text-green-400',
    bg: 'bg-green-400/10',
    border: 'border-green-400/20',
    href: 'https://www.aireadyschool.com/neo'
  },
  {
    title: 'Matrix',
    subtitle: 'Local AI Infrastructure',
    description: 'Secure, local AI infrastructure providing schools with high-speed, private network capabilities for all AI-ready hardware and software.',
    icon: Server,
    color: 'text-orange-400',
    bg: 'bg-orange-400/10',
    border: 'border-orange-400/20',
    href: 'https://www.aireadyschool.com/matrix'
  }
];

export default function Products() {
  return (
    <section id="ecosystem" className="py-24 relative overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">A Full AI Ecosystem. <br /> Built for Your Success.</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Forget trying to figure it out alone. These core products were built to work together so you can study smarter, create faster, and master the future of tech.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, idx) => (
            <a
              key={product.title}
              href={product.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className={clsx(
                  'relative p-8 rounded-2xl glass transition-all duration-300 hover:shadow-2xl',
                  'border', product.border
                )}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

                <div className={clsx('w-14 h-14 rounded-xl flex items-center justify-center mb-6', product.bg)}>
                  <product.icon className={clsx('w-7 h-7', product.color)} />
                </div>

                <h3 className="text-2xl font-bold text-white mb-1 group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
                  {product.title}
                </h3>
                <p className={clsx('text-sm font-semibold tracking-wide uppercase mb-4', product.color)}>
                  {product.subtitle}
                </p>

                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                  {product.description}
                </p>

                <div className="mt-8 flex items-center gap-2 text-sm font-medium text-white/50 group-hover:text-white transition-colors w-fit">
                  Explore {product.title}
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
