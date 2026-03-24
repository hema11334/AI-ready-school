import { motion } from 'framer-motion';
import { platformHubs } from '../data/platformHubs';

export default function AIPlatform() {
  return (
    <section id="platform" className="relative overflow-hidden bg-background py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6 text-4xl font-bold text-white md:text-5xl"
          >
            Our AI Platform
          </motion.h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-gray-400">
            A comprehensive AI ecosystem designed specifically for the K-12 environment, powered by an
            integrated platform that supports real skill development.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {platformHubs.map((hub, idx) => (
            <motion.a
              key={hub.title}
              href={hub.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`block h-full rounded-3xl border bg-gradient-to-br ${hub.color} ${hub.borderColor} p-8 backdrop-blur-sm transition-all hover:scale-[1.02] group`}
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 transition-transform group-hover:scale-110">
                <hub.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-4 text-xl font-bold text-white">{hub.title}</h3>
              <p className="flex-grow text-sm leading-relaxed text-gray-300">{hub.description}</p>
              <div className="mt-6 flex items-center gap-2 text-sm font-medium text-white/50 transition-colors group-hover:text-white">
                Explore {hub.title} →
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
    </section>
  );
}
